import { createRouter, createWebHistory } from 'vue-router'
import store from '../store'

// 路由懒加载
const Home = () => import('../views/Home.vue')
const Auth = () => import('../views/Auth.vue')
const SetupGuide = () => import('../views/SetupGuide.vue')
const ServerDeploy = () => import('../views/ServerDeploy.vue')
const AdminConsole = () => import('../views/AdminConsole.vue')
const DomainManagement = () => import('../views/DomainManagement.vue')
const AccountManagement = () => import('../views/AccountManagement.vue')
const EmailClient = () => import('../views/EmailClient.vue')
const SecuritySettings = () => import('../views/SecuritySettings.vue')
const Settings = () => import('../views/Settings.vue')
const HelpCenter = () => import('../views/HelpCenter.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: false }
  },
  {
    path: '/auth',
    name: 'Auth',
    component: Auth,
    meta: { requiresAuth: false }
  },
  {
    path: '/setup-guide',
    name: 'SetupGuide',
    component: SetupGuide,
    meta: { requiresAuth: true }
  },
  {
    path: '/server-deploy',
    name: 'ServerDeploy',
    component: ServerDeploy,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'AdminConsole',
    component: AdminConsole,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/domains',
    name: 'DomainManagement',
    component: DomainManagement,
    meta: { requiresAuth: true }
  },
  {
    path: '/accounts',
    name: 'AccountManagement',
    component: AccountManagement,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/email',
    name: 'EmailClient',
    component: EmailClient,
    meta: { requiresAuth: true }
  },
  {
    path: '/security',
    name: 'SecuritySettings',
    component: SecuritySettings,
    meta: { requiresAuth: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: { requiresAuth: true }
  },
  {
    path: '/help',
    name: 'HelpCenter',
    component: HelpCenter,
    meta: { requiresAuth: false }
  },
  // 404路由
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters.isAuthenticated
  const isAdmin = store.getters.isAdmin
  
  // 检查是否需要认证
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({
      name: 'Auth',
      query: { redirect: to.fullPath }
    })
    return
  }
  
  // 检查是否需要管理员权限
  if (to.meta.requiresAdmin && !isAdmin) {
    next({
      name: 'Home'
    })
    return
  }
  
  next()
})

export default router