const express = require('express');
const router = express.Router();

// 导入各模块路由
const authRoutes = require('./authRoutes');
const domainRoutes = require('./domainRoutes');
const serverRoutes = require('./serverRoutes');
const emailRoutes = require('./emailRoutes');
const adminRoutes = require('./adminRoutes');

// 使用路由中间件
router.use('/auth', authRoutes);
router.use('/domains', domainRoutes);
router.use('/servers', serverRoutes);
router.use('/emails', emailRoutes);
router.use('/admin', adminRoutes);

// 健康检查路由
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: '服务运行正常' });
});

module.exports = router;