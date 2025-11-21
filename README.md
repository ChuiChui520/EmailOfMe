# EmailOfMe - 一键搭建邮件服务器与域名邮箱平台

## 项目概述

EmailOfMe 是一个可视化平台，旨在帮助无技术背景的用户通过简单操作快速拥有专属域名邮箱系统，无需专业服务器配置、代码编写或网络协议知识。

## 目标用户

- **个人用户**：需要个性化域名邮箱（如 name@own-domain.com），追求隐私安全、无第三方平台限制
- **小微企业 / 创业团队**：无需付费企业邮箱套餐，希望低成本搭建专属邮局，管理团队成员邮箱账户
- **自媒体 / 独立开发者**：需要品牌化域名邮箱提升专业度，无需复杂技术部署

## 核心功能

### 1. 前置准备引导

- 域名可用性检测（支持已备案/未备案域名）
- 服务器配置推荐（内存、带宽、操作系统兼容性）
- 服务器环境预检（端口检测、防火墙配置检查）
- 可视化域名解析教程（A/MX/SPF/DKIM记录配置）

### 2. 一键搭建核心

- 可视化配置界面（无命令行操作）
- 自动化部署（兼容主流邮件服务器组件）
- SSL证书自动申请与续期
- 部署状态实时反馈与异常提示

### 3. 邮局管理

- 管理员控制台（服务器状态总览）
- 账户管理（创建/删除/修改用户邮箱账户）
- 域名管理（绑定多域名，管理DNS记录）
- 安全设置（SMTP认证、IP黑白名单、日志审计）

### 4. 域名邮箱使用

- 基础邮件功能（发送/接收文本、附件邮件）
- 邮件管理（搜索、批量操作、自定义文件夹）
- 第三方客户端兼容（提供POP3/IMAP/SMTP配置）
- 反垃圾邮件功能（关键词过滤、黑名单设置）

### 5. 安全与稳定性

- 数据安全（加密存储、定期备份）
- 通信安全（SSL/TLS加密传输）
- 服务器监控与告警
- 防滥用措施（日发送量限制）

## 技术栈

### 前端

- Vue.js 3.x
- Element Plus 组件库
- Vue i18n 国际化支持
- Axios 网络请求
- Vue Router 路由管理

### 后端

- Node.js
- Express.js
- MongoDB/MySQL 数据库
- Socket.io 实时通信

### 邮件服务器组件

- Postfix (SMTP服务)
- Dovecot (IMAP/POP3服务)
- SpamAssassin (垃圾邮件过滤)
- ClamAV (病毒扫描)

## 安装说明

### 系统要求

- **硬件**：
  - 最低：2GB内存，20GB存储，1核CPU
  - 推荐：4GB内存，50GB存储，2核CPU

- **操作系统**：
  - Linux: Ubuntu 20.04+/Debian 10+/CentOS 8+
  - Windows Server 2019+

### 快速安装

1. 克隆仓库

```bash
git clone https://github.com/emailofme/emailofme.git
cd emailofme
```

2. 安装依赖

```bash
# 前端依赖
cd client
npm install

# 后端依赖
cd ../server
npm install
```

3. 配置环境变量

创建 `.env` 文件：

```
# 数据库连接信息
DB_HOST=localhost
DB_PORT=27017
DB_NAME=emailofme
DB_USER=admin
DB_PASSWORD=password

# 应用配置
PORT=3000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key

# 邮件配置
SMTP_HOST=localhost
SMTP_PORT=25
ADMIN_EMAIL=admin@example.com
```

4. 启动应用

```bash
# 启动后端
cd server
npm start

# 启动前端开发服务器
cd ../client
npm run serve
```

## 部署说明

### Docker部署（推荐）

```bash
docker-compose up -d
```

### 生产环境部署

1. 构建前端

```bash
cd client
npm run build
```

2. 使用PM2管理后端进程

```bash
cd ../server
npm install -g pm2
pm run build
pm start:prod
```

3. 配置Nginx反向代理

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    # 重定向HTTP到HTTPS
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name your-domain.com;
    
    # SSL配置
    ssl_certificate /path/to/ssl/cert.pem;
    ssl_certificate_key /path/to/ssl/key.pem;
    
    # 静态文件
    location / {
        root /path/to/client/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    # API代理
    location /api {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 使用指南

### 1. 首次配置

1. 访问平台首页：`https://your-domain.com`
2. 点击「开始搭建」按钮
3. 按照引导完成：
   - 域名准备与可用性检测
   - 服务器连接配置
   - DNS记录设置
4. 设置管理员账户信息
5. 等待自动部署完成

### 2. 管理邮箱账户

1. 登录管理员账户
2. 导航至「账户管理」
3. 点击「创建新账户」
4. 设置邮箱地址、密码和存储限制
5. 点击「确定」完成创建

### 3. 配置域名

1. 登录管理员账户
2. 导航至「域名管理」
3. 点击「添加新域名」
4. 输入域名并验证所有权
5. 按照指引完成DNS记录配置

### 4. 邮箱使用

#### Web端使用

1. 访问平台首页
2. 使用完整邮箱地址和密码登录
3. 使用邮件管理界面进行收发邮件操作

#### 第三方客户端配置

**Outlook配置：**

- 账户类型：IMAP
- 服务器：mail.your-domain.com
- IMAP端口：993，加密方式：SSL/TLS
- SMTP端口：465，加密方式：SSL/TLS
- 用户名：完整邮箱地址
- 密码：您的邮箱密码

**手机邮件应用配置：**

- 请参考各应用官方文档，使用上述相同的服务器配置

## 常见问题解答

### 1. 邮件发送失败怎么办？

- 检查域名DNS记录是否正确配置
- 验证SPF/DKIM记录是否生效
- 查看服务器防火墙是否开放所需端口
- 检查邮件服务器日志获取详细错误信息

### 2. 如何提高邮件送达率？

- 正确配置SPF、DKIM和DMARC记录
- 避免发送垃圾邮件特征的内容
- 定期清理无效邮箱地址
- 监控域名和IP的声誉

### 3. 忘记管理员密码如何重置？

- 通过服务器命令行执行重置脚本
- 参考详细文档中的「管理员密码重置」部分

### 4. 服务器存储空间不足怎么办？

- 增加服务器磁盘空间
- 清理旧邮件和日志文件
- 启用邮件归档功能
- 考虑配置外部存储

## 安全最佳实践

1. **定期更新**：保持系统和组件的最新版本
2. **强密码策略**：强制用户使用强密码
3. **防火墙配置**：仅开放必要端口
4. **定期备份**：配置自动备份策略
5. **监控系统**：启用告警功能及时发现异常

## 贡献指南

欢迎对EmailOfMe项目进行贡献！请按照以下步骤：

1. Fork本仓库
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开Pull Request



## 联系方式


- 作者：chuichui
- 邮箱：chuiblowlookworld@gmail.com

---
