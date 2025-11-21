\u003ctemplate\u003e
  \u003cdiv class="email-settings-container"\u003e
    \u003cdiv class="settings-header"\u003e
      \u003ch2\u003e{{ $t('email.settingsTitle') }}\u003c/h2\u003e
    \u003c/div\u003e
    
    \u003cdiv class="settings-content"\u003e
      \u003cdiv class="settings-sidebar"\u003e
        \u003cdiv 
          class="settings-menu-item"
          :class="{ active: activeTab === 'general' }"
          @click="activeTab = 'general'"
        \u003e
          \u003ci class="el-icon-setting"\u003e\u003c/i\u003e
          \u003cspan\u003e{{ $t('email.generalSettings') }}\u003c/span\u003e
        \u003c/div\u003e
        \u003cdiv 
          class="settings-menu-item"
          :class="{ active: activeTab === 'signature' }"
          @click="activeTab = 'signature'"
        \u003e
          \u003ci class="el-icon-edit-outline"\u003e\u003c/i\u003e
          \u003cspan\u003e{{ $t('email.signatureSettings') }}\u003c/span\u003e
        \u003c/div\u003e
        \u003cdiv 
          class="settings-menu-item"
          :class="{ active: activeTab === 'autoreply' }"
          @click="activeTab = 'autoreply'"
        \u003e
          \u003ci class="el-icon-chat-line-round"\u003e\u003c/i\u003e
          \u003cspan\u003e{{ $t('email.autoReplySettings') }}\u003c/span\u003e
        \u003c/div\u003e
        \u003cdiv 
          class="settings-menu-item"
          :class="{ active: activeTab === 'filters' }"
          @click="activeTab = 'filters'"
        \u003e
          \u003ci class="el-icon-collection-tag"\u003e\u003c/i\u003e
          \u003cspan\u003e{{ $t('email.filterRules') }}\u003c/span\u003e
        \u003c/div\u003e
        \u003cdiv 
          class="settings-menu-item"
          :class="{ active: activeTab === 'security' }"
          @click="activeTab = 'security'"
        \u003e
          \u003ci class="el-icon-lock"\u003e\u003c/i\u003e
          \u003cspan\u003e{{ $t('email.securitySettings') }}\u003c/span\u003e
        \u003c/div\u003e
        \u003cdiv 
          class="settings-menu-item"
          :class="{ active: activeTab === 'client' }"
          @click="activeTab = 'client'"
        \u003e
          \u003ci class="el-icon-link"\u003e\u003c/i\u003e
          \u003cspan\u003e{{ $t('email.clientSettings') }}\u003c/span\u003e
        \u003c/div\u003e
      \u003c/div\u003e
      \u003cdiv class="settings-main"\u003e
        \u003c!-- 通用设置 --\u003e
        \u003cdiv v-if="activeTab === 'general'" class="settings-section"\u003e
          \u003ch3\u003e{{ $t('email.generalSettings') }}\u003c/h3\u003e
          \u003cel-form label-position="top"
            :model="generalSettings"
            label-width="120px"
          \u003e
            \u003cel-form-item label="{{ $t('email.displayName') }}"
              :rules="[{ required: true, message: $t('email.displayNameRequired'), trigger: 'blur' }]"
            \u003e
              \u003cel-input v-model="generalSettings.displayName"\u003e\u003c/el-input\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.language') }}"\u003e
              \u003cel-select v-model="generalSettings.language" placeholder="{{ $t('email.selectLanguage') }}"\u003e
                \u003cel-option label="中文 (简体)" value="zh-CN"\u003e\u003c/el-option\u003e
                \u003cel-option label="English (US)" value="en-US"\u003e\u003c/el-option\u003e
              \u003c/el-select\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.timezone') }}"\u003e
              \u003cel-select v-model="generalSettings.timezone" placeholder="{{ $t('email.selectTimezone') }}"\u003e
                \u003cel-option label="Asia/Shanghai (UTC+8)" value="Asia/Shanghai"\u003e\u003c/el-option\u003e
                \u003cel-option label="UTC" value="UTC"\u003e\u003c/el-option\u003e
                \u003cel-option label="America/New_York (UTC-5)" value="America/New_York"\u003e\u003c/el-option\u003e
                \u003cel-option label="Europe/London (UTC+0)" value="Europe/London"\u003e\u003c/el-option\u003e
              \u003c/el-select\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.dateFormat') }}"\u003e
              \u003cel-select v-model="generalSettings.dateFormat" placeholder="{{ $t('email.selectDateFormat') }}"\u003e
                \u003cel-option label="YYYY-MM-DD" value="yyyy-MM-dd"\u003e\u003c/el-option\u003e
                \u003cel-option label="DD/MM/YYYY" value="dd/MM/yyyy"\u003e\u003c/el-option\u003e
                \u003cel-option label="MM/DD/YYYY" value="MM/dd/yyyy"\u003e\u003c/el-option\u003e
              \u003c/el-select\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.timeFormat') }}"\u003e
              \u003cel-select v-model="generalSettings.timeFormat" placeholder="{{ $t('email.selectTimeFormat') }}"\u003e
                \u003cel-option label="24小时制 (HH:mm)" value="24h"\u003e\u003c/el-option\u003e
                \u003cel-option label="12小时制 (h:mm AM/PM)" value="12h"\u003e\u003c/el-option\u003e
              \u003c/el-select\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.theme') }}"\u003e
              \u003cel-select v-model="generalSettings.theme" placeholder="{{ $t('email.selectTheme') }}"\u003e
                \u003cel-option label="{{ $t('email.lightTheme') }}" value="light"\u003e\u003c/el-option\u003e
                \u003cel-option label="{{ $t('email.darkTheme') }}" value="dark"\u003e\u003c/el-option\u003e
                \u003cel-option label="{{ $t('email.autoTheme') }}" value="auto"\u003e\u003c/el-option\u003e
              \u003c/el-select\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.showPreview') }}"\u003e
              \u003cel-switch v-model="generalSettings.showPreview"\u003e\u003c/el-switch\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.showPreviewTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.autoSave') }}"\u003e
              \u003cel-switch v-model="generalSettings.autoSave"\u003e\u003c/el-switch\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.autoSaveTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.notifications') }}"\u003e
              \u003cel-switch v-model="generalSettings.enableNotifications"\u003e\u003c/el-switch\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.notificationsTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
          \u003c/el-form\u003e
          \u003cdiv class="settings-actions"\u003e
            \u003cel-button @click="resetGeneralSettings"\u003e{{ $t('email.reset') }}\u003c/el-button\u003e
            \u003cel-button type="primary" @click="saveGeneralSettings"\u003e{{ $t('email.save') }}\u003c/el-button\u003e
          \u003c/div\u003e
        \u003c/div\u003e

        \u003c!-- 签名设置 --\u003e
        \u003cdiv v-if="activeTab === 'signature'" class="settings-section"\u003e
          \u003ch3\u003e{{ $t('email.signatureSettings') }}\u003c/h3\u003e
          \u003cel-form label-position="top"
            :model="signatureSettings"
            label-width="120px"
          \u003e
            \u003cel-form-item label="{{ $t('email.enableSignature') }}"\u003e
              \u003cel-switch v-model="signatureSettings.enabled"\u003e\u003c/el-switch\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.useDifferentSignatures') }}"\u003e
              \u003cel-switch v-model="signatureSettings.useDifferentSignatures"\u003e\u003c/el-switch\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.newEmailSignature') }}"
              v-if="signatureSettings.enabled"
            \u003e
              \u003cdiv class="editor-toolbar"\u003e
                \u003cdiv class="format-actions"\u003e
                  \u003cel-button size="mini" icon="el-icon-bold" @click="formatSignature('bold')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-italic" @click="formatSignature('italic')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-underline" @click="formatSignature('underline')"\u003e\u003c/el-button\u003e
                  \u003cel-divider direction="vertical"\u003e\u003c/el-divider\u003e
                  \u003cel-button size="mini" icon="el-icon-d-dot" @click="formatSignature('bulletList')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-s-order" @click="formatSignature('numberedList')"\u003e\u003c/el-button\u003e
                  \u003cel-divider direction="vertical"\u003e\u003c/el-divider\u003e
                  \u003cel-button size="mini" icon="el-icon-document-copy" @click="formatSignature('insertLink')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-picture-outline" @click="formatSignature('insertImage')"\u003e\u003c/el-button\u003e
                \u003c/div\u003e
              \u003c/div\u003e
              \u003cdiv 
                class="signature-editor" 
                contenteditable="true" 
                v-model="signatureSettings.newEmailSignature"
                @input="updateNewSignature"
                :disabled="!signatureSettings.enabled"
              \u003e\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.replyForwardSignature') }}"
              v-if="signatureSettings.enabled && signatureSettings.useDifferentSignatures"
            \u003e
              \u003cdiv class="editor-toolbar"\u003e
                \u003cdiv class="format-actions"\u003e
                  \u003cel-button size="mini" icon="el-icon-bold" @click="formatReplySignature('bold')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-italic" @click="formatReplySignature('italic')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-underline" @click="formatReplySignature('underline')"\u003e\u003c/el-button\u003e
                  \u003cel-divider direction="vertical"\u003e\u003c/el-divider\u003e
                  \u003cel-button size="mini" icon="el-icon-d-dot" @click="formatReplySignature('bulletList')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-s-order" @click="formatReplySignature('numberedList')"\u003e\u003c/el-button\u003e
                  \u003cel-divider direction="vertical"\u003e\u003c/el-divider\u003e
                  \u003cel-button size="mini" icon="el-icon-document-copy" @click="formatReplySignature('insertLink')"\u003e\u003c/el-button\u003e
                  \u003cel-button size="mini" icon="el-icon-picture-outline" @click="formatReplySignature('insertImage')"\u003e\u003c/el-button\u003e
                \u003c/div\u003e
              \u003c/div\u003e
              \u003cdiv 
                class="signature-editor" 
                contenteditable="true" 
                v-model="signatureSettings.replyForwardSignature"
                @input="updateReplySignature"
                :disabled="!signatureSettings.enabled"
              \u003e\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item v-if="signatureSettings.enabled"\u003e
              \u003cdiv class="signature-preview"\u003e
                \u003ch4\u003e{{ $t('email.signaturePreview') }}\u003c/h4\u003e
                \u003cdiv class="preview-container"\u003e
                  \u003cp\u003e{{ $t('email.previewText') }}\u003c/p\u003e
                  \u003chr\u003e
                  \u003cdiv class="signature-content" v-html="signatureSettings.newEmailSignature"\u003e\u003c/div\u003e
                \u003c/div\u003e
              \u003c/div\u003e
            \u003c/el-form-item\u003e
          \u003c/el-form\u003e
          \u003cdiv class="settings-actions"\u003e
            \u003cel-button @click="resetSignatureSettings"\u003e{{ $t('email.reset') }}\u003c/el-button\u003e
            \u003cel-button type="primary" @click="saveSignatureSettings"\u003e{{ $t('email.save') }}\u003c/el-button\u003e
          \u003c/div\u003e
        \u003c/div\u003e

        \u003c!-- 自动回复设置 --\u003e
        \u003cdiv v-if="activeTab === 'autoreply'" class="settings-section"\u003e
          \u003ch3\u003e{{ $t('email.autoReplySettings') }}\u003c/h3\u003e
          \u003cel-form label-position="top"
            :model="autoreplySettings"
            label-width="120px"
          \u003e
            \u003cel-form-item label="{{ $t('email.enableAutoReply') }}"\u003e
              \u003cel-switch v-model="autoreplySettings.enabled"\u003e\u003c/el-switch\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item 
              label="{{ $t('email.autoreplyType') }}"
              v-if="autoreplySettings.enabled"
            \u003e
              \u003cel-radio-group v-model="autoreplySettings.type"\u003e
                \u003cel-radio :label="'vacation'"\u003e{{ $t('email.vacation') }}\u003c/el-radio\u003e
                \u003cel-radio :label="'permanent'"\u003e{{ $t('email.permanent') }}\u003c/el-radio\u003e
              \u003c/el-radio-group\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item 
              label="{{ $t('email.dateRange') }}"
              v-if="autoreplySettings.enabled && autoreplySettings.type === 'vacation'"
            \u003e
              \u003cel-date-picker
                v-model="autoreplySettings.dateRange"
                type="daterange"
                range-separator="to"
                start-placeholder="{{ $t('email.startDate') }}"
                end-placeholder="{{ $t('email.endDate') }}"
                :disabled="!autoreplySettings.enabled"
              \u003e\u003c/el-date-picker\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item 
              label="{{ $t('email.subject') }}"
              v-if="autoreplySettings.enabled"
              :rules="[{ required: true, message: $t('email.subjectRequired'), trigger: 'blur' }]"
            \u003e
              \u003cel-input 
                v-model="autoreplySettings.subject" 
                :disabled="!autoreplySettings.enabled"
              \u003e\u003c/el-input\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item 
              label="{{ $t('email.autoreplyMessage') }}"
              v-if="autoreplySettings.enabled"
              :rules="[{ required: true, message: $t('email.messageRequired'), trigger: 'blur' }]"
            \u003e
              \u003cel-input 
                v-model="autoreplySettings.message" 
                type="textarea" 
                :rows="6" 
                :disabled="!autoreplySettings.enabled"
              \u003e\u003c/el-input\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item 
              label="{{ $t('email.onlySendToContacts') }}"
              v-if="autoreplySettings.enabled"
            \u003e
              \u003cel-switch 
                v-model="autoreplySettings.onlyContacts" 
                :disabled="!autoreplySettings.enabled"
              \u003e\u003c/el-switch\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.onlyContactsTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item 
              label="{{ $t('email.sendOncePerSender') }}"
              v-if="autoreplySettings.enabled"
            \u003e
              \u003cel-switch 
                v-model="autoreplySettings.oncePerSender" 
                :disabled="!autoreplySettings.enabled"
              \u003e\u003c/el-switch\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.oncePerSenderTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
          \u003c/el-form\u003e
          \u003cdiv class="settings-actions"\u003e
            \u003cel-button @click="resetAutoreplySettings"\u003e{{ $t('email.reset') }}\u003c/el-button\u003e
            \u003cel-button type="primary" @click="saveAutoreplySettings"\u003e{{ $t('email.save') }}\u003c/el-button\u003e
          \u003c/div\u003e
        \u003c/div\u003e

        \u003c!-- 过滤规则设置 --\u003e
        \u003cdiv v-if="activeTab === 'filters'" class="settings-section"\u003e
          \u003ch3\u003e{{ $t('email.filterRules') }}\u003c/h3\u003e
          \u003cdiv class="filters-section"\u003e
            \u003cdiv class="filters-header"\u003e
              \u003cspan\u003e{{ $t('email.filterRulesDescription') }}\u003c/span\u003e
              \u003cel-button type="primary" @click="showAddFilterDialog = true"\u003e
                \u003ci class="el-icon-plus"\u003e\u003c/i\u003e {{ $t('email.addFilter') }}
              \u003c/el-button\u003e
            \u003c/div\u003e
            \u003cdiv class="filters-list"\u003e
              \u003cdiv 
                v-for="(filter, index) in filterRules" 
                :key="filter.id"
                class="filter-item"
              \u003e
                \u003cdiv class="filter-header"\u003e
                  \u003cdiv class="filter-name"\u003e{{ filter.name }}\u003c/div\u003e
                  \u003cdiv class="filter-actions"\u003e
                    \u003cel-switch 
                      v-model="filter.enabled" 
                      @change="updateFilterStatus(filter.id, filter.enabled)"
                    \u003e\u003c/el-switch\u003e
                    \u003cel-button 
                      type="text" 
                      @click="editFilter(filter)"
                    \u003e{{ $t('email.edit') }}\u003c/el-button\u003e
                    \u003cel-button 
                      type="text" 
                      danger 
                      @click="deleteFilter(filter.id)"
                    \u003e{{ $t('email.delete') }}\u003c/el-button\u003e
                  \u003c/div\u003e
                \u003c/div\u003e
                \u003cdiv class="filter-details"\u003e
                  \u003cdiv class="filter-condition"\u003e
                    \u003cstrong\u003e{{ $t('email.condition') }}:\u003c/strong\u003e {{ formatFilterCondition(filter.condition) }}
                  \u003c/div\u003e
                  \u003cdiv class="filter-action"\u003e
                    \u003cstrong\u003e{{ $t('email.action') }}:\u003c/strong\u003e {{ formatFilterAction(filter.action) }}
                  \u003c/div\u003e
                \u003c/div\u003e
              \u003c/div\u003e
              \u003cdiv v-if="filterRules.length === 0" class="no-filters"\u003e
                \u003ci class="el-icon-collection-tag"\u003e\u003c/i\u003e
                \u003cp\u003e{{ $t('email.noFiltersConfigured') }}\u003c/p\u003e
                \u003cel-button type="primary" size="small" @click="showAddFilterDialog = true"\u003e
                  {{ $t('email.addYourFirstFilter') }}
                \u003c/el-button\u003e
              \u003c/div\u003e
            \u003c/div\u003e
          \u003c/div\u003e
        \u003c/div\u003e

        \u003c!-- 安全设置 --\u003e
        \u003cdiv v-if="activeTab === 'security'" class="settings-section"\u003e
          \u003ch3\u003e{{ $t('email.securitySettings') }}\u003c/h3\u003e
          \u003cel-form label-position="top"
            :model="securitySettings"
            label-width="120px"
          \u003e
            \u003cel-form-item label="{{ $t('email.changePassword') }}"\u003e
              \u003cel-button type="primary" @click="showChangePasswordDialog = true"\u003e
                {{ $t('email.changePassword') }}
              \u003c/el-button\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.twoFactorAuth') }}"\u003e
              \u003cel-switch v-model="securitySettings.twoFactorEnabled"\u003e\u003c/el-switch\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.twoFactorTip') }}\u003c/div\u003e
              \u003cel-button 
                type="primary" 
                size="small" 
                v-if="securitySettings.twoFactorEnabled"
                @click="showTwoFactorSetupDialog = true"
              \u003e
                {{ $t('email.configureTwoFactor') }}
              \u003c/el-button\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.loginHistory') }}"\u003e
              \u003cel-button type="primary" @click="showLoginHistoryDialog = true"\u003e
                {{ $t('email.viewLoginHistory') }}
              \u003c/el-button\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.blacklistedSenders') }}"\u003e
              \u003cel-input 
                v-model="securitySettings.blacklistedSenders" 
                placeholder="{{ $t('email.enterEmailsSeparated') }}"
                type="textarea"
                :rows="3"
              \u003e\u003c/el-input\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.blacklistTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.allowedIps') }}"\u003e
              \u003cel-input 
                v-model="securitySettings.allowedIps" 
                placeholder="{{ $t('email.enterIpsSeparated') }}"
                type="textarea"
                :rows="3"
              \u003e\u003c/el-input\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.allowedIpsTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.forwardingAddress') }}"\u003e
              \u003cel-input 
                v-model="securitySettings.forwardingAddress" 
                placeholder="{{ $t('email.forwardingAddressPlaceholder') }}"
              \u003e\u003c/el-input\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.forwardingTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
            \u003cel-form-item label="{{ $t('email.keepOriginalCopy') }}"
              v-if="securitySettings.forwardingAddress"
            \u003e
              \u003cel-switch v-model="securitySettings.keepOriginalCopy"\u003e\u003c/el-switch\u003e
              \u003cdiv class="form-tip"\u003e{{ $t('email.keepOriginalCopyTip') }}\u003c/div\u003e
            \u003c/el-form-item\u003e
          \u003c/el-form\u003e
          \u003cdiv class="settings-actions"\u003e
            \u003cel-button @click="resetSecuritySettings"\u003e{{ $t('email.reset') }}\u003c/el-button\u003e
            \u003cel-button type="primary" @click="saveSecuritySettings"\u003e{{ $t('email.save') }}\u003c/el-button\u003e
          \u003c/div\u003e
        \u003c/div\u003e

        \u003c!-- 客户端设置 --\u003e
        \u003cdiv v-if="activeTab === 'client'" class="settings-section"\u003e
          \u003ch3\u003e{{ $t('email.clientSettings') }}\u003c/h3\u003e
          \u003cdiv class="client-section"\u003e
            \u003cp class="section-description"\u003e{{ $t('email.clientSettingsDescription') }}\u003c/p\u003e
            \u003cdiv class="client-settings-info"\u003e
              \u003cdiv class="settings-group"\u003e
                \u003ch4\u003e{{ $t('email.accountInformation') }}\u003c/h4\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.emailAddress') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ currentEmail }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.username') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ currentEmail }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.password') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e••••••••\u003c/span\u003e
                  \u003cel-button 
                    type="text" 
                    size="small" 
                    @click="showChangePasswordDialog = true"
                  \u003e{{ $t('email.change') }}\u003c/el-button\u003e
                \u003c/div\u003e
              \u003c/div\u003e
              \u003cdiv class="settings-group"\u003e
                \u003ch4\u003e{{ $t('email.incomingServer') }} (IMAP)\u003c/h4\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.server') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ imapServer }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.port') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ imapPort }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.encryption') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003eSSL/TLS\u003c/span\u003e
                \u003c/div\u003e
              \u003c/div\u003e
              \u003cdiv class="settings-group"\u003e
                \u003ch4\u003e{{ $t('email.incomingServer') }} (POP3)\u003c/h4\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.server') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ pop3Server }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.port') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ pop3Port }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.encryption') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003eSSL/TLS\u003c/span\u003e
                \u003c/div\u003e
              \u003c/div\u003e
              \u003cdiv class="settings-group"\u003e
                \u003ch4\u003e{{ $t('email.outgoingServer') }} (SMTP)\u003c/h4\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.server') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ smtpServer }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.port') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ smtpPort }}\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.encryption') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003eSSL/TLS\u003c/span\u003e
                \u003c/div\u003e
                \u003cdiv class="setting-row"\u003e
                  \u003cspan class="setting-label"\u003e{{ $t('email.authentication') }}:\u003c/span\u003e
                  \u003cspan class="setting-value"\u003e{{ $t('email.required') }}\u003c/span\u003e
                \u003c/div\u003e
              \u003c/div\u003e
            \u003c/div\u003e
            \u003cdiv class="client-tutorials"\u003e
              \u003ch4\u003e{{ $t('email.configurationGuides') }}\u003c/h4\u003e
              \u003cel-collapse\u003e
                \u003cel-collapse-item title="Outlook"\u003e
                  \u003cul class="guide-steps"\u003e
                    \u003cli\u003e{{ $t('email.outlookStep1') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.outlookStep2') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.outlookStep3') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.outlookStep4') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.outlookStep5') }}\u003c/li\u003e
                  \u003c/ul\u003e
                \u003cel-collapse-item\u003e
                \u003cel-collapse-item title="Thunderbird"\u003e
                  \u003cul class="guide-steps"\u003e
                    \u003cli\u003e{{ $t('email.thunderbirdStep1') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.thunderbirdStep2') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.thunderbirdStep3') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.thunderbirdStep4') }}\u003c/li\u003e
                  \u003c/ul\u003e
                \u003cel-collapse-item\u003e
                \u003cel-collapse-item title="{{ $t('email.appleMail') }}"\u003e
                  \u003cul class="guide-steps"\u003e
                    \u003cli\u003e{{ $t('email.appleMailStep1') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.appleMailStep2') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.appleMailStep3') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.appleMailStep4') }}\u003c/li\u003e
                  \u003c/ul\u003e
                \u003cel-collapse-item\u003e
                \u003cel-collapse-item title="{{ $t('email.gmailClient') }}"\u003e
                  \u003cul class="guide-steps"\u003e
                    \u003cli\u003e{{ $t('email.gmailStep1') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.gmailStep2') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.gmailStep3') }}\u003c/li\u003e
                    \u003cli\u003e{{ $t('email.gmailStep4') }}\u003c/li\u003e
                  \u003c/ul\u003e
                \u003cel-collapse-item\u003e
              \u003c/el-collapse\u003e
            \u003c/div\u003e
          \u003c/div\u003e
        \u003c/div\u003e
      \u003c/div\u003e
    \u003c/div\u003e

    \u003c!-- 添加/编辑过滤规则对话框 --\u003e
    \u003cel-dialog 
      v-model="showAddFilterDialog" 
      :title="editingFilter ? $t('email.editFilter') : $t('email.addFilter')" 
      width="600px"
    \u003e
      \u003cel-form label-position="top"
        :model="currentFilter"
        label-width="120px"
      \u003e
        \u003cel-form-item label="{{ $t('email.filterName') }}"
          :rules="[{ required: true, message: $t('email.filterNameRequired'), trigger: 'blur' }]"
        \u003e
          \u003cel-input v-model="currentFilter.name"\u003e\u003c/el-input\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item label="{{ $t('email.conditionType') }}"\u003e
          \u003cel-select v-model="currentFilter.condition.type" placeholder="{{ $t('email.selectConditionType') }}"\u003e
            \u003cel-option label="{{ $t('email.from') }}" value="from"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.to') }}" value="to"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.subject') }}" value="subject"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.contains') }}" value="contains"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.hasAttachment') }}" value="hasAttachment"\u003e\u003c/el-option\u003e
          \u003c/el-select\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item 
          v-if="currentFilter.condition.type !== 'hasAttachment'"
          label="{{ $t('email.conditionValue') }}"
        \u003e
          \u003cel-input v-model="currentFilter.condition.value" placeholder="{{ $t('email.enterValue') }}"\u003e\u003c/el-input\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item label="{{ $t('email.actionType') }}"\u003e
          \u003cel-select v-model="currentFilter.action.type" placeholder="{{ $t('email.selectActionType') }}"\u003e
            \u003cel-option label="{{ $t('email.moveToFolder') }}" value="moveToFolder"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.markAsRead') }}" value="markAsRead"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.markAsSpam') }}" value="markAsSpam"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.delete') }}" value="delete"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.addLabel') }}" value="addLabel"\u003e\u003c/el-option\u003e
          \u003c/el-select\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item 
          v-if="currentFilter.action.type === 'moveToFolder'"
          label="{{ $t('email.selectFolder') }}"
        \u003e
          \u003cel-select v-model="currentFilter.action.value" placeholder="{{ $t('email.selectFolderToMove') }}"\u003e
            \u003cel-option label="{{ $t('email.inbox') }}" value="inbox"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.trash') }}" value="trash"\u003e\u003c/el-option\u003e
            \u003cel-option label="{{ $t('email.spam') }}" value="spam"\u003e\u003c/el-option\u003e
            \u003cel-option 
              v-for="folder in customFolders" 
              :key="folder.id" 
              :label="folder.name" 
              :value="folder.id"
            \u003e\u003c/el-option\u003e
          \u003c/el-select\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item 
          v-if="currentFilter.action.type === 'addLabel'"
          label="{{ $t('email.labelName') }}"
        \u003e
          \u003cel-input v-model="currentFilter.action.value" placeholder="{{ $t('email.enterLabelName') }}"\u003e\u003c/el-input\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item label="{{ $t('email.enableFilter') }}"\u003e
          \u003cel-switch v-model="currentFilter.enabled"\u003e\u003c/el-switch\u003e
        \u003c/el-form-item\u003e
      \u003c/el-form\u003e
      \u003ctemplate #footer\u003e
        \u003cel-button @click="cancelFilterEdit"\u003e{{ $t('email.cancel') }}\u003c/el-button\u003e
        \u003cel-button type="primary" @click="saveFilter"\u003e{{ $t('email.save') }}\u003c/el-button\u003e
      \u003c/template\u003e
    \u003c/el-dialog\u003e

    \u003c!-- 修改密码对话框 --\u003e
    \u003cel-dialog 
      v-model="showChangePasswordDialog" 
      title="{{ $t('email.changePassword') }}" 
      width="400px"
    \u003e
      \u003cel-form label-position="top"
        :model="passwordForm"
        :rules="passwordRules"
        label-width="120px"
        ref="passwordFormRef"
      \u003e
        \u003cel-form-item label="{{ $t('email.currentPassword') }}" prop="currentPassword"\u003e
          \u003cel-input v-model="passwordForm.currentPassword" type="password"\u003e\u003c/el-input\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item label="{{ $t('email.newPassword') }}" prop="newPassword"\u003e
          \u003cel-input v-model="passwordForm.newPassword" type="password"\u003e\u003c/el-input\u003e
          \u003cdiv class="form-tip"\u003e{{ $t('email.passwordRequirements') }}\u003c/div\u003e
        \u003c/el-form-item\u003e
        \u003cel-form-item label="{{ $t('email.confirmPassword') }}" prop="confirmPassword"\u003e
          \u003cel-input v-model="passwordForm.confirmPassword" type="password"\u003e\u003c/el-input\u003e
        \u003c/el-form-item\u003e
      \u003c/el-form\u003e
      \u003ctemplate #footer\u003e
        \u003cel-button @click="showChangePasswordDialog = false"\u003e{{ $t('email.cancel') }}\u003c/el-button\u003e
        \u003cel-button 
          type="primary" 
          @click="changePassword"
          :loading="changingPassword"
        \u003e{{ $t('email.confirmChange') }}\u003c/el-button\u003e
      \u003c/template\u003e
    \u003c/el-dialog\u003e

    \u003c!-- 登录历史对话框 --\u003e
    \u003cel-dialog 
      v-model="showLoginHistoryDialog" 
      title="{{ $t('email.loginHistory') }}" 
      width="800px"
    \u003e
      \u003cel-table :data="loginHistory" style="width: 100%"\u003e
        \u003cel-table-column prop="timestamp" label="{{ $t('email.time') }}" width="180"\u003e
          \u003ctemplate #default="scope"\u003e
            {{ formatTimestamp(scope.row.timestamp) }}
          \u003c/template\u003e
        \u003cel-table-column\u003e
        \u003cel-table-column prop="ip" label="{{ $t('email.ipAddress') }}" width="150"\u003e\u003c/el-table-column\u003e
        \u003cel-table-column prop="location" label="{{ $t('email.location') }}" width="150"\u003e\u003c/el-table-column\u003e
        \u003cel-table-column prop="device" label="{{ $t('email.device') }}" width="200"\u003e\u003c/el-table-column\u003e
        \u003cel-table-column prop="status" label="{{ $t('email.status') }}" width="100"\u003e
          \u003ctemplate #default="scope"\u003e
            \u003cel-tag :type="scope.row.status === 'success' ? 'success' : 'danger'"\u003e
              {{ scope.row.status === 'success' ? $t('email.success') : $t('email.failed') }}
            \u003c/el-tag\u003e
          \u003c/template\u003e
        \u003cel-table-column\u003e
      \u003c/el-table\u003e
      \u003ctemplate #footer\u003e
        \u003cel-button @click="showLoginHistoryDialog = false"\u003e{{ $t('email.close') }}\u003c/el-button\u003e
      \u003c/template\u003e
    \u003c/el-dialog\u003e

    \u003c!-- 两步验证设置对话框 --\u003e
    \u003cel-dialog 
      v-model="showTwoFactorSetupDialog" 
      title="{{ $t('email.twoFactorSetup') }}" 
      width="500px"
    \u003e
      \u003cdiv class="two-factor-setup"\u003e
        \u003cdiv class="qr-code-section"\u003e
          \u003cdiv class="qr-code" v-if="qrCodeUrl"\u003e
            \u003cimg :src="qrCodeUrl" alt="QR Code"\u003e
          \u003c/div\u003e
          \u003cp v-if="qrCodeUrl"\u003e{{ $t('email.scanQrCode') }}\u003c/p\u003e
          \u003cdiv class="backup-key" v-if="backupKey"\u003e
            \u003ch4\u003e{{ $t('email.backupKey') }}\u003c/h4\u003e
            \u003cp class="backup-key-value"\u003e{{ backupKey }}\u003c/p\u003e
            \u003cp class="backup-key-warning"\u003e{{ $t('email.backupKeyWarning') }}\u003c/p\u003e
          \u003c/div\u003e
        \u003c/div\u003e
        \u003cel-form label-position="top"
          :model="twoFactorForm"
          :rules="twoFactorRules"
          label-width="120px"
        \u003e
          \u003cel-form-item label="{{ $t('email.verifyCode') }}" prop="verificationCode"\u003e
            \u003cel-input v-model="twoFactorForm.verificationCode" placeholder="{{ $t('email.enterVerificationCode') }}"\u003e\u003c/el-input\u003e
            \u003cdiv class="form-tip"\u003e{{ $t('email.verificationCodeTip') }}\u003c/div\u003e
          \u003c/el-form-item\u003e
        \u003c/el-form\u003e
      \u003c/div\u003e
      \u003ctemplate #footer\u003e
        \u003cel-button @click="cancelTwoFactorSetup"\u003e{{ $t('email.cancel') }}\u003c/el-button\u003e
        \u003cel-button 
          type="primary" 
          @click="verifyTwoFactorCode"
          :loading="verifyingTwoFactor"
        \u003e{{ $t('email.verify') }}\u003c/el-button\u003e
      \u003c/template\u003e
    \u003c/el-dialog\u003e
  \u003c/div\u003e
