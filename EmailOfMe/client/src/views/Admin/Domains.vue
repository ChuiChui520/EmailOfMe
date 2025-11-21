\u003ctemplate\u003e
  \u003cdiv class="admin-domains"\u003e
    \u003cdiv class="container"\u003e
      \u003cdiv class="page-header"\u003e
        \u003ch1 class="page-title"\u003e{{ $t('adminDomains.title') }}\u003c/h1\u003e
        \u003cp class="page-subtitle"\u003e{{ $t('adminDomains.description') }}\u003c/p\u003e
      \u003c/div\u003e

      \u003cdiv class="domains-toolbar"\u003e
        \u003cdiv class="toolbar-left"\u003e
          \u003cel-button type="primary" @click="showAddDomainDialog"\u003e
            \u003csvg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
              \u003cline x1="12" y1="5" x2="12" y2="19"\u003e\u003c/line\u003e
              \u003cline x1="5" y1="12" x2="19" y2="12"\u003e\u003c/line\u003e
            \u003c/svg\u003e
            {{ $t('adminDomains.addDomain') }}\u003c/el-button\u003e
          \u003cel-button @click="showVerifyDomainDialog"
            :disabled="!selectedDomain"
          \u003e
            \u003csvg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
              \u003cpath d="M22 11.08V12a10 10 0 1 1-5.93-9.14"\u003e\u003c/path\u003e
              \u003cpolyline points="22 4 12 14.01 9 11.01"\u003e\u003c/polyline\u003e
            \u003c/svg\u003e
            {{ $t('adminDomains.verifyDomain') }}\u003c/el-button\u003e
        \u003c/div\u003e
        \u003cdiv class="toolbar-right"\u003e
          \u003cdiv class="search-filter"\u003e
            \u003cel-input
              v-model="searchQuery"
              placeholder="{{ $t('adminDomains.search') }}"
              prefix-icon="Search"
              @input="handleSearch"
            \u003e\u003c/el-input\u003e
          \u003c/div\u003e
        \u003c/div\u003e
      \u003c/div\u003e

      \u003cdiv class="domains-content"\u003e
        \u003cdiv v-loading="loading" class="domains-list"\u003e
          \u003cdiv v-if="filteredDomains.length === 0" class="no-domains"\u003e
            \u003csvg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"\u003e
              \u003cpath d="M18 8h1a4 4 0 0 1 0 8h-1"\u003e\u003c/path\u003e
              \u003cpath d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"\u003e\u003c/path\u003e
              \u003cline x1="6" y1="1" x2="6" y2="4"\u003e\u003c/line\u003e
              \u003cline x1="10" y1="1" x2="10" y2="4"\u003e\u003c/line\u003e
              \u003cline x1="14" y1="1" x2="14" y2="4"\u003e\u003c/line\u003e
            \u003c/svg\u003e
            \u003ch3\u003e{{ $t('adminDomains.noDomains') }}\u003c/h3\u003e
            \u003cp\u003e{{ $t('adminDomains.addFirstDomain') }}\u003c/p\u003e
          \u003c/div\u003e
          \u003cdiv v-else class="domain-cards"\u003e
            \u003cdiv
              v-for="domain in filteredDomains"
              :key="domain.id"
              class="domain-card"
              :class="{
                'primary-domain': domain.primary,
                'active-domain': domain.status === 'active',
                'inactive-domain': domain.status === 'inactive',
                'selected-domain': selectedDomain && selectedDomain.id === domain.id
              }"
              @click="selectDomain(domain)"
            \u003e
              \u003cdiv class="domain-card-header"\u003e
                \u003cdiv class="domain-name-section"\u003e
                  \u003cdiv class="domain-name"\u003e{{ domain.name }}\u003c/div\u003e
                  \u003cdiv v-if="domain.primary" class="primary-badge"\u003e
                    {{ $t('adminDomains.primary') }}\u003c/div\u003e
                \u003cdiv class="domain-status"
                  :class="domain.status"
                \u003e
                  {{ domain.status === 'active' ? $t('adminDomains.active') : $t('adminDomains.inactive') }}
                \u003c/div\u003e
              \u003c/div\u003e

              \u003cdiv class="domain-card-body"\u003e
                \u003cdiv class="domain-stats"\u003e
                  \u003cdiv class="stat-item"\u003e
                    \u003cdiv class="stat-label"\u003e{{ $t('adminDomains.users') }}\u003c/div\u003e
                    \u003cdiv class="stat-value"\u003e{{ domain.userCount }}\u003c/div\u003e
                  \u003c/div\u003e
                  \u003cdiv class="stat-item"\u003e
                    \u003cdiv class="stat-label"\u003e{{ $t('adminDomains.sslExpires') }}\u003c/div\u003e
                    \u003cdiv class="stat-value"\u003e{{ formatDate(domain.sslExpires) }}\u003c/div\u003e
                  \u003c/div\u003e
                  \u003cdiv class="stat-item"\u003e
                    \u003cdiv class="stat-label"\u003e{{ $t('adminDomains.verified') }}\u003c/div\u003e
                    \u003cdiv class="stat-value"
                      :class="{ 'verified': domain.verified, 'not-verified': !domain.verified }"
                    \u003e
                      {{ domain.verified ? $t('adminDomains.yes') : $t('adminDomains.no') }}
                    \u003c/div\u003e
                  \u003c/div\u003e
                \u003c/div\u003e

                \u003cdiv class="dns-status"\u003e
                  \u003ch4 class="dns-title"\u003e{{ $t('adminDomains.dnsRecords') }}\u003c/h4\u003e
                  \u003cdiv class="dns-records"\u003e
                    \u003cdiv class="dns-record"
                      v-for="(record, key) in domain.dnsRecords"
                      :key="key"
                      :class="{ 'verified': record.verified, 'not-verified': !record.verified }"
                    \u003e
                      \u003cdiv class="record-type"\u003e{{ key.toUpperCase() }}\u003c/div\u003e
                      \u003cdiv class="record-value"\u003e{{ record.value }}\u003c/div\u003e
                      \u003cdiv class="record-status"
                        :class="{ 'verified': record.verified, 'not-verified': !record.verified }"
                      \u003e
                        \u003cdiv v-if="record.verified"
                          class="status-icon verified"
                          title="{{ $t('adminDomains.verified') }}"
                        \u003e
                          \u003csvg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                            \u003cpolyline points="20 6 9 17 4 12"\u003e\u003c/polyline\u003e
                          \u003c/svg\u003e
                        \u003c/div\u003e
                        \u003cdiv v-else
                          class="status-icon not-verified"
                          title="{{ $t('adminDomains.notVerified') }}"
                        \u003e
                          \u003csvg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                            \u003cline x1="18" y1="6" x2="6" y2="18"\u003e\u003c/line\u003e
                            \u003cline x1="6" y1="6" x2="18" y2="18"\u003e\u003c/line\u003e
                          \u003c/svg\u003e
                        \u003c/div\u003e
                      \u003c/div\u003e
                    \u003c/div\u003e
                  \u003c/div\u003e
                \u003c/div\u003e
              \u003c/div\u003e

              \u003cdiv class="domain-card-footer"\u003e
                \u003cdiv class="domain-actions"\u003e
                  \u003cbutton
                    v-if="!domain.primary"
                    class="action-button primary"
                    @click.stop="setAsPrimary(domain)"
                    :title="$t('adminDomains.setAsPrimary')"
                  \u003e
                    {{ $t('adminDomains.setAsPrimary') }}
                  \u003c/button\u003e
                  \u003cbutton
                    class="action-button edit"
                    @click.stop="editDomain(domain)"
                    :title="$t('adminDomains.editDomain')"
                  \u003e
                    {{ $t('adminDomains.edit') }}
                  \u003c/button\u003e
                  \u003cbutton
                    class="action-button delete"
                    @click.stop="deleteDomain(domain)"
                    :disabled="domain.primary"
                    :title="$t('adminDomains.deleteDomain')"
                  \u003e
                    {{ $t('adminDomains.delete') }}
                  \u003c/button\u003e
                \u003c/div\u003e
              \u003c/div\u003e
            \u003c/div\u003e
          \u003c/div\u003e
        \u003c/div\u003e

        \u003cdiv v-if="selectedDomain" class="domain-details-panel"\u003e
          \u003cdiv class="panel-header"\u003e
            \u003ch3 class="panel-title"\u003e{{ $t('adminDomains.domainDetails') }}\u003c/h3\u003e
            \u003cbutton class="close-panel" @click="selectedDomain = null"
              title="{{ $t('adminDomains.closePanel') }}"
            \u003e
              \u003csvg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                \u003cline x1="18" y1="6" x2="6" y2="18"\u003e\u003c/line\u003e
                \u003cline x1="6" y1="6" x2="18" y2="18"\u003e\u003c/line\u003e
              \u003c/svg\u003e
            \u003c/button\u003e
          \u003c/div\u003e

          \u003cdiv class="panel-body"\u003e
            \u003cdiv class="detail-section"\u003e
              \u003ch4 class="section-title"\u003e{{ $t('adminDomains.domainInfo') }}\u003c/h4\u003e
              \u003cdiv class="info-grid"\u003e
                \u003cdiv class="info-item"\u003e
                  \u003cdiv class="info-label"\u003e{{ $t('adminDomains.domainName') }}:\u003c/div\u003e
                  \u003cdiv class="info-value"\u003e{{ selectedDomain.name }}\u003c/div\u003e
                \u003c/div\u003e
                \u003cdiv class="info-item"\u003e
                  \u003cdiv class="info-label"\u003e{{ $t('adminDomains.status') }}:\u003c/div\u003e
                  \u003cdiv class="info-value"
                    :class="selectedDomain.status"
                  \u003e
                    {{ selectedDomain.status === 'active' ? $t('adminDomains.active') : $t('adminDomains.inactive') }}
                  \u003c/div\u003e
                \u003cdiv class="info-item"\u003e
                  \u003cdiv class="info-label"\u003e{{ $t('adminDomains.primary') }}:\u003c/div\u003e
                  \u003cdiv class="info-value"
                    :class="{ 'yes': selectedDomain.primary, 'no': !selectedDomain.primary }"
                  \u003e
                    {{ selectedDomain.primary ? $t('adminDomains.yes') : $t('adminDomains.no') }}
                  \u003c/div\u003e
                \u003cdiv class="info-item"\u003e
                  \u003cdiv class="info-label"\u003e{{ $t('adminDomains.verified') }}:\u003c/div\u003e
                  \u003cdiv class="info-value"
                    :class="{ 'yes': selectedDomain.verified, 'no': !selectedDomain.verified }"
                  \u003e
                    {{ selectedDomain.verified ? $t('adminDomains.yes') : $t('adminDomains.no') }}
                  \u003c/div\u003e
                \u003cdiv class="info-item"\u003e
                  \u003cdiv class="info-label"\u003e{{ $t('adminDomains.createdAt') }}:\u003c/div\u003e
                  \u003cdiv class="info-value"\u003e{{ formatDate(selectedDomain.createdAt) }}\u003c/div\u003e
                \u003cdiv class="info-item"\u003e
                  \u003cdiv class="info-label"\u003e{{ $t('adminDomains.updatedAt') }}:\u003c/div\u003e
                  \u003cdiv class="info-value"\u003e{{ formatDate(selectedDomain.updatedAt) }}\u003c/div\u003e
                \u003c/div\u003e
              \u003c/div\u003e
            \u003c/div\u003e

            \u003cdiv class="detail-section"\u003e
              \u003ch4 class="section-title"\u003e{{ $t('adminDomains.dnsConfiguration') }}\u003c/h4\u003e
              \u003cdiv class="dns-instructions"\u003e
                \u003cp\u003e{{ $t('adminDomains.addDnsRecords') }}\u003c/p\u003e
                \u003cel-collapse v-model="activeCollapseNames"\u003e
                  \u003cel-collapse-item title="阿里云 DNS"
                    name="alidns"
                    :before-title=""
                  \u003e
                    \u003cdiv class="dns-provider-instruction"\u003e
                      \u003c/ol\u003e
                      \u003cli\u003e{{ $t('adminDomains.aliyunStep1') }}\u003c/li\u003e
                      \u003cli\u003e{{ $t('adminDomains.aliyunStep2') }}\u003e
                        \u003cdiv class="dns-records-list"\u003e
                          \u003cdiv
                            v-for="(record, key) in selectedDomain.dnsRecords"
                            :key="key"
                            class="record-item"
                          \u003e
                            \u003cdiv class="record-detail"\u003e
                              \u003cstrong\u003e{{ key.toUpperCase() }}\u003c/strong\u003e: {{ record.value }}
                            \u003c/div\u003e
                            \u003cbutton class="copy-button"
                              @click="copyToClipboard(record.value)"
                              :title="$t('adminDomains.copyValue')"
                            \u003e
                              \u003csvg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                                \u003crect x="9" y="9" width="13" height="13" rx="2" ry="2"\u003e\u003c/rect\u003e
                                \u003cpath d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"\u003e\u003c/path\u003e
                              \u003c/svg\u003e
                            \u003c/button\u003e
                          \u003c/div\u003e
                        \u003c/div\u003e
                      \u003c/li\u003e
                      \u003cli\u003e{{ $t('adminDomains.aliyunStep3') }}\u003e\u003c/li\u003e
                      \u003cli\u003e{{ $t('adminDomains.aliyunStep4') }}\u003e\u003c/li\u003e
                      \u003cli\u003e{{ $t('adminDomains.aliyunStep5') }}\u003e\u003c/li\u003e
                      \u003c/ol\u003e
                    \u003c/div\u003e
                  \u003c/el-collapse-item\u003e
                  \u003cel-collapse-item title="腾讯云 DNS"
                    name="tencentdns"
                    :before-title=""
                  \u003e
                    \u003cdiv class="dns-provider-instruction"\u003e
                      \u003col\u003e
                        \u003cli\u003e{{ $t('adminDomains.tencentStep1') }}\u003c/li\u003e
                        \u003cli\u003e{{ $t('adminDomains.tencentStep2') }}\u003e
                          \u003cdiv class="dns-records-list"\u003e
                            \u003cdiv
                              v-for="(record, key) in selectedDomain.dnsRecords"
                              :key="key"
                              class="record-item"
                            \u003e
                              \u003cdiv class="record-detail"\u003e
                                \u003cstrong\u003e{{ key.toUpperCase() }}\u003c/strong\u003e: {{ record.value }}
                              \u003c/div\u003e
                              \u003cbutton class="copy-button"
                                @click="copyToClipboard(record.value)"
                                :title="$t('adminDomains.copyValue')"
                              \u003e
                                \u003csvg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                                  \u003crect x="9" y="9" width="13" height="13" rx="2" ry="2"\u003e\u003c/rect\u003e
                                  \u003cpath d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"\u003e\u003c/path\u003e
                                \u003c/svg\u003e
                              \u003c/button\u003e
                            \u003c/div\u003e
                          \u003c/div\u003e
                        \u003c/li\u003e
                        \u003cli\u003e{{ $t('adminDomains.tencentStep3') }}\u003e\u003c/li\u003e
                        \u003cli\u003e{{ $t('adminDomains.tencentStep4') }}\u003e\u003c/li\u003e
                        \u003cli\u003e{{ $t('adminDomains.tencentStep5') }}\u003e\u003c/li\u003e
                      \u003c/ol\u003e
                    \u003c/div\u003e
                  \u003c/el-collapse-item\u003e
                  \u003cel-collapse-item title="其他 DNS 提供商"
                    name="otherdns"
                    :before-title=""
                  \u003e
                    \u003cdiv class="dns-provider-instruction"\u003e
                      \u003col\u003e
                        \u003cli\u003e{{ $t('adminDomains.otherProviderStep1') }}\u003c/li\u003e
                        \u003cli\u003e{{ $t('adminDomains.otherProviderStep2') }}\u003e
                          \u003cdiv class="dns-records-list"\u003e
                            \u003cdiv
                              v-for="(record, key) in selectedDomain.dnsRecords"
                              :key="key"
                              class="record-item"
                            \u003e
                              \u003cdiv class="record-detail"\u003e
                                \u003cstrong\u003e{{ key.toUpperCase() }}\u003c/strong\u003e: {{ record.value }}
                              \u003c/div\u003e
                              \u003cbutton class="copy-button"
                                @click="copyToClipboard(record.value)"
                                :title="$t('adminDomains.copyValue')"
                              \u003e
                                \u003csvg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                                  \u003crect x="9" y="9" width="13" height="13" rx="2" ry="2"\u003e\u003c/rect\u003e
                                  \u003cpath d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"\u003e\u003c/path\u003e
                                \u003c/svg\u003e
                              \u003c/button\u003e
                            \u003c/div\u003e
                          \u003c/div\u003e
                        \u003c/li\u003e
                        \u003cli\u003e{{ $t('adminDomains.otherProviderStep3') }}\u003e\u003c/li\u003e
                      \u003c/ol\u003e
                    \u003c/div\u003e
                  \u003c/el-collapse-item\u003e
                \u003c/el-collapse\u003e
              \u003c/div\u003e
            \u003c/div\u003e

            \u003cdiv class="detail-section"\u003e
              \u003ch4 class="section-title"\u003e{{ $t('adminDomains.sslCertificate') }}\u003c/h4\u003e
              \u003cdiv class="ssl-info"\u003e
                \u003cdiv class="ssl-status"
                  :class="sslStatusClass"
                \u003e
                  \u003cdiv class="status-icon"\u003e
                    \u003csvg v-if="selectedDomain.sslStatus === 'valid'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                      \u003cpath d="M22 11.08V12a10 10 0 1 1-5.93-9.14"\u003e\u003c/path\u003e
                      \u003cpolyline points="22 4 12 14.01 9 11.01"\u003e\u003c/polyline\u003e
                    \u003c/svg\u003e
                    \u003csvg v-else-if="selectedDomain.sslStatus === 'expired'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                      \u003ccircle cx="12" cy="12" r="10"\u003e\u003c/circle\u003e
                      \u003cline x1="15" y1="9" x2="9" y2="15"\u003e\u003c/line\u003e
                      \u003cline x1="9" y1="9" x2="15" y2="15"\u003e\u003c/line\u003e
                    \u003c/svg\u003e
                    \u003csvg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                      \u003cpath d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"\u003e\u003c/path\u003e
                      \u003cline x1="12" y1="9" x2="12" y2="13"\u003e\u003c/line\u003e
                      \u003cline x1="12" y1="17" x2="12.01" y2="17"\u003e\u003c/line\u003e
                    \u003c/svg\u003e
                  \u003c/div\u003e
                  \u003cdiv class="status-text"\u003e
                    {{ sslStatusText }}
                  \u003c/div\u003e
                \u003c/div\u003e
                \u003cdiv class="ssl-dates"\u003e
                  \u003cdiv class="date-item"\u003e
                    \u003cdiv class="date-label"\u003e{{ $t('adminDomains.issuedOn') }}:\u003c/div\u003e
                    \u003cdiv class="date-value"\u003e{{ formatDate(selectedDomain.sslIssued) }}\u003c/div\u003e
                  \u003c/div\u003e
                  \u003cdiv class="date-item"\u003e
                    \u003cdiv class="date-label"\u003e{{ $t('adminDomains.expiresOn') }}:\u003c/div\u003e
                    \u003cdiv class="date-value"\u003e{{ formatDate(selectedDomain.sslExpires) }}\u003c/div\u003e
                  \u003cdiv class="days-left"\u003e
                    ({{ daysUntilExpiration }} {{ $t('adminDomains.daysLeft') }})
                  \u003c/div\u003e
                \u003c/el-button-group\u003e
              \u003c/el-button-group\u003e
            \u003c/div\u003e
          \u003c/el-form-item\u003e
        \u003c/el-form\u003e
        \u003ctemplate #footer\u003e
          \u003cel-button @click="handleCloseEditDialog"\u003e{{ $t('adminDomains.cancel') }}\u003c/el-button\u003e
          \u003cel-button type="primary" @click="submitEditDomain"\u003e{{ $t('adminDomains.save') }}\u003c/el-button\u003e
        \u003c/template\u003e
      \u003c/el-dialog\u003e

      \u003c!-- 验证域名对话框 --\u003e
      \u003cel-dialog
        v-model="verifyDomainDialogVisible"
        :title="$t('adminDomains.verifyDomain')"
        width="500px"
        :before-close="handleCloseVerifyDialog"
        :close-on-click-modal="false"
      \u003e
        \u003cdiv v-if="!verifying" class="verify-domain-content"\u003e
          \u003cp class="verify-instruction"\u003e{{ $t('adminDomains.verifyInstruction') }}\u003c/p\u003e
          \u003cdiv v-if="selectedDomain" class="verification-details"\u003e
            \u003ch4 class="domain-name"\u003e{{ selectedDomain.name }}\u003c/h4\u003e
            \u003cdiv v-if="selectedDomain.verificationMethod === 'dns'" class="verification-method"\u003e
              \u003cdiv class="method-title"\u003e{{ $t('adminDomains.dnsVerification') }}\u003c/div\u003e
              \u003cdiv class="verification-record"\u003e
                \u003cdiv class="record-label"\u003e{{ $t('adminDomains.addTxtRecord') }}:\u003c/div\u003e
                \u003cdiv class="record-content"\u003e
                  \u003cdiv class="record-item"\u003e
                    \u003cdiv class="record-type"\u003eTXT\u003c/div\u003e
                    \u003cdiv class="record-host"\u003e@\u003c/div\u003e
                    \u003cdiv class="record-value"\u003e{{ selectedDomain.verificationValue }}\u003c/div\u003e
                  \u003c/div\u003e
                  \u003cbutton class="copy-button"
                    @click="copyToClipboard(selectedDomain.verificationValue)"
                    :title="$t('adminDomains.copyValue')"
                  \u003e
                    \u003csvg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\u003e
                      \u003crect x="9" y="9" width="13" height="13" rx="2" ry="2"\u003e\u003c/rect\u003e
                      \u003cpath d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"\u003e\u003c/path\u003e
                    \u003c/svg\u003e
                  \u003c/button\u003e
                \u003c/div\u003e
                \u003cp class="record-note"\u003e{{ $t('adminDomains.dnsPropagationNote') }}\u003c/p\u003e
              \u003c/div\u003e
            \u003c/div\u003e
            \u003cdiv v-else-if="selectedDomain.verificationMethod === 'email'" class="verification-method"\u003e
              \u003cdiv class="method-title"\u003e{{ $t('adminDomains.emailVerification') }}\u003c/div\u003e
              \u003cdiv class="email-verification"\u003e
                \u003cp class="email-note"\u003e{{ $t('adminDomains.emailVerificationNote') }}\u003c/p\u003e
                \u003cdiv class="email-options"\u003e
                  \u003cel-radio-group v-model="selectedVerificationEmail"
                    size="large"
                  \u003e
                    \u003cel-radio
                      v-for="email in domainVerificationEmails"
                      :key="email"
                      :label="email"
                    \u003e{{ email }}\u003c/el-radio\u003e
                  \u003c/el-radio-group\u003e
                \u003c/div\u003e
              \u003c/div\u003e
            \u003c/div\u003e
          \u003c/div\u003e
        \u003c/div\u003e
        \u003cdiv v-else class="verifying-content"\u003e
          \u003cdiv class="verification-spinner"\u003e
            \u003cdiv class="spinner"\u003e\u003c/div\u003e
            \u003cdiv class="spinner-text"\u003e{{ $t('adminDomains.verifying') }}...\u003c/div\u003e
          \u003cdiv class="verification-progress"\u003e
            \u003cel-progress
              :percentage="verificationProgress"
              :status="verificationProgressStatus"
            \u003e\u003c/el-progress\u003e
          \u003c/div\u003e
          \u003cdiv class="verification-steps"\u003e
            \u003cdiv
              v-for="(step, index) in verificationSteps"
              :key="index"
              class="step-item"
              :class="{ 'active': index === verificationCurrentStep, 'completed': index \u003c verificationCurrentStep }"
            \u003e
              \u003cdiv class="step-number"\u003e{{ index + 1 }}\u003c/div\u003e
              \u003cdiv class="step-text"\u003e{{ step }}\u003c/div\u003e
            \u003cdiv
              v-if="index \u003c verificationSteps.length - 1"
              class="step-connector"
              :class="{ 'completed': index + 1 \u003c verificationCurrentStep }"
            \u003e\u003c/div\u003e
          \u003c/ol\u003e
        \u003c/el-dialog\u003e
      \u003c/template\u003e
    \u003c/el-dialog\u003e
  \u003c/div\u003e
