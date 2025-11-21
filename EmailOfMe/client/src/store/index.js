import { defineStore } from 'pinia'
import axios from 'axios'

// 设置axios基础配置
axios.defaults.baseURL = '/api'
axios.defaults.headers.common['Content-Type'] = 'application/json'

// 请求拦截器 - 添加token
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 处理错误和token过期
axios.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response) {
      const { status } = error.response
      
      // 处理401未授权
      if (status === 401) {
        // 清除本地存储的用户信息和token
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        // 刷新页面，让路由守卫处理重定向
        window.location.reload()
      }
    }
    return Promise.reject(error)
  }
)

// 用户状态管理
export const useUserStore = defineStore('user', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null
  }),
  
  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user && state.user.role === 'admin'
  },
  
  actions: {
    // 登录
    async login(credentials) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post('/auth/login', credentials)
        const { user, token } = response
        
        // 保存到本地存储
        localStorage.setItem('user', JSON.stringify(user))
        localStorage.setItem('token', token)
        
        // 更新状态
        this.user = user
        this.token = token
        
        return response
      } catch (error) {
        this.error = error.response?.data?.message || '登录失败'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 注册
    async register(userData) {
      this.loading = true
      this.error = null
      try {
        const response = await axios.post('/auth/register', userData)
        return response
      } catch (error) {
        this.error = error.response?.data?.message || '注册失败'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 登出
    logout() {
      // 清除本地存储
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      
      // 重置状态
      this.user = null
      this.token = null
    },
    
    // 更新用户信息
    async updateProfile(profileData) {
      this.loading = true
      try {
        const response = await axios.put('/auth/profile', profileData)
        const updatedUser = response.user
        
        // 更新本地存储和状态
        localStorage.setItem('user', JSON.stringify(updatedUser))
        this.user = updatedUser
        
        return response
      } catch (error) {
        this.error = error.response?.data?.message || '更新失败'
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})

// 域名状态管理
export const useDomainStore = defineStore('domain', {
  state: () => ({
    domains: [],
    currentDomain: null,
    loading: false,
    error: null
  }),
  
  actions: {
    // 获取域名列表
    async fetchDomains() {
      this.loading = true
      try {
        this.domains = await axios.get('/domains')
      } catch (error) {
        this.error = error.response?.data?.message || '获取域名列表失败'
      } finally {
        this.loading = false
      }
    },
    
    // 添加域名
    async addDomain(domainData) {
      this.loading = true
      try {
        const newDomain = await axios.post('/domains', domainData)
        this.domains.push(newDomain)
        return newDomain
      } catch (error) {
        this.error = error.response?.data?.message || '添加域名失败'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 验证域名
    async verifyDomain(domainId) {
      this.loading = true
      try {
        const updatedDomain = await axios.post(`/domains/${domainId}/verify`)
        const index = this.domains.findIndex(domain => domain._id === domainId)
        if (index !== -1) {
          this.domains[index] = updatedDomain
        }
        return updatedDomain
      } catch (error) {
        this.error = error.response?.data?.message || '验证域名失败'
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})

// 服务器状态管理
export const useServerStore = defineStore('server', {
  state: () => ({
    servers: [],
    currentServer: null,
    deploymentProgress: null,
    loading: false,
    error: null
  }),
  
  actions: {
    // 获取服务器列表
    async fetchServers() {
      this.loading = true
      try {
        this.servers = await axios.get('/servers')
      } catch (error) {
        this.error = error.response?.data?.message || '获取服务器列表失败'
      } finally {
        this.loading = false
      }
    },
    
    // 添加服务器
    async addServer(serverData) {
      this.loading = true
      try {
        const newServer = await axios.post('/servers', serverData)
        this.servers.push(newServer)
        return newServer
      } catch (error) {
        this.error = error.response?.data?.message || '添加服务器失败'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 部署邮件服务器
    async deployMailServer(serverId, config) {
      this.loading = true
      this.deploymentProgress = {
        percentage: 0,
        currentStep: '准备中...'
      }
      
      try {
        // 使用WebSocket或轮询来获取部署进度
        // 这里先返回部署任务ID，前端可以使用它来轮询进度
        const deployment = await axios.post(`/servers/${serverId}/deploy`, config)
        return deployment
      } catch (error) {
        this.error = error.response?.data?.message || '部署失败'
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})