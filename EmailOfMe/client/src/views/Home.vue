<template>
  <div class="home-container">
    <header class="home-header">
      <div class="container">
        <div class="logo">
          <h1>{{ $t('common.title') }}</h1>
        </div>
        <nav class="main-nav">
          <router-link to="/login">{{ $t('common.login') }}</router-link>
          <router-link to="/register">{{ $t('common.register') }}</router-link>
        </nav>
      </div>
    </header>

    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h2>{{ $t('home.welcome') }}</h2>
          <p>{{ $t('home.description') }}</p>
          <div class="hero-actions">
            <router-link to="/setup/guide" class="btn btn-primary">{{ $t('home.startNow') }}</router-link>
            <a href="#features" class="btn btn-secondary">{{ $t('home.learnMore') }}</a>
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="features-section">
      <div class="container">
        <h3>{{ $t('home.features') }}</h3>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <h4>{{ $t('setupGuide.title') }}</h4>
            <p>{{ $t('setupGuide.domain.description') }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6" y2="6"></line>
                <line x1="6" y1="18" x2="6" y2="18"></line>
              </svg>
            </div>
            <h4>{{ $t('serverDeploy.title') }}</h4>
            <p>{{ $t('serverDeploy.deploying') }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h4>{{ $t('account.management') }}</h4>
            <p>{{ $t('account.addAccount') }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <h4>{{ $t('emailClient.inbox') }}</h4>
            <p>{{ $t('emailClient.compose') }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h4>{{ $t('security.settings') }}</h4>
            <p>{{ $t('security.spamFilter') }}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h4>{{ $t('settings.backupSettings') }}</h4>
            <p>{{ $t('settings.autoBackup') }}</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="home-footer">
      <div class="container">
        <p>&copy; {{ new Date().getFullYear() }} {{ $t('common.title') }}. All rights reserved.</p>
        <div class="footer-links">
          <router-link to="/help">Help</router-link>
          <router-link to="/about">About</router-link>
          <router-link to="/privacy">Privacy</router-link>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {}
  },
  mounted() {
    // 可以在这里添加页面加载时的初始化逻辑
  }
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.home-header {
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1rem 0;
}

.home-header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.logo h1 {
  margin: 0;
  font-size: 1.5rem;
  color: #2c3e50;
}

.main-nav a {
  margin-left: 1.5rem;
  color: #34495e;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.main-nav a:hover {
  color: #3498db;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
}

.hero-section .container {
  max-width: 800px;
  margin: 0 auto;
}

.hero-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-actions .btn {
  padding: 0.75rem 2rem;
  border-radius: 4px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
  margin: 0 0.5rem;
}

.btn-primary {
  background-color: #fff;
  color: #667eea;
  border: 2px solid #fff;
}

.btn-primary:hover {
  background-color: transparent;
  color: #fff;
}

.btn-secondary {
  background-color: transparent;
  color: #fff;
  border: 2px solid #fff;
}

.btn-secondary:hover {
  background-color: #fff;
  color: #667eea;
}

.features-section {
  padding: 5rem 0;
  background-color: #f9f9f9;
}

.features-section .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.features-section h3 {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: #2c3e50;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background-color: #fff;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  text-align: center;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.feature-icon {
  color: #667eea;
  margin-bottom: 1.5rem;
}

.feature-card h4 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.feature-card p {
  color: #636e72;
  line-height: 1.6;
}

.home-footer {
  background-color: #2c3e50;
  color: #ecf0f1;
  padding: 2rem 0;
  margin-top: auto;
}

.home-footer .container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-links a {
  color: #bdc3c7;
  text-decoration: none;
  margin-left: 1.5rem;
  transition: color 0.3s;
}

.footer-links a:hover {
  color: #ecf0f1;
}

@media (max-width: 768px) {
  .home-header .container {
    flex-direction: column;
  }
  
  .logo h1 {
    margin-bottom: 1rem;
  }
  
  .hero-content h2 {
    font-size: 2rem;
  }
  
  .hero-actions .btn {
    display: block;
    margin: 0.5rem auto;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .home-footer .container {
    flex-direction: column;
  }
  
  .footer-links {
    margin-top: 1rem;
  }
  
  .footer-links a {
    margin: 0 0.5rem;
  }
}
</style>