\u003c/template\u003e

\u003cscript\u003e
export default {
  name: 'AdminDomains',
  data() {
    return {
      loading: false,
      domains: [
        {
          id: 1,
          name: 'example.com',
          primary: true,
          status: 'active',
          verified: true,
          userCount: 15,
          sslStatus: 'valid',
          sslIssued: '2023-06-15T00:00:00Z',
          sslExpires: '2024-06-14T00:00:00Z',
          createdAt: '2023-06-15T10:30:00Z',
          updatedAt: '2023-07-15T14:20:00Z',
          verificationMethod: 'dns',
          verificationValue: 'email-of-me-verification=abc123def456',
          dnsRecords: {
            mx: 'mail.example.com.',
            spf: 'v=spf1 mx ~all',
            dkim: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQD...',
            dmarc: 'v=DMARC1; p=none'
          }
        },
        {
          id: 2,
          name: 'company.org',
          primary: false,
          status: 'active',
          verified: true,
          userCount: 9,
          sslStatus: 'valid',
          sslIssued: '2023-07-01T00:00:00Z',
          sslExpires: '2024-06-30T00:00:00Z',
          createdAt: '2023-07-01T08:15:00Z',
          updatedAt: '2023-07-10T11:45:00Z',
          verificationMethod: 'dns',
          verificationValue: 'email-of-me-verification=def456ghi789',
          dnsRecords: {
            mx: 'mail.company.org.',
            spf: 'v=spf1 mx ~all',
            dkim: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC...',
            dmarc: 'v=DMARC1; p=none'
          }
        },
        {
          id: 3,
          name: 'test.net',
          primary: false,
          status: 'inactive',
          verified: false,
          userCount: 0,
          sslStatus: 'invalid',
          sslIssued: null,
          sslExpires: null,
          createdAt: '2023-07-12T16:30:00Z',
          updatedAt: '2023-07-12T16:30:00Z',
          verificationMethod: 'dns',
          verificationValue: 'email-of-me-verification=ghi789jkl012',
          dnsRecords: {
            mx: 'mail.test.net.',
            spf: 'v=spf1 mx ~all',
            dkim: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQD...',
            dmarc: 'v=DMARC1; p=none'
          }
        }
      ],
      searchQuery: '',
      selectedDomain: null,
      
      // 添加域名表单
      addDomainDialogVisible: false,
      addDomainForm: {
        name: '',
        setAsPrimary: false
      },
      addDomainRules: {
        name: [
          { required: true, message: this.$t('adminDomains.domainRequired'), trigger: 'blur' },
          { pattern: /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/, message: this.$t('adminDomains.invalidDomain'), trigger: 'blur' }
        ]
      },
      
      // 编辑域名表单
      editDomainDialogVisible: false,
      editingDomainId: null,
      editDomainForm: {
        id: null,
        name: '',
        status: 'active'
      },
      editDomainRules: {
        name: [
          { required: true, message: this.$t('adminDomains.domainRequired'), trigger: 'blur' },
          { pattern: /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/, message: this.$t('adminDomains.invalidDomain'), trigger: 'blur' }
        ]
      },
      
      // 验证域名表单
      verifyDomainDialogVisible: false,
      verifying: false,
      verificationProgress: 0,
      verificationCurrentStep: 0,
      verificationSteps: [
        this.$t('adminDomains.checkingRecords'),
        this.$t('adminDomains.verifyingOwnership'),
        this.$t('adminDomains.issuingSsl'),
        this.$t('adminDomains.completingSetup')
      ],
      verificationProgressStatus: 'info',
      selectedVerificationEmail: '',
      domainVerificationEmails: []
    }
  },
  computed: {
    filteredDomains() {
      let result = [...this.domains]
      
      // 搜索过滤
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        result = result.filter(domain =\u003e 
          domain.name.toLowerCase().includes(query)
        )
      }
      
      return result
    },
    sslStatusClass() {
      if (!this.selectedDomain) return ''
      
      switch (this.selectedDomain.sslStatus) {
        case 'valid':
          return 'valid'
        case 'expired':
          return 'expired'
        default:
          return 'invalid'
      }
    },
    sslStatusText() {
      if (!this.selectedDomain) return ''
      
      switch (this.selectedDomain.sslStatus) {
        case 'valid':
          return this.$t('adminDomains.sslValid')
        case 'expired':
          return this.$t('adminDomains.sslExpired')
        default:
          return this.$t('adminDomains.sslInvalid')
      }
    },
    daysUntilExpiration() {
      if (!this.selectedDomain || !this.selectedDomain.sslExpires) return 0
      
      const now = new Date()
      const expires = new Date(this.selectedDomain.sslExpires)
      const diffTime = expires - now
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      
      return diffDays \u003e 0 ? diffDays : 0
    },
    activeCollapseNames() {
      return ['alidns'] // 默认展开阿里云DNS的说明
    }
  },
  mounted() {
    this.loadDomains()
  },
  methods: {
    loadDomains() {
      this.loading = true
      // 在实际项目中，这里会调用API获取域名数据
      setTimeout(() =\u003e {
        // 模拟API响应延迟
        this.loading = false
      }, 500)
    },
    formatDate(timestamp) {
      if (!timestamp) return '-'
      
      const date = new Date(timestamp)
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      })
    },
    
    // 搜索
    handleSearch() {
      // 搜索逻辑已在computed中处理
    },
    
    // 选择域名
    selectDomain(domain) {
      this.selectedDomain = domain
    },
    
    // 添加域名
    showAddDomainDialog() {
      this.addDomainForm = {
        name: '',
        setAsPrimary: this.domains.length === 0 // 如果没有域名，则默认设为主域名
      }
      this.addDomainDialogVisible = true
    },
    handleCloseAddDialog() {
      this.addDomainDialogVisible = false
      if (this.$refs.addDomainForm) {
        this.$refs.addDomainForm.resetFields()
      }
    },
    submitAddDomain() {
      this.$refs.addDomainForm.validate((valid) =\u003e {
        if (valid) {
          // 检查域名是否已存在
          const domainExists = this.domains.some(d =\u003e d.name.toLowerCase() === this.addDomainForm.name.toLowerCase())
          if (domainExists) {
            this.$message.error(this.$t('adminDomains.domainExists'))
            return
          }
          
          this.loading = true
          
          // 在实际项目中，这里会调用API添加域名
          setTimeout(() =\u003e {
            const now = new Date().toISOString()
            const newDomain = {
              id: Date.now(),
              name: this.addDomainForm.name,
              primary: this.addDomainForm.setAsPrimary || this.domains.length === 0,
              status: 'inactive',
              verified: false,
              userCount: 0,
              sslStatus: 'invalid',
              sslIssued: null,
              sslExpires: null,
              createdAt: now,
              updatedAt: now,
              verificationMethod: 'dns',
              verificationValue: `email-of-me-verification=${Math.random().toString(36).substring(2, 15)}`,
              dnsRecords: {
                mx: `mail.${this.addDomainForm.name}.`,
                spf: 'v=spf1 mx ~all',
                dkim: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQD...',
                dmarc: 'v=DMARC1; p=none'
              }
            }
            
            // 如果设置为主要域名，更新其他域名的primary属性
            if (newDomain.primary && this.domains.length \u003e 0) {
              this.domains.forEach(domain =\u003e {
                domain.primary = false
              })
            }
            
            this.domains.push(newDomain)
            this.addDomainDialogVisible = false
            this.loading = false
            this.$message.success(this.$t('adminDomains.domainAdded'))
          }, 1000)
        }
      })
    },
    
    // 编辑域名
    editDomain(domain) {
      this.editingDomainId = domain.id
      this.editDomainForm = {
        id: domain.id,
        name: domain.name,
        status: domain.status
      }
      this.editDomainDialogVisible = true
    },
    handleCloseEditDialog() {
      this.editingDomainId = null
      this.editDomainDialogVisible = false
      if (this.$refs.editDomainForm) {
        this.$refs.editDomainForm.resetFields()
      }
    },
    submitEditDomain() {
      this.$refs.editDomainForm.validate((valid) =\u003e {
        if (valid) {
          this.loading = true
          
          // 在实际项目中，这里会调用API更新域名
          setTimeout(() =\u003e {
            const index = this.domains.findIndex(d =\u003e d.id === this.editingDomainId)
            if (index !== -1) {
              this.domains[index] = {
                ...this.domains[index],
                name: this.editDomainForm.name,
                status: this.editDomainForm.status,
                updatedAt: new Date().toISOString()
              }
              
              // 如果更新了当前选中的域名，也更新选中状态
              if (this.selectedDomain && this.selectedDomain.id === this.editingDomainId) {
                this.selectedDomain = this.domains[index]
              }
            }
            
            this.handleCloseEditDialog()
            this.loading = false
            this.$message.success(this.$t('adminDomains.domainUpdated'))
          }, 1000)
        }
      })
    },
    
    // 删除域名
    deleteDomain(domain) {
      if (domain.primary) {
        this.$message.warning(this.$t('adminDomains.cannotDeletePrimary'))
        return
      }
      
      this.$confirm(
        this.$t('adminDomains.deleteConfirmation', { domain: domain.name }),
        this.$t('adminDomains.deleteDomain'),
        {
          confirmButtonText: this.$t('adminDomains.confirm'),
          cancelButtonText: this.$t('adminDomains.cancel'),
          type: 'warning'
        }
      ).then(() =\u003e {
        this.loading = true
        
        // 在实际项目中，这里会调用API删除域名
        setTimeout(() =\u003e {
          const index = this.domains.findIndex(d =\u003e d.id === domain.id)
          if (index !== -1) {
            this.domains.splice(index, 1)
          }
          
          // 如果删除的是当前选中的域名，清除选中状态
          if (this.selectedDomain && this.selectedDomain.id === domain.id) {
            this.selectedDomain = null
          }
          
          this.loading = false
          this.$message.success(this.$t('adminDomains.domainDeleted'))
        }, 1000)
      }).catch(() =\u003e {
        // 用户取消删除
      })
    },
    
    // 设置为主域名
    setAsPrimary(domain) {
      this.$confirm(
        this.$t('adminDomains.setPrimaryConfirmation', { domain: domain.name }),
        this.$t('adminDomains.setAsPrimary'),
        {
          confirmButtonText: this.$t('adminDomains.confirm'),
          cancelButtonText: this.$t('adminDomains.cancel'),
          type: 'info'
        }
      ).then(() =\u003e {
        this.loading = true
        
        // 在实际项目中，这里会调用API设置主域名
        setTimeout(() =\u003e {
          this.domains.forEach(d =\u003e {
            d.primary = d.id === domain.id
          })
          
          // 更新选中的域名
          if (this.selectedDomain && this.selectedDomain.id === domain.id) {
            this.selectedDomain.primary = true
          }
          
          this.loading = false
          this.$message.success(this.$t('adminDomains.primarySet'))
        }, 500)
      }).catch(() =\u003e {
        // 用户取消操作
      })
    },
    
    // 验证域名
    showVerifyDomainDialog() {
      if (!this.selectedDomain) return
      
      // 准备域名验证邮箱列表
      this.domainVerificationEmails = [
        `admin@${this.selectedDomain.name}`,
        `administrator@${this.selectedDomain.name}`,
        `hostmaster@${this.selectedDomain.name}`,
        `postmaster@${this.selectedDomain.name}`,
        `webmaster@${this.selectedDomain.name}`
      ]
      this.selectedVerificationEmail = this.domainVerificationEmails[0]
      
      this.verifyDomainDialogVisible = true
    },
    handleCloseVerifyDialog() {
      this.verifyDomainDialogVisible = false
      this.verifying = false
      this.verificationProgress = 0
      this.verificationCurrentStep = 0
      this.verificationProgressStatus = 'info'
    },
    startVerification() {
      this.verifying = true
      this.verificationProgress = 0
      this.verificationCurrentStep = 0
      this.verificationProgressStatus = 'info'
      
      // 模拟验证过程
      this.simulateVerificationProcess()
    },
    simulateVerificationProcess() {
      // 模拟验证步骤的延时执行
      const stepDelay = 2000
      
      // 第一步：检查DNS记录
      setTimeout(() =\u003e {
        this.verificationProgress = 25
        this.verificationCurrentStep = 1
        
        // 第二步：验证域名所有权
        setTimeout(() =\u003e {
          this.verificationProgress = 50
          this.verificationCurrentStep = 2
          
          // 第三步：申请SSL证书
          setTimeout(() =\u003e {
            this.verificationProgress = 75
            this.verificationCurrentStep = 3
            
            // 第四步：完成设置
            setTimeout(() =\u003e {
              this.verificationProgress = 100
              this.verificationProgressStatus = 'success'
              
              // 更新域名状态
              setTimeout(() =\u003e {
                const index = this.domains.findIndex(d =\u003e d.id === this.selectedDomain.id)
                if (index !== -1) {
                  const now = new Date()
                  const expires = new Date()
                  expires.setDate(now.getDate() + 365) // 一年后过期
                  
                  this.domains[index] = {
                    ...this.domains[index],
                    verified: true,
                    status: 'active',
                    sslStatus: 'valid',
                    sslIssued: now.toISOString(),
                    sslExpires: expires.toISOString(),
                    updatedAt: now.toISOString()
                  }
                  
                  // 更新选中的域名
                  if (this.selectedDomain.id === this.domains[index].id) {
                    this.selectedDomain = this.domains[index]
                  }
                }
                
                this.$message.success(this.$t('adminDomains.domainVerified'))
                this.verifyDomainDialogVisible = false
                this.verifying = false
              }, 1000)
            }, stepDelay)
          }, stepDelay)
        }, stepDelay)
      }, stepDelay)
    },
    
    // 复制到剪贴板
    copyToClipboard(text) {
      // 在实际项目中，这里会使用clipboard.js或浏览器API实现复制功能
      console.log('复制到剪贴板:', text)
      this.$message.success(this.$t('adminDomains.copiedToClipboard'))
    },
    
    // 申请或续期SSL证书
    requestOrRenewSSL() {
      this.$confirm(
        this.$t('adminDomains.sslConfirmation'),
        this.$t('adminDomains.requestSsl'),
        {
          confirmButtonText: this.$t('adminDomains.confirm'),
          cancelButtonText: this.$t('adminDomains.cancel'),
          type: 'info'
        }
      ).then(() =\u003e {
        this.loading = true
        
        // 在实际项目中，这里会调用API申请或续期SSL证书
        setTimeout(() =\u003e {
          const index = this.domains.findIndex(d =\u003e d.id === this.selectedDomain.id)
          if (index !== -1) {
            const now = new Date()
            const expires = new Date()
            expires.setDate(now.getDate() + 365) // 一年后过期
            
            this.domains[index] = {
              ...this.domains[index],
              sslStatus: 'valid',
              sslIssued: now.toISOString(),
              sslExpires: expires.toISOString(),
              updatedAt: now.toISOString()
            }
            
            // 更新选中的域名
            if (this.selectedDomain.id === this.domains[index].id) {
              this.selectedDomain = this.domains[index]
            }
          }
          
          this.loading = false
          this.$message.success(this.$t('adminDomains.sslSuccess'))
        }, 2000)
      }).catch(() =\u003e {
        // 用户取消操作
      })
    },
    
    // 重新生成DNS记录
    regenerateDnsRecords() {
      this.$confirm(
        this.$t('adminDomains.regenerateDnsConfirmation'),
        this.$t('adminDomains.regenerateDns'),
        {
          confirmButtonText: this.$t('adminDomains.confirm'),
          cancelButtonText: this.$t('adminDomains.cancel'),
          type: 'info'
        }
      ).then(() =\u003e {
        this.loading = true
        
        // 在实际项目中，这里会调用API重新生成DNS记录
        setTimeout(() =\u003e {
          const index = this.domains.findIndex(d =\u003e d.id === this.selectedDomain.id)
          if (index !== -1) {
            this.domains[index] = {
              ...this.domains[index],
              dnsRecords: {
                mx: `mail.${this.selectedDomain.name}.`,
                spf: 'v=spf1 mx ~all',
                dkim: 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQD...',
                dmarc: 'v=DMARC1; p=none'
              },
              updatedAt: new Date().toISOString()
            }
            
            // 更新选中的域名
            if (this.selectedDomain.id === this.domains[index].id) {
              this.selectedDomain = this.domains[index]
            }
          }
          
          this.loading = false
          this.$message.success(this.$t('adminDomains.dnsRegenerated'))
        }, 1000)
      }).catch(() =\u003e {
        // 用户取消操作
      })
    }
  }
}
\u003c/script\u003e

