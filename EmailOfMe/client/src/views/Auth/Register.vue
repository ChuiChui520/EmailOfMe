<template>
  <div class="register-container">
    <div class="register-box">
      <div class="register-header">
        <h2>{{ $t('auth.registerTitle') }}</h2>
      </div>
      <div class="register-body">
        <el-form
          ref="registerForm"
          :model="registerForm"
          :rules="rules"
          label-position="top"
        >
          <el-form-item label="{{ $t('auth.fullName') }}" prop="fullName">
            <el-input
              v-model="registerForm.fullName"
              placeholder="{{ $t('auth.fullName') }}"
              prefix-icon="el-icon-user"
            ></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('auth.email') }}" prop="email">
            <el-input
              v-model="registerForm.email"
              type="email"
              placeholder="{{ $t('auth.email') }}"
              prefix-icon="el-icon-message"
            ></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('auth.password') }}" prop="password">
            <el-input
              v-model="registerForm.password"
              type="password"
              placeholder="{{ $t('auth.password') }}"
              prefix-icon="el-icon-lock"
              show-password
            ></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('auth.confirmPassword') }}" prop="confirmPassword">
            <el-input
              v-model="registerForm.confirmPassword"
              type="password"
              placeholder="{{ $t('auth.confirmPassword') }}"
              prefix-icon="el-icon-lock"
              show-password
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              @click="handleRegister"
              :loading="loading"
              style="width: 100%"
            >
              {{ loading ? $t('common.loading') : $t('common.register') }}
            </el-button>
          </el-form-item>
        </el-form>
      </div>
      <div class="register-footer">
        <span>{{ $t('auth.haveAccount') }}</span>
        <router-link to="/login" class="login-link">{{ $t('auth.login') }}</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      registerForm: {
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
      },
      loading: false,
      rules: {
        fullName: [
          { required: true, message: this.$t('auth.fullName') + '不能为空', trigger: 'blur' },
          { min: 2, max: 50, message: '姓名长度在 2 到 50 个字符', trigger: 'blur' }
        ],
        email: [
          { required: true, message: this.$t('auth.email') + '不能为空', trigger: 'blur' },
          { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' }
        ],
        password: [
          { required: true, message: this.$t('auth.password') + '不能为空', trigger: 'blur' },
          { min: 6, message: '密码长度不能少于6个字符', trigger: 'blur' },
          { pattern: /^(?=.*[a-zA-Z])(?=.*\d).+$/, message: '密码必须包含字母和数字', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: this.$t('auth.confirmPassword') + '不能为空', trigger: 'blur' },
          { 
            validator: (rule, value, callback) => {
              if (value !== this.registerForm.password) {
                callback(new Error('两次输入的密码不一致'))
              } else {
                callback()
              }
            }, 
            trigger: 'blur' 
          }
        ]
      }
    }
  },
  methods: {
    async handleRegister() {
      this.$refs.registerForm.validate(async (valid) => {
        if (valid) {
          this.loading = true
          try {
            // 调用注册API
            const response = await this.$store.dispatch('user/register', this.registerForm)
            if (response.success) {
              this.$message.success(this.$t('auth.registerSuccess'))
              // 注册成功后跳转到登录页
              this.$router.push('/login')
            } else {
              this.$message.error(response.message || this.$t('common.error'))
            }
          } catch (error) {
            console.error('Register error:', error)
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
.register-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.register-box {
  background: white;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  overflow: hidden;
}

.register-header {
  background: #667eea;
  color: white;
  padding: 1.5rem;
  text-align: center;
}

.register-header h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.register-body {
  padding: 2rem;
}

.register-footer {
  padding: 1.5rem 2rem;
  background: #f8f9fa;
  border-top: 1px solid #e9ecef;
  text-align: center;
  font-size: 0.9rem;
}

.login-link {
  color: #667eea;
  font-weight: 500;
  margin-left: 0.5rem;
  text-decoration: none;
}

.login-link:hover {
  color: #764ba2;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .register-container {
    padding: 1rem;
  }
  
  .register-box {
    max-width: 100%;
  }
}
</style>