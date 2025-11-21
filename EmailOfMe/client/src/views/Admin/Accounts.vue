<template>
  <div class="admin-accounts">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">{{ $t('adminAccounts.title') }}</h1>
        <p class="page-subtitle">{{ $t('adminAccounts.description') }}</p>
      </div>

      <div class="accounts-toolbar">
        <div class="toolbar-left">
          <el-button type="primary" @click="showCreateAccountDialog">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            {{ $t('adminAccounts.createAccount') }}
          </el-button>
        </div>
        <div class="toolbar-right">
          <div class="search-filter">
            <el-input
              v-model="searchQuery"
              placeholder="{{ $t('adminAccounts.search') }}"
              prefix-icon="Search"
              @input="handleSearch"
            ></el-input>
          </div>
          <el-select
            v-model="selectedDomain"
            placeholder="{{ $t('adminAccounts.filterDomain') }}"
            @change="handleDomainFilter"
            class="domain-filter"
          >
            <el-option
              v-for="domain in domains"
              :key="domain.id"
              :label="domain.name"
              :value="domain.name"
            ></el-option>
          </el-select>
        </div>
      </div>

      <div class="accounts-table">
        <el-table
          v-loading="loading"
          :data="filteredAccounts"
          style="width: 100%"
          border
          stripe
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            type="selection"
            width="55"
          ></el-table-column>
          <el-table-column
            prop="username"
            :label="$t('adminAccounts.username')"
            width="180"
          >
            <template #default="scope">
              <div class="user-info">
                <div class="user-avatar">{{ getInitials(scope.row.username) }}</div>
                <div class="user-name">{{ scope.row.username }}</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="email"
            :label="$t('adminAccounts.email')"
            width="250"
          ></el-table-column>
          <el-table-column
            prop="role"
            :label="$t('adminAccounts.role')"
            width="120"
          >
            <template #default="scope">
              <el-tag
                :type="scope.row.role === 'admin' ? 'primary' : 'success'"
                :effect="'dark'"
              >
                {{ scope.row.role === 'admin' ? $t('adminAccounts.admin') : $t('adminAccounts.user') }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column
            prop="status"
            :label="$t('adminAccounts.status')"
            width="120"
          >
            <template #default="scope">
              <el-switch
                v-model="scope.row.status"
                :active-value="'active'"
                :inactive-value="'inactive'"
                @change="updateUserStatus(scope.row.id, scope.row.status)"
                :active-text="$t('adminAccounts.active')"
                :inactive-text="$t('adminAccounts.inactive')"
              ></el-switch>
            </template>
          </el-table-column>
          <el-table-column
            prop="storageLimit"
            :label="$t('adminAccounts.storageLimit')"
            width="150"
          >
            <template #default="scope">
              <span>{{ scope.row.storageLimit }} GB</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="storageUsed"
            :label="$t('adminAccounts.storageUsed')"
            width="150"
          >
            <template #default="scope">
              <div>
                <span>{{ scope.row.storageUsed }} GB</span>
                <el-progress
                  :percentage="(scope.row.storageUsed / scope.row.storageLimit) * 100"
                  :show-text="false"
                  :color="getProgressColor(scope.row.storageUsed, scope.row.storageLimit)"
                  :stroke-width="6"
                  style="width: 100px; margin-top: 5px;"
                ></el-progress>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="createdAt"
            :label="$t('adminAccounts.createdAt')"
            width="180"
            sortable
          >
            <template #default="scope">
              {{ formatDate(scope.row.createdAt) }}
            </template>
          </el-table-column>
          <el-table-column
            :label="$t('adminAccounts.actions')"
            width="180"
            fixed="right"
          >
            <template #default="scope">
              <el-button
                type="primary"
                size="small"
                @click="editAccount(scope.row)"
                :disabled="!scope.row.status === 'active'"
              >
                {{ $t('adminAccounts.edit') }}
              </el-button>
              <el-button
                type="danger"
                size="small"
                @click="deleteAccount(scope.row)"
                :disabled="scope.row.role === 'admin'"
              >
                {{ $t('adminAccounts.delete') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalAccounts"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        ></el-pagination>
      </div>
    </div>

    <!-- 创建账户对话框 -->
    <el-dialog
      v-model="createDialogVisible"
      :title="$t('adminAccounts.createAccount')"
      width="600px"
      :before-close="handleCloseCreateDialog"
    >
      <el-form
        ref="createAccountForm"
        :model="createAccountForm"
        :rules="createAccountRules"
        label-width="120px"
      >
        <el-form-item
          label="{{ $t('adminAccounts.username') }}"
          prop="username"
        >
          <el-input
            v-model="createAccountForm.username"
            placeholder="{{ $t('adminAccounts.enterUsername') }}"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.email') }}"
          prop="email"
        >
          <el-input
            v-model="createAccountForm.email"
            placeholder="{{ $t('adminAccounts.enterEmail') }}"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.domain') }}"
          prop="domain"
        >
          <el-select
            v-model="createAccountForm.domain"
            placeholder="{{ $t('adminAccounts.selectDomain') }}"
          >
            <el-option
              v-for="domain in domains"
              :key="domain.id"
              :label="domain.name"
              :value="domain.name"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.password') }}"
          prop="password"
        >
          <el-input
            v-model="createAccountForm.password"
            type="password"
            placeholder="{{ $t('adminAccounts.enterPassword') }}"
            show-password
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.confirmPassword') }}"
          prop="confirmPassword"
        >
          <el-input
            v-model="createAccountForm.confirmPassword"
            type="password"
            placeholder="{{ $t('adminAccounts.confirmPassword') }}"
            show-password
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.role') }}"
          prop="role"
        >
          <el-radio-group v-model="createAccountForm.role">
            <el-radio :label="'user'">{{ $t('adminAccounts.user') }}</el-radio>
            <el-radio :label="'admin'">{{ $t('adminAccounts.admin') }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.storageLimit') }}"
          prop="storageLimit"
        >
          <el-input-number
            v-model="createAccountForm.storageLimit"
            :min="1"
            :max="1000"
            :step="1"
            :precision="0"
            style="width: 100%"
          ></el-input-number>
          <div class="form-hint">{{ $t('adminAccounts.storageLimitHint') }}</div>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.maxSendRate') }}"
          prop="maxSendRate"
        >
          <el-input-number
            v-model="createAccountForm.maxSendRate"
            :min="1"
            :max="1000"
            :step="1"
            :precision="0"
            style="width: 100%"
          ></el-input-number>
          <div class="form-hint">{{ $t('adminAccounts.maxSendRateHint') }}</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleCloseCreateDialog">{{ $t('adminAccounts.cancel') }}</el-button>
        <el-button type="primary" @click="submitCreateAccount">{{ $t('adminAccounts.create') }}</el-button>
      </template>
    </el-dialog>

    <!-- 编辑账户对话框 -->
    <el-dialog
      v-model="editDialogVisible"
      :title="$t('adminAccounts.editAccount')"
      width="600px"
      :before-close="handleCloseEditDialog"
    >
      <el-form
        ref="editAccountForm"
        :model="editAccountForm"
        :rules="editAccountRules"
        label-width="120px"
      >
        <el-form-item
          label="{{ $t('adminAccounts.username') }}"
          prop="username"
        >
          <el-input
            v-model="editAccountForm.username"
            :disabled="true"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.email') }}"
          prop="email"
        >
          <el-input
            v-model="editAccountForm.email"
            :disabled="true"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.newPassword') }}"
          prop="newPassword"
        >
          <el-input
            v-model="editAccountForm.newPassword"
            type="password"
            placeholder="{{ $t('adminAccounts.leaveEmptyPassword') }}"
            show-password
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.confirmNewPassword') }}"
          prop="confirmNewPassword"
        >
          <el-input
            v-model="editAccountForm.confirmNewPassword"
            type="password"
            placeholder="{{ $t('adminAccounts.leaveEmptyPassword') }}"
            show-password
          ></el-input>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.role') }}"
          prop="role"
        >
          <el-radio-group v-model="editAccountForm.role" :disabled="isEditingSelf">
            <el-radio :label="'user'">{{ $t('adminAccounts.user') }}</el-radio>
            <el-radio :label="'admin'">{{ $t('adminAccounts.admin') }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.storageLimit') }}"
          prop="storageLimit"
        >
          <el-input-number
            v-model="editAccountForm.storageLimit"
            :min="1"
            :max="1000"
            :step="1"
            :precision="0"
            style="width: 100%"
          ></el-input-number>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.maxSendRate') }}"
          prop="maxSendRate"
        >
          <el-input-number
            v-model="editAccountForm.maxSendRate"
            :min="1"
            :max="1000"
            :step="1"
            :precision="0"
            style="width: 100%"
          ></el-input-number>
        </el-form-item>
        <el-form-item
          label="{{ $t('adminAccounts.status') }}"
          prop="status"
        >
          <el-switch
            v-model="editAccountForm.status"
            :active-value="'active'"
            :inactive-value="'inactive'"
            :disabled="isEditingSelf"
          ></el-switch>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="handleCloseEditDialog">{{ $t('adminAccounts.cancel') }}</el-button>
        <el-button type="primary" @click="submitEditAccount">{{ $t('adminAccounts.save') }}</el-button>
      </template>
    </el-dialog>

    <!-- 批量操作确认对话框 -->
    <el-dialog
      v-model="batchActionDialogVisible"
      :title="batchActionTitle"
      width="400px"
    >
      <div class="batch-action-content">
        <p>{{ batchActionMessage }}</p>
        <div v-if="batchActionType === 'delete'" class="danger-warning">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          {{ $t('adminAccounts.batchDeleteWarning') }}
        </div>
      </div>
      <template #footer>
        <el-button @click="batchActionDialogVisible = false">{{ $t('adminAccounts.cancel') }}</el-button>
        <el-button type="primary" :danger="batchActionType === 'delete'" @click="confirmBatchAction">{{ $t('adminAccounts.confirm') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'AdminAccounts',
  data() {
    return {
      loading: false,
      accounts: [
        {
          id: 1,
          username: '张三',
          email: 'zhangsan@example.com',
          password: 'hashed_password',
          role: 'admin',
          status: 'active',
          storageLimit: 10,
          storageUsed: 2.5,
          maxSendRate: 100,
          createdAt: '2023-07-01T08:30:00Z',
          updatedAt: '2023-07-15T14:20:00Z'
        },
        {
          id: 2,
          username: '李四',
          email: 'lisi@example.com',
          password: 'hashed_password',
          role: 'user',
          status: 'active',
          storageLimit: 5,
          storageUsed: 1.2,
          maxSendRate: 50,
          createdAt: '2023-07-05T10:15:00Z',
          updatedAt: '2023-07-12T09:45:00Z'
        },
        {
          id: 3,
          username: '王五',
          email: 'wangwu@example.com',
          password: 'hashed_password',
          role: 'user',
          status: 'active',
          storageLimit: 5,
          storageUsed: 3.7,
          maxSendRate: 50,
          createdAt: '2023-07-10T16:45:00Z',
          updatedAt: '2023-07-13T11:30:00Z'
        },
        {
          id: 4,
          username: '赵六',
          email: 'zhaoliu@example.com',
          password: 'hashed_password',
          role: 'user',
          status: 'inactive',
          storageLimit: 5,
          storageUsed: 0.8,
          maxSendRate: 50,
          createdAt: '2023-07-12T09:20:00Z',
          updatedAt: '2023-07-14T15:10:00Z'
        },
        {
          id: 5,
          username: '孙七',
          email: 'sunqi@example.com',
          password: 'hashed_password',
          role: 'user',
          status: 'active',
          storageLimit: 5,
          storageUsed: 0.3,
          maxSendRate: 50,
          createdAt: '2023-07-15T08:50:00Z',
          updatedAt: '2023-07-15T08:50:00Z'
        }
      ],
      domains: [
        { id: 1, name: 'example.com', status: 'active', primary: true },
        { id: 2, name: 'company.org', status: 'active', primary: false },
        { id: 3, name: 'test.net', status: 'inactive', primary: false }
      ],
      searchQuery: '',
      selectedDomain: '',
      currentPage: 1,
      pageSize: 10,
      totalAccounts: 5,
      selectedAccounts: [],
      
      // 创建账户表单
      createDialogVisible: false,
      createAccountForm: {
        username: '',
        email: '',
        domain: '',
        password: '',
        confirmPassword: '',
        role: 'user',
        storageLimit: 5,
        maxSendRate: 50
      },
      createAccountRules: {
        username: [
          { required: true, message: this.$t('adminAccounts.usernameRequired'), trigger: 'blur' },
          { min: 2, max: 30, message: this.$t('adminAccounts.usernameLength'), trigger: 'blur' }
        ],
        email: [
          { required: true, message: this.$t('adminAccounts.emailRequired'), trigger: 'blur' },
          { type: 'email', message: this.$t('adminAccounts.emailInvalid'), trigger: 'blur' }
        ],
        domain: [
          { required: true, message: this.$t('adminAccounts.domainRequired'), trigger: 'change' }
        ],
        password: [
          { required: true, message: this.$t('adminAccounts.passwordRequired'), trigger: 'blur' },
          { min: 8, message: this.$t('adminAccounts.passwordLength'), trigger: 'blur' },
          { pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/, message: this.$t('adminAccounts.passwordPattern'), trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: this.$t('adminAccounts.confirmPasswordRequired'), trigger: 'blur' },
          { validator: this.validateConfirmPassword, trigger: 'blur' }
        ],
        storageLimit: [
          { required: true, message: this.$t('adminAccounts.storageLimitRequired'), trigger: 'blur' }
        ],
        maxSendRate: [
          { required: true, message: this.$t('adminAccounts.maxSendRateRequired'), trigger: 'blur' }
        ]
      },
      
      // 编辑账户表单
      editDialogVisible: false,
      editingAccountId: null,
      editAccountForm: {
        id: null,
        username: '',
        email: '',
        newPassword: '',
        confirmNewPassword: '',
        role: 'user',
        storageLimit: 5,
        maxSendRate: 50,
        status: 'active'
      },
      editAccountRules: {
        newPassword: [
          { min: 8, message: this.$t('adminAccounts.passwordLength'), trigger: 'blur' },
          { pattern: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/, message: this.$t('adminAccounts.passwordPattern'), trigger: 'blur' }
        ],
        confirmNewPassword: [
          { validator: this.validateConfirmEditPassword, trigger: 'blur' }
        ],
        storageLimit: [
          { required: true, message: this.$t('adminAccounts.storageLimitRequired'), trigger: 'blur' }
        ],
        maxSendRate: [
          { required: true, message: this.$t('adminAccounts.maxSendRateRequired'), trigger: 'blur' }
        ]
      },
      
      // 批量操作
      batchActionDialogVisible: false,
      batchActionType: '', // 'activate', 'deactivate', 'delete'
      batchActionTitle: '',
      batchActionMessage: ''
    }
  },
  computed: {
    filteredAccounts() {
      let result = [...this.accounts]
      
      // 搜索过滤
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        result = result.filter(account => 
          account.username.toLowerCase().includes(query) ||
          account.email.toLowerCase().includes(query)
        )
      }
      
      // 域名过滤
      if (this.selectedDomain) {
        result = result.filter(account => 
          account.email.endsWith(`@${this.selectedDomain}`)
        )
      }
      
      // 分页
      this.totalAccounts = result.length
      return result.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    isEditingSelf() {
      // 检查是否正在编辑自己
      // 在实际项目中，这里会从用户会话中获取当前用户ID
      const currentUserId = 1 // 假设当前管理员ID为1
      return this.editAccountForm.id === currentUserId
    }
  },
  mounted() {
    this.loadAccounts()
  },
  methods: {
    loadAccounts() {
      this.loading = true
      // 在实际项目中，这里会调用API获取账户数据
      setTimeout(() => {
        // 模拟API响应延迟
        this.loading = false
      }, 500)
    },
    getInitials(name) {
      return name ? name.charAt(0).toUpperCase() : '?'
    },
    formatDate(timestamp) {
      const date = new Date(timestamp)
      return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    getProgressColor(used, limit) {
      const percentage = (used / limit) * 100
      if (percentage < 70) return '#67C23A'
      else if (percentage < 85) return '#E6A23C'
      else return '#F56C6C'
    },
    
    // 搜索和过滤
    handleSearch() {
      this.currentPage = 1
    },
    handleDomainFilter() {
      this.currentPage = 1
    },
    
    // 分页
    handleSizeChange(size) {
      this.pageSize = size
      this.currentPage = 1
    },
    handleCurrentChange(current) {
      this.currentPage = current
    },
    
    // 选择处理
    handleSelectionChange(selection) {
      this.selectedAccounts = selection
    },
    
    // 创建账户
    showCreateAccountDialog() {
      this.resetCreateForm()
      this.createDialogVisible = true
    },
    resetCreateForm() {
      this.createAccountForm = {
        username: '',
        email: '',
        domain: this.domains.find(d => d.primary)?.name || (this.domains.length > 0 ? this.domains[0].name : ''),
        password: '',
        confirmPassword: '',
        role: 'user',
        storageLimit: 5,
        maxSendRate: 50
      }
      if (this.$refs.createAccountForm) {
        this.$refs.createAccountForm.resetFields()
      }
    },
    handleCloseCreateDialog() {
      this.resetCreateForm()
      this.createDialogVisible = false
    },
    submitCreateAccount() {
      this.$refs.createAccountForm.validate((valid) => {
        if (valid) {
          this.loading = true
          
          // 在实际项目中，这里会调用API创建账户
          setTimeout(() => {
            const newAccount = {
              id: Date.now(),
              username: this.createAccountForm.username,
              email: this.createAccountForm.email || `${this.createAccountForm.username}@${this.createAccountForm.domain}`,
              password: 'hashed_password',
              role: this.createAccountForm.role,
              status: 'active',
              storageLimit: this.createAccountForm.storageLimit,
              storageUsed: 0,
              maxSendRate: this.createAccountForm.maxSendRate,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            }
            
            this.accounts.unshift(newAccount)
            this.resetCreateForm()
            this.createDialogVisible = false
            this.loading = false
            this.$message.success(this.$t('adminAccounts.accountCreated'))
          }, 1000)
        }
      })
    },
    
    // 编辑账户
    editAccount(account) {
      this.editingAccountId = account.id
      this.editAccountForm = {
        id: account.id,
        username: account.username,
        email: account.email,
        newPassword: '',
        confirmNewPassword: '',
        role: account.role,
        storageLimit: account.storageLimit,
        maxSendRate: account.maxSendRate,
        status: account.status
      }
      this.editDialogVisible = true
    },
    handleCloseEditDialog() {
      this.editingAccountId = null
      this.editAccountForm = {
        id: null,
        username: '',
        email: '',
        newPassword: '',
        confirmNewPassword: '',
        role: 'user',
        storageLimit: 5,
        maxSendRate: 50,
        status: 'active'
      }
      if (this.$refs.editAccountForm) {
        this.$refs.editAccountForm.resetFields()
      }
      this.editDialogVisible = false
    },
    submitEditAccount() {
      this.$refs.editAccountForm.validate((valid) => {
        if (valid) {
          this.loading = true
          
          // 在实际项目中，这里会调用API更新账户
          setTimeout(() => {
            const index = this.accounts.findIndex(a => a.id === this.editingAccountId)
            if (index !== -1) {
              this.accounts[index] = {
                ...this.accounts[index],
                role: this.editAccountForm.role,
                storageLimit: this.editAccountForm.storageLimit,
                maxSendRate: this.editAccountForm.maxSendRate,
                status: this.editAccountForm.status,
                updatedAt: new Date().toISOString()
              }
              
              // 如果更新了密码
              if (this.editAccountForm.newPassword) {
                this.accounts[index].password = 'hashed_password' // 在实际项目中会是哈希后的密码
              }
            }
            
            this.handleCloseEditDialog()
            this.loading = false
            this.$message.success(this.$t('adminAccounts.accountUpdated'))
          }, 1000)
        }
      })
    },
    
    // 删除账户
    deleteAccount(account) {
      this.$confirm(
        this.$t('adminAccounts.deleteConfirmation', { username: account.username }),
        this.$t('adminAccounts.deleteAccount'),
        {
          confirmButtonText: this.$t('adminAccounts.confirm'),
          cancelButtonText: this.$t('adminAccounts.cancel'),
          type: 'warning'
        }
      ).then(() => {
        this.loading = true
        
        // 在实际项目中，这里会调用API删除账户
        setTimeout(() => {
          const index = this.accounts.findIndex(a => a.id === account.id)
          if (index !== -1) {
            this.accounts.splice(index, 1)
          }
          this.loading = false
          this.$message.success(this.$t('adminAccounts.accountDeleted'))
        }, 1000)
      }).catch(() => {
        // 用户取消删除
      })
    },
    
    // 更新用户状态
    updateUserStatus(userId, newStatus) {
      this.loading = true
      
      // 在实际项目中，这里会调用API更新用户状态
      setTimeout(() => {
        const user = this.accounts.find(a => a.id === userId)
        if (user) {
          user.status = newStatus
          user.updatedAt = new Date().toISOString()
        }
        this.loading = false
        this.$message.success(this.$t('adminAccounts.statusUpdated'))
      }, 500)
    },
    
    // 批量操作
    showBatchActionDialog(type) {
      if (this.selectedAccounts.length === 0) {
        this.$message.warning(this.$t('adminAccounts.selectAtLeastOne'))
        return
      }
      
      this.batchActionType = type
      
      switch (type) {
        case 'activate':
          this.batchActionTitle = this.$t('adminAccounts.activateAccounts')
          this.batchActionMessage = this.$t('adminAccounts.batchActivateMessage', { count: this.selectedAccounts.length })
          break
        case 'deactivate':
          this.batchActionTitle = this.$t('adminAccounts.deactivateAccounts')
          this.batchActionMessage = this.$t('adminAccounts.batchDeactivateMessage', { count: this.selectedAccounts.length })
          break
        case 'delete':
          // 过滤掉管理员账户
          const nonAdminAccounts = this.selectedAccounts.filter(a => a.role !== 'admin')
          if (nonAdminAccounts.length === 0) {
            this.$message.warning(this.$t('adminAccounts.cannotDeleteAdmin'))
            return
          }
          this.selectedAccounts = nonAdminAccounts
          this.batchActionTitle = this.$t('adminAccounts.deleteAccounts')
          this.batchActionMessage = this.$t('adminAccounts.batchDeleteMessage', { count: this.selectedAccounts.length })
          break
      }
      
      this.batchActionDialogVisible = true
    },
    confirmBatchAction() {
      this.loading = true
      
      // 在实际项目中，这里会调用API执行批量操作
      setTimeout(() => {
        const idsToProcess = this.selectedAccounts.map(a => a.id)
        
        switch (this.batchActionType) {
          case 'activate':
            this.accounts.forEach(account => {
              if (idsToProcess.includes(account.id)) {
                account.status = 'active'
                account.updatedAt = new Date().toISOString()
              }
            })
            this.$message.success(this.$t('adminAccounts.accountsActivated'))
            break
          case 'deactivate':
            this.accounts.forEach(account => {
              if (idsToProcess.includes(account.id)) {
                account.status = 'inactive'
                account.updatedAt = new Date().toISOString()
              }
            })
            this.$message.success(this.$t('adminAccounts.accountsDeactivated'))
            break
          case 'delete':
            this.accounts = this.accounts.filter(account => 
              !idsToProcess.includes(account.id)
            )
            this.$message.success(this.$t('adminAccounts.accountsDeleted'))
            break
        }
        
        this.selectedAccounts = []
        this.batchActionDialogVisible = false
        this.loading = false
      }, 1000)
    },
    
    // 表单验证
    validateConfirmPassword(rule, value, callback) {
      if (value !== this.createAccountForm.password) {
        callback(new Error(this.$t('adminAccounts.passwordsNotMatch')))
      } else {
        callback()
      }
    },
    validateConfirmEditPassword(rule, value, callback) {
      if (value && value !== this.editAccountForm.newPassword) {
        callback(new Error(this.$t('adminAccounts.passwordsNotMatch')))
      } else {
        callback()
      }
    }
  }
}
</script>

<style scoped>
.admin-accounts {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding: 2rem 0;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-header {
  margin-bottom: 2rem;
}

.page-title {
  color: #2c3e50;
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
}

.page-subtitle {
  color: #636e72;
  font-size: 1.1rem;
}

.accounts-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.toolbar-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.search-filter {
  width: 300px;
}

.domain-filter {
  width: 200px;
}

.accounts-table {
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 1rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #667eea;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  flex-shrink: 0;
}

.user-name {
  font-weight: 500;
  color: #2c3e50;
}

.form-hint {
  font-size: 0.85rem;
  color: #909399;
  margin-top: 0.5rem;
}

.batch-action-content {
  padding: 1rem 0;
}

.danger-warning {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background-color: #fff1f0;
  border: 1px solid #ffccc7;
  border-radius: 6px;
  padding: 1rem;
  margin-top: 1rem;
  color: #f5222d;
}

.danger-warning svg {
  flex-shrink: 0;
  margin-top: 2px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .container {
    max-width: 1200px;
  }
}

@media (max-width: 768px) {
  .admin-accounts {
    padding: 1rem 0;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .accounts-toolbar {
    flex-direction: column;
    align-items: stretch;
  }
  
  .toolbar-right {
    flex-direction: column;
  }
  
  .search-filter,
  .domain-filter {
    width: 100%;
  }
  
  .accounts-table {
    overflow-x: auto;
  }
  
  .pagination {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 0.75rem;
  }
  
  .page-title {
    font-size: 1.5rem;
  }
}
</style>