\u003cstyle scoped\u003e
.admin-domains {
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
  font-size: 2rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.page-subtitle {
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
}

/* 工具栏样式 */
.domains-toolbar {
  background: #ffffff;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.toolbar-left {
  display: flex;
  gap: 0.75rem;
}

.toolbar-right {
  display: flex;
  gap: 1rem;
}

.search-filter {
  min-width: 300px;
}

/* 域名列表样式 */
.domains-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 1.5rem;
}

.domains-list {
  background: #ffffff;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.no-domains {
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;
}

.no-domains svg {
  opacity: 0.6;
  margin-bottom: 1.5rem;
}

.no-domains h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.25rem;
  font-weight: 500;
  color: #4b5563;
}

.no-domains p {
  margin: 0;
  font-size: 1rem;
}

.domain-cards {
  display: grid;
  gap: 1rem;
}

.domain-card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1.25rem;
  cursor: pointer;
  transition: all 0.2s ease;
  background-color: #ffffff;
}

.domain-card:hover {
  border-color: #93c5fd;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transform: translateY(-1px);
}

.domain-card.primary-domain {
  border-color: #3b82f6;
  background-color: #eff6ff;
}

.domain-card.active-domain {
  border-color: #10b981;
}

.domain-card.inactive-domain {
  border-color: #e5e7eb;
  opacity: 0.8;
}

