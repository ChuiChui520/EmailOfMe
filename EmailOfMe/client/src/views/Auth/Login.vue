<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h2>{{ $t('auth.loginTitle') }}</h2>
      </div>
      <div class="login-body">
        <el-form
          ref="loginForm"
          :model="loginForm"
          :rules="rules"
          label-position="top"
        >
          <el-form-item label="{{ $t('auth.email') }}" prop="email">
            <el-input
              v-model="loginForm.email"
              type="email"
              placeholder="{{ $t('auth.email') }}"
              prefix-icon="el-icon-message"
            ></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('auth.password') }}" prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="{{ $t('auth.password') }}"
              prefix-icon="el-icon-lock"
              show-password
            ></el-input>
          </el-form-item>
          <div class="form-actions">
            <a href="#" class="forgot-password">{{ $t('auth.forgotPassword') }}</a>
          </div>
          <el-form-item>
            <el-button
              type="primary"
              @click="handleLogin"
              :loading="loading"
              style="width: 100%"
            >
              {{ loading ? $t('common.loading') : $t('common.login') }}
            </el-button>
          </el-form-item>
        </el-form>
      </div>
      <div class="login-footer">
        <span>{{ $t('auth.noAccount') }}</span>
        <router-link to="/register" class="register-link">{{ $t('auth.register') }}</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        email: '',
        password: ''
      },
      loading: false,
      rules: {
        email: [
          { required: true, message: this.$t('auth.email') + '不能为空', trigger: 'blur' },
          { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' }
        ],
        password: [
          { required: true, message: this.$t('auth.password') + '不能为空', trigger: 'blur' },
          { min: 6, message: '密码长度不能少于6个字符', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    async handleLogin() {
      this.$refs.loginForm.validate(async (valid) => {
        if (valid) {
          this.loading = true
          try {
            // 调用登录API
            const response = await this.$store.dispatch('user/login', this.loginForm)
            if (response.success) {
              this.$message.success(this.$t('auth.loginSuccess'))
              // 登录成功后跳转到首页
              this.$router.push('/dashboard')
            } else {
              this.$message.error(response.message || this.$t('common.error'))
            }
          } catch (error) {
            console.error('Login error:', error)
            this.$message.error(this.$t('common.error') + ': ' + (error.message || '未知错误'))
          } finally {
            this.loading = false
          }
        }
      })
    }
  },
  mounted() {
    // 如果用户已登录，重定向到仪表盘
    if (this.$store.state.user.isAuthenticated) {
      this.$router.push('/dashboard')
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.login-box {
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  overflow: hidden;
}

.login-header {
  background: #667eea;
  color: white;
  padding: 1.5rem;
  text-align: center;
}

.login-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.login-body {
  padding: 2rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1rem;
}

.forgot-password {
  color: #667eea;
  font-size: 0.9rem;
  text-decoration: none;
}

.forgot-password:hover {
  color: #764ba2;
  text-decoration: underline;
}

.login-footer {
  padding: 1.5rem 2rem;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
  text-align: center;
  font-size: 0.9rem;
}

.register-link {
  color: #667eea;
  font-weight: 500;
  margin-left: 0.5rem;
  text-decoration: none;
}

.register-link:hover {
  color: #764ba2;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-container {
    padding: 1rem;
  }
  
  .login-box {
    max-width: 100%;
  }
}
</style>