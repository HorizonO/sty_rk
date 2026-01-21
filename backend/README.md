# 后台管理系统架构设计

## 功能需求分析

根据前端页面 `stu_rk.html` 的功能需求，后台管理系统需要实现以下功能：

### 1. 学习计划管理
- 管理四个学习阶段（基础夯实期、强化提升期、真题实战期、冲刺备考期）
- 每个阶段包含多个学习日计划
- 每个学习日计划包含晚上学习内容和碎片化时间学习内容
- 学习计划的完成状态管理（已完成/未完成）

### 2. 错题本管理
- 按章节分类错题
- 添加新错题
- 编辑现有错题
- 删除错题
- 显示错题列表

### 3. 数据持久化
- 存储学习计划和错题本数据
- 提供 API 接口与前端交互

## 技术栈选择

- **后端框架**：Node.js + Express.js
- **数据库**：MongoDB
- **认证**：JWT (JSON Web Token)
- **前端框架**：Vue.js + Element UI
- **构建工具**：Vite

## 系统架构

### 1. 后端 API 服务
- 处理前端的请求，进行数据操作
- 提供 RESTful API 接口
- 实现数据验证和错误处理

### 2. 数据库
- 存储学习计划和错题本数据
- 设计合理的数据模型

### 3. 后台管理界面
- 提供可视化的管理功能
- 支持学习计划和错题本的编辑

## 数据模型设计

### 1. Task 模型（学习计划任务）
```javascript
{
  id: String,           // 任务ID
  title: String,        // 任务标题（如"2月1日（周四）"）
  content: String,      // 任务内容（HTML格式）
  status: String,       // 状态（"completed"或"pending"）
  phase: String,        // 所属阶段（如"phase1"）
  createdAt: Date,      // 创建时间
  updatedAt: Date       // 更新时间
}
```

### 2. Error 模型（错题）
```javascript
{
  id: String,           // 错题ID
  chapter: String,      // 所属章节
  content: String,      // 错题内容（包含题目、错误答案、正确答案、错误原因）
  createdAt: Date,      // 创建时间
  updatedAt: Date       // 更新时间
}
```

## API 设计

### 1. 任务管理 API
- `GET /api/tasks` - 获取所有任务
- `POST /api/tasks` - 创建新任务
- `PUT /api/tasks/:id` - 更新任务
- `DELETE /api/tasks/:id` - 删除任务

### 2. 错题管理 API
- `GET /api/errors` - 获取所有错题
- `POST /api/errors` - 创建新错题
- `PUT /api/errors/:id` - 更新错题
- `DELETE /api/errors/:id` - 删除错题

## 后台管理界面设计

### 1. 登录页面
- 用户名和密码登录
- JWT token 认证

### 2. 学习计划管理页面
- 阶段列表展示
- 任务列表展示
- 任务添加、编辑、删除功能
- 任务状态更新功能

### 3. 错题本管理页面
- 错题列表展示
- 按章节筛选功能
- 错题添加、编辑、删除功能

## 部署方案

- 后端服务部署到云服务器或使用 Serverless 架构
- 前端静态文件部署到 GitHub Pages 或 Vercel
- 数据库使用 MongoDB Atlas 或其他云数据库服务

## 开发计划

1. 搭建后端项目结构
2. 实现数据库连接和模型设计
3. 实现 API 接口
4. 搭建后台管理前端项目
5. 实现后台管理界面功能
6. 测试前后台功能
7. 部署项目
