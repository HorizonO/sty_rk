const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

// 导入路由
const taskRoutes = require('./routes/tasks');
const errorRoutes = require('./routes/errors');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 数据库连接
mongoose.connect('mongodb://localhost:27017/study-plan', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected successfully');
}).catch((error) => {
  console.error('MongoDB connection error:', error);
});

// 路由
app.use('/api/tasks', taskRoutes);
app.use('/api/errors', errorRoutes);

// 健康检查
app.get('/', (req, res) => {
  res.json({ message: 'Study Plan Backend API is running' });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;