\u003c/template\u003e

\u003cscript\u003e
export default {
  name: 'EmailSettings',
  data() {
    return {
      // 激活的标签页
      activeTab: 'general',
      
      // 通用设置
      generalSettings: {
        displayName: '张三',
        language: 'zh-CN',
        timezone: 'Asia/Shanghai',
        dateFormat: 'yyyy-MM-dd',
        timeFormat: '24h',
        theme: 'light',
        showPreview: true,
        autoSave: true,
        enableNotifications: true
      },
      
      // 签名设置
      signatureSettings: {
        enabled: true,
        useDifferentSignatures: false,
        newEmailSignature: '<p>张三</p><p>技术主管</p><p>电话: 13800138000</p><p>邮箱: zhangsan@example.com</p>',
        replyForwardSignature: ''
      },
      
      // 自动回复设置
      autoreplySettings: {
        enabled: false,
        type: 'vacation',
        dateRange: [new Date(), new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)],
        subject: '我正在休假',
        message: '您好，我正在休假，将在回来后尽快回复您的邮件。',
        onlyContacts: false,
        oncePerSender: true
      },
      
      // 过滤规则
      filterRules: [
        {
          id: 1,
          name: '工作邮件',
          enabled: true,
          condition: {
            type: 'from',
            value: '@company.com'
          },
          action: {
            type: 'moveToFolder',
            value: 'work'
          }
        },
        {
          id: 2,
          name: '促销邮件',
          enabled: true,
          condition: {
            type: 'subject',
            value: '促销|优惠|打折'
          },
          action: {
            type: 'moveToFolder',
            value: 'promotions'
          }
        }
      ],
      
      // 自定义文件夹
      customFolders: [
        { id: 'work', name: '工作' },
        { id: 'promotions', name: '促销' },
        { id: 'personal', name: '个人' }
      ],
      
      // 安全设置
      securitySettings: {
        twoFactorEnabled: false,
        blacklistedSenders: 'spam@example.com\nmarketing@unwanted.com',
        allowedIps: '',
        forwardingAddress: '',
        keepOriginalCopy: true
      },
      
      // 当前邮箱
      currentEmail: 'zhangsan@example.com',
      
      // 服务器配置信息
      imapServer: 'mail.example.com',
      imapPort: '993',
      pop3Server: 'mail.example.com',
      pop3Port: '995',
      smtpServer: 'mail.example.com',
      smtpPort: '465',
      
      // 对话框状态
      showAddFilterDialog: false,
      showChangePasswordDialog: false,
      showLoginHistoryDialog: false,
      showTwoFactorSetupDialog: false,
      
      // 编辑状态
      editingFilter: null,
      currentFilter: {
        id: null,
        name: '',
        enabled: true,
        condition: {
          type: '',
          value: ''
        },
        action: {
          type: '',
          value: ''
        }
      },
      
      // 密码修改表单
      passwordForm: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      passwordRules: {
        currentPassword: [
          { required: true, message: '请输入当前密码', trigger: 'blur' }
        ],
        newPassword: [
          { required: true, message: '请输入新密码', trigger: 'blur' },
          { min: 8, message: '密码长度至少为8个字符', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请确认新密码', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              if (value !== this.passwordForm.newPassword) {
                callback(new Error('两次输入的密码不一致'));
              } else {
                callback();
              }
            },
            trigger: 'blur'
          }
        ]
      },
      passwordFormRef: null,
      changingPassword: false,
      
      // 两步验证设置
      twoFactorForm: {
        verificationCode: ''
      },
      twoFactorRules: {
        verificationCode: [
          { required: true, message: '请输入验证码', trigger: 'blur' },
          { len: 6, message: '验证码为6位数字', trigger: 'blur' },
          { pattern: /^\d+$/, message: '验证码只能包含数字', trigger: 'blur' }
        ]
      },
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=otpauth://totp/EmailOfMe:zhangsan@example.com?secret=JBSWY3DPEHPK3PXP&issuer=EmailOfMe',
      backupKey: 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP',
      verifyingTwoFactor: false,
      
      // 登录历史
      loginHistory: [
        {
          timestamp: '2023-06-15T08:30:00Z',
          ip: '192.168.1.1',
          location: '北京',
          device: 'Chrome / Windows 10',
          status: 'success'
        },
        {
          timestamp: '2023-06-14T15:20:00Z',
          ip: '192.168.1.2',
          location: '上海',
          device: 'Firefox / macOS',
          status: 'success'
        },
        {
          timestamp: '2023-06-10T22:15:00Z',
          ip: '203.0.113.42',
          location: '未知',
          device: 'Unknown Device',
          status: 'failed'
        }
      ]
    };
  },
  
  methods: {
    // 通用设置方法
    saveGeneralSettings() {
      this.$message.success(this.$t('email.settingsSavedSuccessfully'));
    },
    
    resetGeneralSettings() {
      this.generalSettings = {
        displayName: '张三',
        language: 'zh-CN',
        timezone: 'Asia/Shanghai',
        dateFormat: 'yyyy-MM-dd',
        timeFormat: '24h',
        theme: 'light',
        showPreview: true,
        autoSave: true,
        enableNotifications: true
      };
    },
    
    // 签名设置方法
    updateNewSignature(event) {
      this.signatureSettings.newEmailSignature = event.target.innerHTML;
    },
    
    updateReplySignature(event) {
      this.signatureSettings.replyForwardSignature = event.target.innerHTML;
    },
    
    formatSignature(type) {
      // 简单的格式化功能，实际项目中可能需要更复杂的编辑器
      const editor = this.$el.querySelector('.signature-editor');
      if (!editor) return;
      
      const selection = window.getSelection();
      if (selection.rangeCount === 0) return;
      
      const range = selection.getRangeAt(0);
      const selectedText = range.toString();
      
      let formattedText = '';
      switch (type) {
        case 'bold':
          formattedText = `<strong>${selectedText}</strong>`;
          break;
        case 'italic':
          formattedText = `<em>${selectedText}</em>`;
          break;
        case 'underline':
          formattedText = `<u>${selectedText}</u>`;
          break;
        case 'bulletList':
          formattedText = `<ul><li>${selectedText}</li></ul>`;
          break;
        case 'numberedList':
          formattedText = `<ol><li>${selectedText}</li></ol>`;
          break;
        default:
          return;
      }
      
      const newNode = document.createElement('div');
      newNode.innerHTML = formattedText;
      range.deleteContents();
      range.insertNode(newNode.firstChild);
      
      this.signatureSettings.newEmailSignature = editor.innerHTML;
    },
    
    formatReplySignature(type) {
      // 与formatSignature类似，但针对回复签名
      const editor = this.$el.querySelectorAll('.signature-editor')[1];
      if (!editor) return;
      
      const selection = window.getSelection();
      if (selection.rangeCount === 0) return;
      
      const range = selection.getRangeAt(0);
      const selectedText = range.toString();
      
      let formattedText = '';
      switch (type) {
        case 'bold':
          formattedText = `<strong>${selectedText}</strong>`;
          break;
        case 'italic':
          formattedText = `<em>${selectedText}</em>`;
          break;
        case 'underline':
          formattedText = `<u>${selectedText}</u>`;
          break;
        case 'bulletList':
          formattedText = `<ul><li>${selectedText}</li></ul>`;
          break;
        case 'numberedList':
          formattedText = `<ol><li>${selectedText}</li></ol>`;
          break;
        default:
          return;
      }
      
      const newNode = document.createElement('div');
      newNode.innerHTML = formattedText;
      range.deleteContents();
      range.insertNode(newNode.firstChild);
      
      this.signatureSettings.replyForwardSignature = editor.innerHTML;
    },
    
    saveSignatureSettings() {
      this.$message.success(this.$t('email.settingsSavedSuccessfully'));
    },
    
    resetSignatureSettings() {
      this.signatureSettings = {
        enabled: true,
        useDifferentSignatures: false,
        newEmailSignature: '<p>张三</p><p>技术主管</p><p>电话: 13800138000</p><p>邮箱: zhangsan@example.com</p>',
        replyForwardSignature: ''
      };
    },
    
    // 自动回复设置方法
    saveAutoreplySettings() {
      if (!this.autoreplySettings.enabled) {
        this.$message.info(this.$t('email.autoReplyDisabled'));
        return;
      }
      
      if (this.autoreplySettings.type === 'vacation' && (!this.autoreplySettings.dateRange || this.autoreplySettings.dateRange.length < 2)) {
        this.$message.error(this.$t('email.pleaseSelectDateRange'));
        return;
      }
      
      this.$message.success(this.$t('email.settingsSavedSuccessfully'));
    },
    
    resetAutoreplySettings() {
      this.autoreplySettings = {
        enabled: false,
        type: 'vacation',
        dateRange: [new Date(), new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)],
        subject: '我正在休假',
        message: '您好，我正在休假，将在回来后尽快回复您的邮件。',
        onlyContacts: false,
        oncePerSender: true
      };
    },
    
    // 过滤规则方法
    formatFilterCondition(condition) {
      if (condition.type === 'hasAttachment') {
        return this.$t('email.hasAttachment');
      }
      
      const typeMap = {
        'from': this.$t('email.from'),
        'to': this.$t('email.to'),
        'subject': this.$t('email.subject'),
        'contains': this.$t('email.contains')
      };
      
      return `${typeMap[condition.type]}: ${condition.value}`;
    },
    
    formatFilterAction(action) {
      const typeMap = {
        'moveToFolder': this.$t('email.moveToFolder'),
        'markAsRead': this.$t('email.markAsRead'),
        'markAsSpam': this.$t('email.markAsSpam'),
        'delete': this.$t('email.delete'),
        'addLabel': this.$t('email.addLabel')
      };
      
      if (action.type === 'moveToFolder') {
        const folder = this.customFolders.find(f => f.id === action.value);
        return `${typeMap[action.type]}: ${folder ? folder.name : action.value}`;
      }
      
      if (action.type === 'addLabel') {
        return `${typeMap[action.type]}: ${action.value}`;
      }
      
      return typeMap[action.type];
    },
    
    updateFilterStatus(filterId, enabled) {
      this.$message.success(`${enabled ? this.$t('email.filterEnabled') : this.$t('email.filterDisabled')}`);
    },
    
    editFilter(filter) {
      this.editingFilter = { ...filter };
      this.currentFilter = JSON.parse(JSON.stringify(filter));
      this.showAddFilterDialog = true;
    },
    
    deleteFilter(filterId) {
      this.$confirm(this.$t('email.confirmDeleteFilter'), this.$t('email.confirm'), {
        confirmButtonText: this.$t('email.delete'),
        cancelButtonText: this.$t('email.cancel'),
        type: 'warning'
      }).then(() => {
        this.filterRules = this.filterRules.filter(rule => rule.id !== filterId);
        this.$message.success(this.$t('email.filterDeleted'));
      }).catch(() => {
        // 用户取消删除
      });
    },
    
    saveFilter() {
      if (!this.currentFilter.name) {
        this.$message.error(this.$t('email.filterNameRequired'));
        return;
      }
      
      if (!this.currentFilter.condition.type) {
        this.$message.error(this.$t('email.pleaseSelectConditionType'));
        return;
      }
      
      if (this.currentFilter.condition.type !== 'hasAttachment' && !this.currentFilter.condition.value) {
        this.$message.error(this.$t('email.pleaseEnterConditionValue'));
        return;
      }
      
      if (!this.currentFilter.action.type) {
        this.$message.error(this.$t('email.pleaseSelectActionType'));
        return;
      }
      
      if ((this.currentFilter.action.type === 'moveToFolder' || this.currentFilter.action.type === 'addLabel') && !this.currentFilter.action.value) {
        this.$message.error(this.$t('email.pleaseEnterActionValue'));
        return;
      }
      
      if (this.editingFilter) {
        // 更新现有规则
        const index = this.filterRules.findIndex(rule => rule.id === this.currentFilter.id);
        if (index !== -1) {
          this.filterRules.splice(index, 1, { ...this.currentFilter });
        }
        this.$message.success(this.$t('email.filterUpdated'));
      } else {
        // 添加新规则
        const newFilter = {
          ...this.currentFilter,
          id: Date.now() // 简单的ID生成
        };
        this.filterRules.push(newFilter);
        this.$message.success(this.$t('email.filterAdded'));
      }
      
      this.showAddFilterDialog = false;
      this.resetFilterForm();
    },
    
    cancelFilterEdit() {
      this.showAddFilterDialog = false;
      this.resetFilterForm();
    },
    
    resetFilterForm() {
      this.editingFilter = null;
      this.currentFilter = {
        id: null,
        name: '',
        enabled: true,
        condition: {
          type: '',
          value: ''
        },
        action: {
          type: '',
          value: ''
        }
      };
    },
    
    // 安全设置方法
    saveSecuritySettings() {
      this.$message.success(this.$t('email.settingsSavedSuccessfully'));
    },
    
    resetSecuritySettings() {
      this.securitySettings = {
        twoFactorEnabled: false,
        blacklistedSenders: 'spam@example.com\nmarketing@unwanted.com',
        allowedIps: '',
        forwardingAddress: '',
        keepOriginalCopy: true
      };
    },
    
    changePassword() {
      if (!this.passwordForm.currentPassword) {
        this.$message.error(this.$t('email.currentPasswordRequired'));
        return;
      }
      
      if (!this.passwordForm.newPassword || this.passwordForm.newPassword.length < 8) {
        this.$message.error(this.$t('email.newPasswordInvalid'));
        return;
      }
      
      if (this.passwordForm.newPassword !== this.passwordForm.confirmPassword) {
        this.$message.error(this.$t('email.passwordsDoNotMatch'));
        return;
      }
      
      this.changingPassword = true;
      
      // 模拟API调用
      setTimeout(() => {
        this.changingPassword = false;
        this.$message.success(this.$t('email.passwordChangedSuccessfully'));
        this.showChangePasswordDialog = false;
        this.passwordForm = {
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        };
      }, 1500);
    },
    
    formatTimestamp(timestamp) {
      const date = new Date(timestamp);
      return date.toLocaleString();
    },
    
    verifyTwoFactorCode() {
      if (!this.twoFactorForm.verificationCode || this.twoFactorForm.verificationCode.length !== 6) {
        this.$message.error(this.$t('email.invalidVerificationCode'));
        return;
      }
      
      this.verifyingTwoFactor = true;
      
      // 模拟API调用
      setTimeout(() => {
        this.verifyingTwoFactor = false;
        this.$message.success(this.$t('email.twoFactorSetupSuccess'));
        this.securitySettings.twoFactorEnabled = true;
        this.showTwoFactorSetupDialog = false;
      }, 1500);
    },
    
    cancelTwoFactorSetup() {
      this.showTwoFactorSetupDialog = false;
      this.twoFactorForm = {
        verificationCode: ''
      };
    }
  },
  
  created() {
    // 加载用户设置
    this.loadUserSettings();
  },
  
  mounted() {
    // 组件挂载后的初始化
    this.initializeEditors();
  },
  
  watch: {
    'autoreplySettings.enabled'(newVal) {
      if (!newVal) {
        this.autoreplySettings.type = 'vacation';
      }
    }
  },
  
  computed: {
    // 计算属性
  }
};
</script>