.domain-card.selected-domain {
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

/* 域名卡片头部 */
.domain-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.domain-name-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.domain-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
}

.primary-badge {
  background-color: #3b82f6;
  color: #ffffff;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-weight: 500;
}

.domain-status {
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
}

.domain-status.active {
  background-color: #dcfce7;
  color: #166534;
}

.domain-status.inactive {
  background-color: #f3f4f6;
  color: #6b7280;
}

/* 域名卡片主体 */
.domain-card-body {
  margin-bottom: 1rem;
}

.domain-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}

.stat-item {
  text-align: center;
}

.stat-label {
  font-size: 0.75rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.stat-value {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
}

.stat-value.verified {
  color: #10b981;
}

.stat-value.not-verified {
  color: #ef4444;
}

/* DNS 状态 */
.dns-status {
  border-top: 1px solid #e5e7eb;
  padding-top: 1rem;
}

.dns-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin: 0 0 0.5rem 0;
}

.dns-records {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.dns-record {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  border-radius: 4px;
  background-color: #f9fafb;
  font-size: 0.875rem;
}

.dns-record.verified {
  background-color: #dcfce7;
}

.dns-record.not-verified {
  background-color: #fee2e2;
}

.record-type {
  font-weight: 600;
  color: #374151;
  min-width: 60px;
}

.record-value {
  flex: 1;
  color: #4b5563;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 0 0.5rem;
}

.record-status {
  display: flex;
  align-items: center;
}

.status-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.status-icon.verified {
  background-color: #10b981;
  color: white;
}

.status-icon.not-verified {
  background-color: #ef4444;
  color: white;
}

/* 域名卡片底部 */
.domain-card-footer {
  border-top: 1px solid #e5e7eb;
  padding-top: 1rem;
}

.domain-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.action-button {
  padding: 0.375rem 0.75rem;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-button.primary {
  background-color: #3b82f6;
  color: white;
}

.action-button.primary:hover:not(:disabled) {
  background-color: #2563eb;
}

.action-button.edit {
  background-color: #f59e0b;
  color: white;
}

.action-button.edit:hover:not(:disabled) {
  background-color: #d97706;
}

.action-button.delete {
  background-color: #ef4444;
  color: white;
}

.action-button.delete:hover:not(:disabled) {
  background-color: #dc2626;
}

/* 域名详情面板 */
.domain-details-panel {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  height: fit-content;
  position: sticky;
  top: 1rem;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem;
  border-bottom: 1px solid #e5e7eb;
}

.panel-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.close-panel {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  color: #6b7280;
  transition: all 0.2s ease;
}

.close-panel:hover {
  background-color: #f3f4f6;
  color: #374151;
}

.panel-body {
  padding: 1.25rem;
}

.detail-section {
  margin-bottom: 1.5rem;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 1rem;
  font-weight: 600;
  color: #374151;
  margin: 0 0 1rem 0;
}

/* 信息网格 */
.info-grid {
  display: grid;
  gap: 0.75rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f3f4f6;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 0.875rem;
  color: #6b7280;
}

.info-value {
  font-size: 0.875rem;
  font-weight: 500;
  color: #1f2937;
}

.info-value.yes {
  color: #10b981;
}

.info-value.no {
  color: #6b7280;
}

.info-value.active {
  color: #166534;
  background-color: #dcfce7;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

.info-value.inactive {
  color: #6b7280;
  background-color: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

/* DNS 配置 */
.dns-instructions {
  font-size: 0.875rem;
  line-height: 1.5;
}

.dns-instructions p {
  color: #4b5563;
  margin: 0 0 1rem 0;
}

.dns-provider-instruction ol {
  padding-left: 1.5rem;
  margin: 0;
}

.dns-provider-instruction li {
  margin-bottom: 0.75rem;
  color: #4b5563;
}

.dns-records-list {
  margin: 0.75rem 0;
  padding: 0.75rem;
  background-color: #f9fafb;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.record-item:last-child {
  border-bottom: none;
}

.record-detail {
  flex: 1;
  color: #374151;
  font-family: monospace;
  font-size: 0.875rem;
}

.copy-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  color: #6b7280;
  transition: all 0.2s ease;
}

.copy-button:hover {
  background-color: #e5e7eb;
  color: #374151;
}

.record-note {
  font-size: 0.75rem;
  color: #6b7280;
  margin: 0.5rem 0 0 0;
  font-style: italic;
}

/* SSL 信息 */
.ssl-info {
  font-size: 0.875rem;
}

.ssl-status {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
}

.ssl-status.valid {
  background-color: #dcfce7;
  color: #166534;
}

.ssl-status.expired {
  background-color: #fee2e2;
  color: #991b1b;
}

.ssl-status.invalid {
  background-color: #fef3c7;
  color: #92400e;
}

.status-text {
  font-weight: 500;
}

.ssl-dates {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.date-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
}

.date-label {
  color: #6b7280;
}

.date-value {
  font-weight: 500;
  color: #374151;
}

.days-left {
  font-size: 0.75rem;
  color: #6b7280;
}

/* 操作按钮组 */
.action-buttons {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 1rem;
}

/* 验证域名内容 */
.verify-domain-content {
  font-size: 0.875rem;
  line-height: 1.5;
}

.verify-instruction {
  color: #4b5563;
  margin: 0 0 1.5rem 0;
}

.verification-details .domain-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem 0;
}

.verification-method {
  margin-bottom: 1.5rem;
}

.method-title {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.75rem;
}

.verification-record {
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 1rem;
}

.record-host {
  font-weight: 600;
  color: #374151;
  min-width: 30px;
}

.email-verification .email-note {
  color: #6b7280;
  margin-bottom: 1rem;
}

.email-options {
  max-height: 200px;
  overflow-y: auto;
}

.email-options .el-radio {
  display: block;
  margin-bottom: 0.5rem;
}

/* 验证进度 */
.verifying-content {
  padding: 1rem 0;
}

.verification-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 1s infinite linear;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.spinner-text {
  color: #4b5563;
  font-size: 0.875rem;
}

.verification-progress {
  margin-bottom: 2rem;
}

.verification-steps {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.step-number {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #e5e7eb;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  flex-shrink: 0;
}

.step-item.active .step-number {
  background-color: #3b82f6;
  color: white;
}

.step-item.completed .step-number {
  background-color: #10b981;
  color: white;
}

.step-text {
  color: #6b7280;
  font-size: 0.875rem;
}

.step-item.active .step-text,
.step-item.completed .step-text {
  color: #374151;
  font-weight: 500;
}

.step-connector {
  width: 2px;
  background-color: #e5e7eb;
  margin: 0 auto;
  height: 16px;
}

.step-connector.completed {
  background-color: #10b981;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .domains-content {
    grid-template-columns: 1fr;
  }
  
  .domain-details-panel {
    position: static;
  }
}

@media (max-width: 768px) {
  .domains-toolbar {
    flex-direction: column;
    gap: 1rem;
  }
  
  .toolbar-left,
  .toolbar-right {
    width: 100%;
    justify-content: center;
  }
  
  .search-filter {
    min-width: auto;
    width: 100%;
  }
  
  .domain-stats {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .info-grid {
    gap: 0.5rem;
  }
  
  .info-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .el-button--small {
    width: 100%;
  }
}