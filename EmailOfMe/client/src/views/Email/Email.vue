<template>
  <div class="email-container">
    <!-- 左侧边栏 -->
    <div class="email-sidebar">
      <!-- 用户信息 -->
      <div class="user-info">
        <div class="user-avatar">
          {{ userInitials }}
        </div>
        <div class="user-details">
          <div class="user-name">{{ currentUser?.name }}</div>
          <div class="user-email">{{ currentUser?.email }}</div>
        </div>
        <el-dropdown @command="handleUserCommand">
          <i class="el-icon-more"></i>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">{{ $t('email.accountSettings') }}</el-dropdown-item>
              <el-dropdown-item command="signature">{{ $t('email.signatureSettings') }}</el-dropdown-item>
              <el-dropdown-item command="filter">{{ $t('email.filterSettings') }}</el-dropdown-item>
              <el-dropdown-item command="logout">{{ $t('email.logout') }}</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <!-- 邮件文件夹 -->
      <div class="folders-section">
        <div class="section-title">{{ $t('email.folders') }}</div>
        <div class="folder-list">
          <div 
            class="folder-item" 
            :class="{ active: selectedFolder === 'inbox' }"
            @click="selectFolder('inbox')"
          >
            <i class="el-icon-message"></i>
            <span class="folder-name">{{ $t('email.inbox') }}</span>
            <span class="folder-count" v-if="unreadCount > 0">{{ unreadCount }}</span>
          </div>
          <div 
            class="folder-item" 
            :class="{ active: selectedFolder === 'sent' }"
            @click="selectFolder('sent')"
          >
            <i class="el-icon-document-copy"></i>
            <span class="folder-name">{{ $t('email.sent') }}</span>
          </div>
          <div 
            class="folder-item" 
            :class="{ active: selectedFolder === 'drafts' }"
            @click="selectFolder('drafts')"
          >
            <i class="el-icon-edit-outline"></i>
            <span class="folder-name">{{ $t('email.drafts') }}</span>
            <span class="folder-count" v-if="draftCount > 0">{{ draftCount }}</span>
          </div>
          <div 
            class="folder-item" 
            :class="{ active: selectedFolder === 'trash' }"
            @click="selectFolder('trash')"
          >
            <i class="el-icon-delete"></i>
            <span class="folder-name">{{ $t('email.trash') }}</span>
          </div>
          <div 
            class="folder-item" 
            :class="{ active: selectedFolder === 'spam' }"
            @click="selectFolder('spam')"
          >
            <i class="el-icon-warning-outline"></i>
            <span class="folder-name">{{ $t('email.spam') }}</span>
            <span class="folder-count" v-if="spamCount > 0">{{ spamCount }}</span>
          </div>
        </div>
      </div>

      <!-- 自定义文件夹 -->
      <div class="custom-folders-section">
        <div class="section-title">
          <span>{{ $t('email.customFolders') }}</span>
          <i class="el-icon-plus" @click="showCreateFolderDialog = true"></i>
        </div>
        <div class="folder-list">
          <div 
            v-for="folder in customFolders" 
            :key="folder.id"
            class="folder-item custom-folder"
            :class="{ active: selectedFolder === folder.id }"
            @click="selectFolder(folder.id)"
          >
            <i class="el-icon-collection-tag"></i>
            <span class="folder-name">{{ folder.name }}</span>
            <span class="folder-count" v-if="folder.count > 0">{{ folder.count }}</span>
            <i class="el-icon-setting" @click.stop="showFolderOptions(folder)"></i>
          </div>
          <div v-if="customFolders.length === 0" class="no-folders">
            {{ $t('email.noCustomFolders') }}
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="email-main">
      <!-- 工具栏 -->
      <div class="email-toolbar">
        <div class="toolbar-left">
          <el-button type="primary" @click="composeEmail">
            <i class="el-icon-edit"></i> {{ $t('email.compose') }}
          </el-button>
          <div class="toolbar-actions">
            <el-button 
              icon="el-icon-refresh" 
              @click="refreshEmails" 
              :loading="loading"
            ></el-button>
            <el-button 
              icon="el-icon-delete" 
              @click="deleteSelectedEmails" 
              :disabled="!selectedEmails.length"
            ></el-button>
            <el-button 
              icon="el-icon-share" 
              @click="moveSelectedEmails" 
              :disabled="!selectedEmails.length"
            ></el-button>
            <el-dropdown v-if="selectedEmails.length > 0">
              <el-button icon="el-icon-more"></el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="markAsRead">{{ $t('email.markAsRead') }}</el-dropdown-item>
                  <el-dropdown-item @click="markAsUnread">{{ $t('email.markAsUnread') }}</el-dropdown-item>
                  <el-dropdown-item @click="markAsSpam">{{ $t('email.markAsSpam') }}</el-dropdown-item>
                  <el-dropdown-item @click="addLabels">{{ $t('email.addLabels') }}</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
        <div class="toolbar-right">
          <div class="search-bar">
            <el-input
              v-model="searchQuery"
              placeholder="{{ $t('email.searchEmails') }}"
              prefix-icon="el-icon-search"
              @keyup.enter="searchEmails"
            ></el-input>
          </div>
          <el-dropdown>
            <el-button icon="el-icon-s-tools"></el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="showFilterOptions = true">{{ $t('email.filter') }}</el-dropdown-item>
                <el-dropdown-item @click="toggleViewMode">{{ $t('email.toggleViewMode') }}</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>

      <!-- 邮件列表 -->
      <div class="email-list">
        <div 
          v-for="email in displayedEmails" 
          :key="email.id"
          class="email-item"
          :class="{ 
            'unread': !email.isRead,
            'selected': selectedEmails.includes(email.id),
            'active': selectedEmailId === email.id
          }"
          @click="selectEmail(email)"
        >
          <div class="email-checkbox">
            <el-checkbox 
              v-model="email.selected" 
              @change="updateSelectedEmails"
              @click.stop
            ></el-checkbox>
          </div>
          <div class="email-star" @click.stop="toggleStar(email)">
            <i :class="email.starred ? 'el-icon-star-on' : 'el-icon-star-off'"></i>
          </div>
          <div class="email-content">
            <div class="email-header">
              <div class="email-sender">
                {{ email.from }}
              </div>
              <div class="email-subject">{{ email.subject }}</div>
              <div class="email-time">{{ formatTime(email.receivedAt) }}</div>
            </div>
            <div class="email-preview">{{ email.preview }}</div>
            <div class="email-tags">
              <span v-for="tag in email.tags" :key="tag" class="email-tag">{{ tag }}</span>
            </div>
          </div>
        </div>
        <div v-if="emails.length === 0" class="no-emails">
          <i class="el-icon-message"></i>
          <p>{{ $t('email.noEmailsInFolder') }}</p>
        </div>
        <div v-if="loading" class="loading-emails">
          <el-loading-spinner></el-loading-spinner>
          <p>{{ $t('email.loadingEmails') }}</p>
        </div>
      </div>

      <!-- 分页 -->
      <div class="pagination" v-if="emails.length > 0">
        <el-pagination
          background
          layout="prev, pager, next, jumper, total"
          :total="totalEmails"
          :current-page.sync="currentPage"
          :page-size="pageSize"
          @current-change="handlePageChange"
        ></el-pagination>
      </div>
    </div>

    <!-- 右侧邮件详情 -->
    <div class="email-detail" v-if="selectedEmail">
      <div class="email-detail-header">
        <div class="detail-actions">
          <el-button icon="el-icon-back" @click="deselectEmail"></el-button>
          <el-button icon="el-icon-share"></el-button>
          <el-button icon="el-icon-delete" @click="deleteCurrentEmail"></el-button>
          <el-button icon="el-icon-more"></el-button>
        </div>
        <div class="detail-view-actions">
          <el-button icon="el-icon-printer"></el-button>
          <el-button icon="el-icon-download"></el-button>
        </div>
      </div>
      
      <div class="email-detail-content">
        <div class="email-detail-header-info">
          <div class="email-detail-subject">{{ selectedEmail.subject }}</div>
          <div class="email-detail-from">
            <strong>{{ $t('email.from') }}:</strong> {{ selectedEmail.from }}
          </div>
          <div class="email-detail-to" v-if="selectedEmail.to">
            <strong>{{ $t('email.to') }}:</strong> {{ selectedEmail.to }}
          </div>
          <div class="email-detail-cc" v-if="selectedEmail.cc">
            <strong>{{ $t('email.cc') }}:</strong> {{ selectedEmail.cc }}
          </div>
          <div class="email-detail-bcc" v-if="selectedEmail.bcc">
            <strong>{{ $t('email.bcc') }}:</strong> {{ selectedEmail.bcc }}
          </div>
          <div class="email-detail-date">
            <strong>{{ $t('email.date') }}:</strong> {{ formatDetailDate(selectedEmail.receivedAt) }}
          </div>
        </div>
        
        <div class="email-detail-body" v-html="selectedEmail.content"></div>
        
        <div class="email-attachments" v-if="selectedEmail.attachments && selectedEmail.attachments.length > 0">
          <div class="attachments-title">{{ $t('email.attachments') }} ({{ selectedEmail.attachments.length }})</div>
          <div class="attachments-list">
            <div 
              v-for="attachment in selectedEmail.attachments" 
              :key="attachment.id"
              class="attachment-item"
            >
              <i class="el-icon-document"></i>
              <div class="attachment-info">
                <div class="attachment-name">{{ attachment.name }}</div>
                <div class="attachment-size">{{ formatFileSize(attachment.size) }}</div>
              </div>
              <el-button 
                type="text" 
                icon="el-icon-download" 
                @click="downloadAttachment(attachment)"
              ></el-button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="email-detail-footer">
        <div class="reply-actions">
          <el-button @click="replyEmail" size="small">{{ $t('email.reply') }}</el-button>
          <el-button @click="replyAllEmail" size="small">{{ $t('email.replyAll') }}</el-button>
          <el-button @click="forwardEmail" size="small">{{ $t('email.forward') }}</el-button>
        </div>
        <div class="star-action">
          <el-button 
            :type="selectedEmail.starred ? 'primary' : 'default'" 
            icon="el-icon-star-on" 
            size="small"
            @click="toggleStar(selectedEmail)"
          ></el-button>
        </div>
      </div>
    </div>

    <!-- 新建邮件对话框 -->
    <el-dialog 
      v-model="showComposeDialog" 
      title="{{ $t('email.composeEmail') }}" 
      width="800px"
      fullscreen-button
      @close="resetComposeForm"
    >
      <div class="compose-form">
        <el-form label-position="top">
          <el-form-item label="{{ $t('email.to') }}">
            <el-input 
              v-model="composeForm.to" 
              placeholder="{{ $t('email.enterRecipients') }}"
              @keyup.enter.native="focusSubject"
            ></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('email.cc') }}" v-if="showCc">
            <el-input v-model="composeForm.cc" placeholder="{{ $t('email.enterCcRecipients') }}"></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('email.bcc') }}" v-if="showBcc">
            <el-input v-model="composeForm.bcc" placeholder="{{ $t('email.enterBccRecipients') }}"></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('email.subject') }}">
            <el-input 
              v-model="composeForm.subject" 
              placeholder="{{ $t('email.enterSubject') }}"
              ref="subjectInput"
            ></el-input>
          </el-form-item>
          <el-form-item label="{{ $t('email.content') }}">
            <div class="editor-toolbar">
              <div class="format-actions">
                <el-button size="mini" icon="el-icon-bold" @click="formatText('bold')"></el-button>
                <el-button size="mini" icon="el-icon-italic" @click="formatText('italic')"></el-button>
                <el-button size="mini" icon="el-icon-underline" @click="formatText('underline')"></el-button>
                <el-divider direction="vertical"></el-divider>
                <el-button size="mini" icon="el-icon-d-arrow-left" @click="formatText('alignLeft')"></el-button>
                <el-button size="mini" icon="el-icon-d-arrow-right" @click="formatText('alignRight')"></el-button>
                <el-button size="mini" icon="el-icon-d-arrow-up" @click="formatText('alignCenter')"></el-button>
                <el-divider direction="vertical"></el-divider>
                <el-button size="mini" icon="el-icon-document-copy" @click="formatText('insertLink')"></el-button>
                <el-button size="mini" icon="el-icon-picture-outline" @click="triggerFileInput"></el-button>
                <input 
                  type="file" 
                  ref="fileInput" 
                  style="display: none" 
                  multiple 
                  @change="handleFileSelect"
                />
              </div>
            </div>
            <div 
              class="email-editor" 
              contenteditable="true" 
              v-model="composeForm.content"
              @input="updateContent"
            ></div>
          </el-form-item>
          <el-form-item v-if="composeForm.attachments && composeForm.attachments.length > 0">
            <div class="attachments-section">
              <div class="attachments-header">{{ $t('email.attachments') }}:</div>
              <div class="attachments-preview">
                <div 
                  v-for="(attachment, index) in composeForm.attachments" 
                  :key="index"
                  class="attachment-preview-item"
                >
                  <i class="el-icon-document"></i>
                  <span class="attachment-name">{{ attachment.name }}</span>
                  <span class="attachment-size">{{ formatFileSize(attachment.size) }}</span>
                  <i class="el-icon-close" @click="removeAttachment(index)"></i>
                </div>
              </div>
            </div>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <el-button @click="saveDraft">{{ $t('email.saveDraft') }}</el-button>
        <el-button @click="toggleCc">{{ showCc ? $t('email.hideCc') : $t('email.showCc') }}</el-button>
        <el-button @click="toggleBcc">{{ showBcc ? $t('email.hideBcc') : $t('email.showBcc') }}</el-button>
        <el-button type="primary" @click="sendEmail">{{ $t('email.send') }}</el-button>
      </template>
    </el-dialog>

    <!-- 创建文件夹对话框 -->
    <el-dialog 
      v-model="showCreateFolderDialog" 
      title="{{ $t('email.createFolder') }}" 
      width="400px"
    >
      <el-form>
        <el-form-item label="{{ $t('email.folderName') }}">
          <el-input v-model="newFolderName" placeholder="{{ $t('email.enterFolderName') }}"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateFolderDialog = false">{{ $t('email.cancel') }}</el-button>
        <el-button 
          type="primary" 
          @click="createFolder" 
          :disabled="!newFolderName.trim()"
        >{{ $t('email.create') }}</el-button>
      </template>
    </el-dialog>

    <!-- 移动邮件对话框 -->
    <el-dialog 
      v-model="showMoveDialog" 
      title="{{ $t('email.moveToFolder') }}" 
      width="400px"
    >
      <div class="folder-select-list">
        <div 
          v-for="folder in allFolders" 
          :key="folder.id"
          class="folder-select-item"
          :class="{ active: selectedMoveFolder === folder.id }"
          @click="selectedMoveFolder = folder.id"
        >
          <i :class="getFolderIcon(folder.id)"></i>
          <span class="folder-name">{{ getFolderName(folder.id, folder.name) }}</span>
        </div>
      </div>
      <template #footer>
        <el-button @click="showMoveDialog = false">{{ $t('email.cancel') }}</el-button>
        <el-button 
          type="primary" 
          @click="moveEmails" 
          :disabled="!selectedMoveFolder"
        >{{ $t('email.move') }}</el-button>
      </template>
    </el-dialog>

    <!-- 筛选条件对话框 -->
    <el-dialog 
      v-model="showFilterOptions" 
      title="{{ $t('email.filterOptions') }}" 
      width="600px"
    >
      <el-form label-position="top">
        <el-form-item label="{{ $t('email.from') }}">
          <el-input v-model="filterOptions.from" placeholder="{{ $t('email.enterSender') }}"></el-input>
        </el-form-item>
        <el-form-item label="{{ $t('email.to') }}">
          <el-input v-model="filterOptions.to" placeholder="{{ $t('email.enterRecipient') }}"></el-input>
        </el-form-item>
        <el-form-item label="{{ $t('email.subject') }}">
          <el-input v-model="filterOptions.subject" placeholder="{{ $t('email.enterSubjectKeyword') }}"></el-input>
        </el-form-item>
        <el-form-item label="{{ $t('email.hasAttachment') }}">
          <el-switch v-model="filterOptions.hasAttachment"></el-switch>
        </el-form-item>
        <el-form-item label="{{ $t('email.dateRange') }}">
          <el-date-picker
            v-model="filterOptions.dateRange"
            type="daterange"
            range-separator="to"
            start-placeholder="Start date"
            end-placeholder="End date"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="{{ $t('email.status') }}">
          <el-select v-model="filterOptions.status" placeholder="{{ $t('email.selectStatus') }}">
            <el-option label="{{ $t('email.all') }}" value="all"></el-option>
            <el-option label="{{ $t('email.read') }}" value="read"></el-option>
            <el-option label="{{ $t('email.unread') }}" value="unread"></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="resetFilters">{{ $t('email.reset') }}</el-button>
        <el-button type="primary" @click="applyFilters">{{ $t('email.apply') }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'Email',
  data() {
    return {
      // 用户信息
      currentUser: {
        name: '张三',
        email: 'zhangsan@example.com'
      },
      
      // 文件夹相关
      selectedFolder: 'inbox',
      customFolders: [],
      allFolders: [
        { id: 'inbox', name: 'inbox' },
        { id: 'sent', name: 'sent' },
        { id: 'drafts', name: 'drafts' },
        { id: 'trash', name: 'trash' },
        { id: 'spam', name: 'spam' }
      ],
      
      // 邮件相关
      emails: [],
      displayedEmails: [],
      selectedEmailId: null,
      selectedEmail: null,
      selectedEmails: [],
      loading: false,
      unreadCount: 5,
      draftCount: 2,
      spamCount: 3,
      totalEmails: 0,
      currentPage: 1,
      pageSize: 20,
      viewMode: 'list',
      
      // 搜索和筛选
      searchQuery: '',
      showFilterOptions: false,
      filterOptions: {
        from: '',
        to: '',
        subject: '',
        hasAttachment: false,
        dateRange: null,
        status: 'all'
      },
      
      // 对话框
      showComposeDialog: false,
      showCreateFolderDialog: false,
      showMoveDialog: false,
      newFolderName: '',
      selectedMoveFolder: '',
      
      // 新建邮件表单
      composeForm: {
        to: '',
        cc: '',
        bcc: '',
        subject: '',
        content: '',
        attachments: []
      },
      showCc: false,
      showBcc: false
    }
  },
  
  computed: {
    userInitials() {
      return this.currentUser.name ? this.currentUser.name.charAt(0).toUpperCase() : 'U';
    }
  },
  
  created() {
    this.fetchEmails();
    this.fetchCustomFolders();
  },
  
  methods: {
    // 选择文件夹
    selectFolder(folderId) {
      this.selectedFolder = folderId;
      this.selectedEmailId = null;
      this.selectedEmail = null;
      this.selectedEmails = [];
      this.fetchEmails();
    },
    
    // 获取邮件
    fetchEmails() {
      this.loading = true;
      // 模拟API调用
      setTimeout(() => {
        // 根据文件夹获取模拟数据
        this.emails = this.getMockEmails(this.selectedFolder);
        this.totalEmails = this.emails.length;
        this.updateDisplayedEmails();
        this.loading = false;
      }, 500);
    },
    
    // 刷新邮件
    refreshEmails() {
      this.fetchEmails();
    },
    
    // 选择邮件
    selectEmail(email) {
      this.selectedEmailId = email.id;
      this.selectedEmail = email;
      
      // 如果是未读邮件，标记为已读
      if (!email.isRead) {
        email.isRead = true;
        if (this.unreadCount > 0) {
          this.unreadCount--;
        }
      }
      
      // 更新选中的邮件ID列表
      this.updateSelectedEmails();
    },
    
    // 取消选择邮件
    deselectEmail() {
      this.selectedEmailId = null;
      this.selectedEmail = null;
      this.selectedEmails = [];
      // 清除所有选中状态
      this.emails.forEach(email => {
        email.selected = false;
      });
    },
    
    // 更新选中的邮件
    updateSelectedEmails() {
      this.selectedEmails = this.emails.filter(email => email.selected).map(email => email.id);
    },
    
    // 更新显示的邮件（分页）
    updateDisplayedEmails() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      this.displayedEmails = this.emails.slice(start, end);
    },
    
    // 切换星星标记
    toggleStar(email) {
      email.starred = !email.starred;
    },
    
    // 标记为已读
    markAsRead() {
      this.emails.forEach(email => {
        if (this.selectedEmails.includes(email.id)) {
          email.isRead = true;
        }
      });
      this.selectedEmails = [];
    },
    
    // 标记为未读
    markAsUnread() {
      this.emails.forEach(email => {
        if (this.selectedEmails.includes(email.id)) {
          email.isRead = false;
          this.unreadCount++;
        }
      });
      this.selectedEmails = [];
    },
    
    // 标记为垃圾邮件
    markAsSpam() {
      // 将选中的邮件移到垃圾邮件文件夹
      this.emails = this.emails.filter(email => !this.selectedEmails.includes(email.id));
      this.selectedEmails = [];
      this.spamCount += this.selectedEmails.length;
    },
    
    // 删除选中的邮件
    deleteSelectedEmails() {
      this.emails = this.emails.filter(email => !this.selectedEmails.includes(email.id));
      this.selectedEmails = [];
      this.totalEmails = this.emails.length;
      this.updateDisplayedEmails();
    },
    
    // 删除当前邮件
    deleteCurrentEmail() {
      this.emails = this.emails.filter(email => email.id !== this.selectedEmailId);
      this.totalEmails = this.emails.length;
      this.selectedEmailId = null;
      this.selectedEmail = null;
      this.updateDisplayedEmails();
    },
    
    // 新建邮件
    composeEmail() {
      this.resetComposeForm();
      this.showComposeDialog = true;
    },
    
    // 回复邮件
    replyEmail() {
      if (!this.selectedEmail) return;
      
      this.resetComposeForm();
      this.composeForm.to = this.selectedEmail.from;
      this.composeForm.subject = this.selectedEmail.subject.startsWith('Re:') 
        ? this.selectedEmail.subject 
        : `Re: ${this.selectedEmail.subject}`;
      this.composeForm.content = `\n\n---${this.selectedEmail.from} wrote:---\n${this.stripHtml(this.selectedEmail.content)}`;
      
      this.showComposeDialog = true;
    },
    
    // 回复全部
    replyAllEmail() {
      if (!this.selectedEmail) return;
      
      this.resetComposeForm();
      this.composeForm.to = this.selectedEmail.from;
      this.composeForm.cc = this.selectedEmail.to || '';
      this.composeForm.subject = this.selectedEmail.subject.startsWith('Re:') 
        ? this.selectedEmail.subject 
        : `Re: ${this.selectedEmail.subject}`;
      this.composeForm.content = `\n\n---${this.selectedEmail.from} wrote:---\n${this.stripHtml(this.selectedEmail.content)}`;
      
      this.showComposeDialog = true;
    },
    
    // 转发邮件
    forwardEmail() {
      if (!this.selectedEmail) return;
      
      this.resetComposeForm();
      this.composeForm.subject = this.selectedEmail.subject.startsWith('Fw:') 
        ? this.selectedEmail.subject 
        : `Fw: ${this.selectedEmail.subject}`;
      this.composeForm.content = `\n\n---Forwarded message from ${this.selectedEmail.from}:---\nSubject: ${this.selectedEmail.subject}\nDate: ${this.formatDetailDate(this.selectedEmail.receivedAt)}\n\n${this.stripHtml(this.selectedEmail.content)}`;
      
      // 复制附件
      if (this.selectedEmail.attachments) {
        this.composeForm.attachments = [...this.selectedEmail.attachments];
      }
      
      this.showComposeDialog = true;
    },
    
    // 发送邮件
    sendEmail() {
      // 验证表单
      if (!this.composeForm.to || !this.composeForm.subject || !this.composeForm.content.trim()) {
        this.$message.warning(this.$t('email.pleaseFillRequiredFields'));
        return;
      }
      
      // 模拟发送
      this.loading = true;
      setTimeout(() => {
        this.showComposeDialog = false;
        this.$message.success(this.$t('email.emailSentSuccessfully'));
        this.resetComposeForm();
        this.loading = false;
      }, 1000);
    },
    
    // 保存草稿
    saveDraft() {
      // 模拟保存草稿
      this.$message.success(this.$t('email.draftSavedSuccessfully'));
      this.draftCount++;
      this.showComposeDialog = false;
    },
    
    // 重置邮件表单
    resetComposeForm() {
      this.composeForm = {
        to: '',
        cc: '',
        bcc: '',
        subject: '',
        content: '',
        attachments: []
      };
      this.showCc = false;
      this.showBcc = false;
    },
    
    // 切换显示抄送
    toggleCc() {
      this.showCc = !this.showCc;
    },
    
    // 切换显示密送
    toggleBcc() {
      this.showBcc = !this.showBcc;
    },
    
    // 聚焦主题输入框
    focusSubject() {
      this.$refs.subjectInput.focus();
    },
    
    // 更新邮件内容
    updateContent(event) {
      this.composeForm.content = event.target.innerHTML;
    },
    
    // 格式化文本
    formatText(type) {
      // 模拟文本格式化功能
      this.$message.info(this.$t('email.formatFeatureNote'));
    },
    
    // 触发文件选择
    triggerFileInput() {
      this.$refs.fileInput.click();
    },
    
    // 处理文件选择
    handleFileSelect(event) {
      const files = event.target.files;
      if (files.length > 0) {
        for (let i = 0; i < files.length; i++) {
          this.composeForm.attachments.push({
            id: Date.now() + i,
            name: files[i].name,
            size: files[i].size,
            type: files[i].type,
            file: files[i]
          });
        }
      }
      
      // 清空input，允许再次选择相同文件
      event.target.value = '';
    },
    
    // 删除附件
    removeAttachment(index) {
      this.composeForm.attachments.splice(index, 1);
    },
    
    // 下载附件
    downloadAttachment(attachment) {
      // 模拟下载附件
      this.$message.success(this.$t('email.downloadingAttachment'));
    },
    
    // 搜索邮件
    searchEmails() {
      // 模拟搜索功能
      this.loading = true;
      setTimeout(() => {
        if (!this.searchQuery) {
          this.fetchEmails();
        } else {
          // 简单的搜索过滤
          this.emails = this.getMockEmails(this.selectedFolder).filter(email => 
            email.subject.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            email.from.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
            email.preview.toLowerCase().includes(this.searchQuery.toLowerCase())
          );
          this.totalEmails = this.emails.length;
          this.updateDisplayedEmails();
        }
        this.loading = false;
      }, 500);
    },
    
    // 应用筛选条件
    applyFilters() {
      this.loading = true;
      setTimeout(() => {
        // 模拟筛选功能
        let filteredEmails = this.getMockEmails(this.selectedFolder);
        
        if (this.filterOptions.from) {
          filteredEmails = filteredEmails.filter(email => 
            email.from.toLowerCase().includes(this.filterOptions.from.toLowerCase())
          );
        }
        
        if (this.filterOptions.to) {
          filteredEmails = filteredEmails.filter(email => 
            email.to.toLowerCase().includes(this.filterOptions.to.toLowerCase())
          );
        }
        
        if (this.filterOptions.subject) {
          filteredEmails = filteredEmails.filter(email => 
            email.subject.toLowerCase().includes(this.filterOptions.subject.toLowerCase())
          );
        }
        
        if (this.filterOptions.hasAttachment) {
          filteredEmails = filteredEmails.filter(email => 
            email.attachments && email.attachments.length > 0
          );
        }
        
        if (this.filterOptions.status !== 'all') {
          filteredEmails = filteredEmails.filter(email => 
            email.isRead === (this.filterOptions.status === 'read')
          );
        }
        
        this.emails = filteredEmails;
        this.totalEmails = this.emails.length;
        this.updateDisplayedEmails();
        this.showFilterOptions = false;
        this.loading = false;
      }, 500);
    },
    
    // 重置筛选条件
    resetFilters() {
      this.filterOptions = {
        from: '',
        to: '',
        subject: '',
        hasAttachment: false,
        dateRange: null,
        status: 'all'
      };
    },
    
    // 移动邮件
    moveEmails() {
      if (!this.selectedMoveFolder) return;
      
      // 模拟移动功能
      this.emails = this.emails.filter(email => !this.selectedEmails.includes(email.id));
      this.totalEmails = this.emails.length;
      this.selectedEmails = [];
      this.showMoveDialog = false;
      this.$message.success(this.$t('email.emailsMovedSuccessfully'));
      
      if (this.selectedMoveFolder === 'spam') {
        this.spamCount += this.selectedEmails.length;
      }
      
      this.updateDisplayedEmails();
    },
    
    // 移动选中的邮件
    moveSelectedEmails() {
      if (!this.selectedEmails.length) return;
      
      this.selectedMoveFolder = '';
      this.showMoveDialog = true;
    },
    
    // 获取文件夹图标
    getFolderIcon(folderId) {
      switch(folderId) {
        case 'inbox': return 'el-icon-message';
        case 'sent': return 'el-icon-document-copy';
        case 'drafts': return 'el-icon-edit-outline';
        case 'trash': return 'el-icon-delete';
        case 'spam': return 'el-icon-warning-outline';
        default: return 'el-icon-collection-tag';
      }
    },
    
    // 获取文件夹名称
    getFolderName(folderId, name) {
      switch(folderId) {
        case 'inbox': return this.$t('email.inbox');
        case 'sent': return this.$t('email.sent');
        case 'drafts': return this.$t('email.drafts');
        case 'trash': return this.$t('email.trash');
        case 'spam': return this.$t('email.spam');
        default: return name;
      }
    },
    
    // 获取自定义文件夹
    fetchCustomFolders() {
      // 模拟API调用获取自定义文件夹
      setTimeout(() => {
        this.customFolders = [
          { id: 'folder1', name: '重要邮件', count: 5 },
          { id: 'folder2', name: '项目文档', count: 8 },
          { id: 'folder3', name: '个人事务', count: 3 }
        ];
        // 更新所有文件夹列表
        this.allFolders = [
          ...this.allFolders,
          ...this.customFolders
        ];
      }, 300);
    },
    
    // 创建文件夹
    createFolder() {
      if (!this.newFolderName.trim()) return;
      
      const newFolder = {
        id: `folder${Date.now()}`,
        name: this.newFolderName.trim(),
        count: 0
      };
      
      this.customFolders.push(newFolder);
      this.allFolders.push(newFolder);
      this.showCreateFolderDialog = false;
      this.newFolderName = '';
      this.$message.success(this.$t('email.folderCreatedSuccessfully'));
    },
    
    // 显示文件夹选项
    showFolderOptions(folder) {
      // 可以在这里添加文件夹编辑、删除等操作
      this.$message.info(this.$t('email.folderOptionsFeature'));
    },
    
    // 切换视图模式
    toggleViewMode() {
      this.viewMode = this.viewMode === 'list' ? 'compact' : 'list';
    },
    
    // 处理分页变化
    handlePageChange(page) {
      this.currentPage = page;
      this.updateDisplayedEmails();
    },
    
    // 处理用户命令
    handleUserCommand(command) {
      switch(command) {
        case 'profile':
          this.$message.info(this.$t('email.accountSettingsNav'));
          break;
        case 'signature':
          this.$message.info(this.$t('email.signatureSettingsNav'));
          break;
        case 'filter':
          this.showFilterOptions = true;
          break;
        case 'logout':
          this.$router.push('/login');
          break;
      }
    },
    
    // 格式化时间
    formatTime(dateString) {
      const date = new Date(dateString);
      const now = new Date();
      const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
      
      if (diffInDays === 0) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (diffInDays === 1) {
        return this.$t('email.yesterday');
      } else if (diffInDays < 7) {
        return date.toLocaleDateString([], { weekday: 'short' });
      } else {
        return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
      }
    },
    
    // 格式化详细日期
    formatDetailDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleString();
    },
    
    // 格式化文件大小
    formatFileSize(bytes) {
      if (bytes < 1024) return bytes + ' B';
      else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
      else return (bytes / 1048576).toFixed(1) + ' MB';
    },
    
    // 去除HTML标签
    stripHtml(html) {
      const temp = document.createElement('div');
      temp.innerHTML = html;
      return temp.textContent || temp.innerText || '';
    },
    
    // 获取模拟邮件数据
    getMockEmails(folder) {
      // 根据不同文件夹返回不同的模拟数据
      if (folder === 'inbox') {
        return [
          {
            id: 1,
            from: 'support@example.com',
            to: 'zhangsan@example.com',
            subject: '欢迎使用 EmailOfMe 域名邮箱服务',
            content: '<p>尊敬的用户：</p><p>感谢您使用我们的域名邮箱服务。您的邮箱账户已经成功创建，可以开始使用了。</p><p>如有任何问题，请随时联系我们的客服团队。</p><p>祝好，<br>EmailOfMe 团队</p>',
            preview: '尊敬的用户：感谢您使用我们的域名邮箱服务。您的邮箱账户已经成功创建，可以开始使用了...',
            receivedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
            isRead: false,
            starred: false,
            tags: ['通知'],
            attachments: []
          },
          {
            id: 2,
            from: 'project@example.org',
            to: 'zhangsan@example.com',
            subject: '项目进度会议邀请',
            content: '<p>张三你好：</p><p>我们计划于下周一上午10点举行项目进度会议，请准时参加。</p><p>会议议程已附加，请查阅。</p><p>谢谢！</p>',
            preview: '张三你好：我们计划于下周一上午10点举行项目进度会议，请准时参加...',
            receivedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            isRead: false,
            starred: true,
            tags: ['会议', '工作'],
            attachments: [
              { id: 1, name: '会议议程.docx', size: 2048000, type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
            ]
          },
          {
            id: 3,
            from: 'newsletter@tech.com',
            to: 'zhangsan@example.com',
            subject: '科技周刊：本周值得关注的技术动态',
            content: '<p>亲爱的订阅者：</p><p>本周科技领域有哪些值得关注的动态？</p><ul><li>新的AI模型发布</li><li>云服务价格调整</li><li>安全漏洞预警</li></ul><p>详细内容请查看附件。</p>',
            preview: '亲爱的订阅者：本周科技领域有哪些值得关注的动态？新的AI模型发布，云服务价格调整...',
            receivedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
            isRead: true,
            starred: false,
            tags: ['订阅'],
            attachments: []
          },
          {
            id: 4,
            from: 'billing@service.com',
            to: 'zhangsan@example.com',
            subject: '您的服务账单已生成',
            content: '<p>尊敬的客户：</p><p>您的月度服务账单已生成，请及时查看并支付。</p><p>账单详情请见附件。</p><p>感谢您的支持！</p>',
            preview: '尊敬的客户：您的月度服务账单已生成，请及时查看并支付...',
            receivedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            isRead: false,
            starred: false,
            tags: ['账单'],
            attachments: [
              { id: 2, name: '账单.pdf', size: 1536000, type: 'application/pdf' }
            ]
          },
          {
            id: 5,
            from: 'friend@example.net',
            to: 'zhangsan@example.com',
            subject: '周末聚会安排',
            content: '<p>嗨，张三！</p><p>这周末有空吗？我们计划周六下午在老地方聚会，想邀请你一起来。</p><p>期待你的回复！</p>',
            preview: '嗨，张三！这周末有空吗？我们计划周六下午在老地方聚会，想邀请你一起来...',
            receivedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            isRead: true,
            starred: true,
            tags: ['个人'],
            attachments: []
          }
        ];
      } else if (folder === 'sent') {
        return [
          {
            id: 101,
            from: 'zhangsan@example.com',
            to: 'client@example.com',
            subject: '项目提案文档',
            content: '<p>尊敬的客户：</p><p>根据我们之前的讨论，我已准备好项目提案文档，请查收附件。如有任何问题，请随时联系我。</p><p>期待您的反馈！</p>',
            preview: '尊敬的客户：根据我们之前的讨论，我已准备好项目提案文档，请查收附件...',
            receivedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
            isRead: true,
            starred: false,
            tags: ['工作'],
            attachments: [
              { id: 101, name: '项目提案.pdf', size: 3072000, type: 'application/pdf' }
            ]
          },
          {
            id: 102,
            from: 'zhangsan@example.com',
            to: 'team@example.com',
            subject: '团队周会纪要',
            content: '<p>各位团队成员：</p><p>附件是本周例会的会议纪要，请大家查阅并按计划执行各自的任务。</p><p>如有问题，请在群里讨论。</p>',
            preview: '各位团队成员：附件是本周例会的会议纪要，请大家查阅并按计划执行各自的任务...',
            receivedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            isRead: true,
            starred: false,
            tags: ['工作'],
            attachments: [
              { id: 102, name: '会议纪要.docx', size: 1843200, type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
            ]
          }
        ];
      } else if (folder === 'drafts') {
        return [
          {
            id: 201,
            from: 'zhangsan@example.com',
            to: '',
            subject: '新产品发布计划',
            content: '<p>各位同事：</p><p>关于新产品的发布计划，我有以下几点建议...</p>',
            preview: '各位同事：关于新产品的发布计划，我有以下几点建议...',
            receivedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            isRead: false,
            starred: true,
            tags: ['工作'],
            attachments: []
          },
          {
            id: 202,
            from: 'zhangsan@example.com',
            to: 'partner@example.com',
            subject: '合作提案',
            content: '<p>尊敬的合作伙伴：</p><p>希望这封邮件找到您一切安好。我们团队正在考虑...</p>',
            preview: '尊敬的合作伙伴：希望这封邮件找到您一切安好。我们团队正在考虑...',
            receivedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            isRead: false,
            starred: false,
            tags: ['合作'],
            attachments: []
          }
        ];
      } else if (folder === 'trash') {
        return [
          {
            id: 301,
            from: 'promo@example.com',
            to: 'zhangsan@example.com',
            subject: '限时优惠活动',
            content: '<p>尊敬的用户：</p><p>我们正在进行限时优惠活动，全场商品8折起！</p><p>点击链接立即查看：https://example.com/promo</p>',
            preview: '尊敬的用户：我们正在进行限时优惠活动，全场商品8折起！',
            receivedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            isRead: true,
            starred: false,
            tags: ['促销'],
            attachments: []
          }
        ];
      } else if (folder === 'spam') {
        return [
          {
            id: 401,
            from: 'winner@lotto.com',
            to: 'zhangsan@example.com',
            subject: '恭喜您中了大奖！',
            content: '<p>恭喜您！</p><p>您已被选中为我们彩票抽奖的幸运 winner，奖金高达100万美元！</p><p>请提供您的个人信息和银行账户，以便我们转账。</p>',
            preview: '恭喜您！您已被选中为我们彩票抽奖的幸运 winner，奖金高达100万美元！',
            receivedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            isRead: false,
            starred: false,
            tags: ['垃圾邮件'],
            attachments: []
          },
          {
            id: 402,
            from: 'security@bank.com',
            to: 'zhangsan@example.com',
            subject: '账户安全警告',
            content: '<p>安全警报！</p><p>我们检测到您的账户有异常登录活动，请立即点击链接验证您的身份。</p><p>https://fake-bank-security.com/verify</p>',
            preview: '安全警报！我们检测到您的账户有异常登录活动，请立即点击链接验证您的身份。',
            receivedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
            isRead: true,
            starred: false,
            tags: ['垃圾邮件'],
            attachments: []
          }
        ];
      } else {
        // 自定义文件夹的邮件
        return [
          {
            id: 501,
            from: 'boss@example.com',
            to: 'zhangsan@example.com',
            subject: '重要：季度目标调整',
            content: '<p>张三：</p><p>关于下季度的目标，我们需要做一些调整，请查看附件的详细说明。</p><p>请在明天下午前给我反馈。</p>',
            preview: '张三：关于下季度的目标，我们需要做一些调整，请查看附件的详细说明。',
            receivedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            isRead: false,
            starred: true,
            tags: ['重要'],
            attachments: [
              { id: 501, name: '季度目标调整.docx', size: 2560000, type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
            ]
          }
        ];
      }
    }
  }
}
</script>

<style scoped>
.email-container {
  display: flex;
  height: 100vh;
  background-color: #f5f7fa;
}

/* 侧边栏样式 */
.email-sidebar {
  width: 280px;
  background-color: #ffffff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.user-info {
  padding: 1rem;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #409eff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.user-details {
  flex: 1;
}

.user-name {
  font-weight: 500;
  color: #303133;
  margin-bottom: 0.25rem;
}

.user-email {
  font-size: 0.875rem;
  color: #909399;
}

.folders-section,
.custom-folders-section {
  padding: 1rem;
}

.section-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #909399;
  margin-bottom: 0.75rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.folder-list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.folder-item {
  padding: 0.5rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #606266;
}

.folder-item:hover {
  background-color: #f5f7fa;
}

.folder-item.active {
  background-color: #ecf5ff;
  color: #409eff;
}

.folder-name {
  flex: 1;
  font-size: 0.875rem;
}

.folder-count {
  background-color: #f56c6c;
  color: white;
  border-radius: 10px;
  padding: 0 0.5rem;
  font-size: 0.75rem;
  min-width: 20px;
  text-align: center;
}

.no-folders {
  padding: 1rem;
  text-align: center;
  color: #909399;
  font-size: 0.875rem;
}

/* 主内容区样式 */
.email-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.email-toolbar {
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7ed;
  padding: 0.75rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tool