<style scoped>
.email-settings-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.settings-header {
  margin-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 10px;
}

.settings-header h2 {
  margin: 0;
  color: #303133;
  font-size: 20px;
}

.settings-content {
  display: flex;
  gap: 20px;
}

.settings-sidebar {
  width: 240px;
  background-color: #f5f7fa;
  border-radius: 4px;
  padding: 10px 0;
  flex-shrink: 0;
}

.settings-menu-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  color: #606266;
  transition: all 0.3s;
  font-size: 14px;
}

.settings-menu-item:hover {
  background-color: #e6f7ff;
  color: #1890ff;
}

.settings-menu-item.active {
  background-color: #e6f7ff;
  color: #1890ff;
  border-right: 3px solid #1890ff;
}

.settings-menu-item i {
  margin-right: 10px;
  font-size: 16px;
}

.settings-main {
  flex: 1;
  background-color: #fff;
  border-radius: 4px;
  padding: 20px;
}

.settings-section {
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.settings-section h3 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #303133;
  font-size: 18px;
  border-bottom: 1px solid #ebeef5;
  padding-bottom: 10px;
}

.form-tip {
  color: #909399;
  font-size: 12px;
  margin-top: 5px;
}

.settings-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

/* 签名编辑器样式 */
.editor-toolbar {
  background-color: #f5f5f5;
  padding: 8px;
  border-radius: 4px 4px 0 0;
  border: 1px solid #dcdfe6;
  border-bottom: none;
}

.format-actions {
  display: flex;
  gap: 5px;
}

.signature-editor {
  min-height: 100px;
  border: 1px solid #dcdfe6;
  border-radius: 0 0 4px 4px;
  padding: 10px;
  outline: none;
  background-color: #fff;
}

.signature-editor:focus {
  border-color: #409eff;
}

.signature-editor:disabled {
  background-color: #f5f7fa;
  cursor: not-allowed;
}

.signature-preview {
  margin-top: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.signature-preview h4 {
  margin-top: 0;
  margin-bottom: 10px;
  color: #606266;
  font-size: 14px;
}

.preview-container {
  background-color: #fff;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.preview-container p {
  margin: 0 0 10px 0;
  color: #333;
}

.signature-content {
  font-size: 14px;
  line-height: 1.6;
  color: #666;
}

/* 过滤规则样式 */
.filters-section {
  margin-bottom: 20px;
}

.filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.filters-header span {
  color: #606266;
  font-size: 14px;
}

.filter-item {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-bottom: 10px;
  overflow: hidden;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  background-color: #f5f7fa;
}

.filter-name {
  font-weight: 500;
  color: #303133;
}

.filter-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-details {
  padding: 10px 15px;
  background-color: #fff;
}

.filter-condition,
.filter-action {
  margin-bottom: 5px;
  font-size: 14px;
  color: #606266;
}

.filter-condition strong,
.filter-action strong {
  color: #303133;
}

.no-filters {
  text-align: center;
  padding: 40px 20px;
  color: #909399;
}

.no-filters i {
  font-size: 48px;
  margin-bottom: 15px;
  opacity: 0.5;
}

/* 客户端设置样式 */
.client-section .section-description {
  color: #606266;
  margin-bottom: 20px;
  font-size: 14px;
}

.client-settings-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.settings-group {
  background-color: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
}

.settings-group h4 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #303133;
  font-size: 16px;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 8px;
}

.setting-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  font-size: 14px;
}

.setting-row:last-child {
  margin-bottom: 0;
}

.setting-label {
  width: 100px;
  color: #606266;
  flex-shrink: 0;
}

.setting-value {
  color: #303133;
  word-break: break-all;
}

.client-tutorials h4 {
  margin-top: 0;
  margin-bottom: 15px;
  color: #303133;
  font-size: 16px;
}

.guide-steps {
  margin: 10px 0;
  padding-left: 20px;
}

.guide-steps li {
  margin-bottom: 8px;
  color: #606266;
  font-size: 14px;
  line-height: 1.5;
}

/* 两步验证设置样式 */
.two-factor-setup {
  text-align: center;
}

.qr-code-section {
  margin-bottom: 20px;
}

.qr-code {
  display: inline-block;
  padding: 10px;
  background-color: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-bottom: 10px;
}

.qr-code img {
  width: 150px;
  height: 150px;
}

.backup-key {
  background-color: #fff7e6;
  border: 1px solid #ffd591;
  border-radius: 4px;
  padding: 15px;
  margin-top: 20px;
  text-align: left;
}

.backup-key h4 {
  margin-top: 0;
  margin-bottom: 10px;
  color: #d46b08;
  font-size: 14px;
}

.backup-key-value {
  font-family: monospace;
  font-size: 16px;
  letter-spacing: 1px;
  padding: 10px;
  background-color: #fff;
  border-radius: 4px;
  overflow-wrap: break-word;
}

.backup-key-warning {
  color: #d46b08;
  font-size: 12px;
  margin-top: 10px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .settings-content {
    flex-direction: column;
  }
  
  .settings-sidebar {
    width: 100%;
    order: 2;
  }
  
  .settings-main {
    order: 1;
  }
  
  .client-settings-info {
    grid-template-columns: 1fr;
  }
}</style>