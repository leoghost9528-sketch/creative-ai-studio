# 创意AI工作室 - 完整设置指南

这是一个集成了前后端的AI创作助手应用，使用React前端、Express后端和Supabase数据库。

## 📋 目录

- [技术栈](#技术栈)
- [前置要求](#前置要求)
- [Supabase设置](#supabase设置)
- [本地开发设置](#本地开发设置)
- [运行应用](#运行应用)
- [API文档](#api文档)
- [数据库结构](#数据库结构)
- [部署](#部署)

## 🛠 技术栈

### 前端
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Motion (Framer Motion)
- Lucide React (图标)

### 后端
- Node.js
- Express
- TypeScript
- Supabase (PostgreSQL数据库)

### AI集成
- Google Gemini API (可选)

## 📦 前置要求

- Node.js 18+ 
- npm 或 yarn
- Supabase账号 (免费版即可)
- Google Gemini API密钥 (可选，用于AI功能)

## 🗄️ Supabase设置

### 1. 创建Supabase项目

1. 访问 [https://supabase.com](https://supabase.com)
2. 注册/登录账号
3. 点击 "New Project"
4. 填写项目信息：
   - 项目名称：creative-ai-studio
   - 数据库密码：设置一个强密码
   - 区域：选择离你最近的区域
5. 等待项目创建完成（约2分钟）

### 2. 获取API密钥

1. 在项目仪表板，点击左侧 "Settings" → "API"
2. 复制以下信息：
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: 用于前端
   - **service_role key**: 用于后端（保密！）

### 3. 初始化数据库

1. 在Supabase仪表板，点击左侧 "SQL Editor"
2. 点击 "New Query"
3. 复制 `supabase/schema.sql` 文件的全部内容
4. 粘贴到SQL编辑器
5. 点击 "Run" 执行SQL脚本
6. 确认所有表和数据都已创建成功

### 4. 验证数据库

在 "Table Editor" 中应该能看到以下表：
- `users` - 用户信息
- `projects` - 项目数据
- `chat_messages` - 聊天消息
- `analytics` - 分析数据
- `insights` - AI洞察

## 💻 本地开发设置

### 1. 克隆/下载项目

```bash
cd creative-ai-studio
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `.env.example` 到 `.env.local`:

```bash
cp .env.example .env.local
```

编辑 `.env.local` 文件，填入你的配置：

```env
# Gemini API Key (可选)
GEMINI_API_KEY=your_gemini_api_key_here

# App URL
APP_URL=http://localhost:3000

# Supabase配置 (必填)
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Supabase Service Key (必填，仅用于服务端)
SUPABASE_SERVICE_KEY=your_supabase_service_key

# API服务器地址
VITE_API_URL=http://localhost:3001/api

# 服务器端口
PORT=3001
```

## 🚀 运行应用

### 方式1：同时运行前端和后端（推荐）

```bash
npm run dev:all
```

这会同时启动：
- 前端开发服务器：http://localhost:3000
- 后端API服务器：http://localhost:3001

### 方式2：分别运行

**终端1 - 前端：**
```bash
npm run dev
```

**终端2 - 后端：**
```bash
npm run dev:server
```

### 访问应用

打开浏览器访问：http://localhost:3000

## 📚 API文档

### 基础URL
```
http://localhost:3001/api
```

### 端点列表

#### 用户管理
- `GET /users/:id` - 获取用户信息
- `PUT /users/:id` - 更新用户信息

#### 项目管理
- `GET /projects?user_id=xxx` - 获取项目列表
- `POST /projects` - 创建新项目
- `PUT /projects/:id` - 更新项目
- `DELETE /projects/:id` - 删除项目

#### 聊天消息
- `GET /chat/messages?user_id=xxx` - 获取聊天历史
- `POST /chat/messages` - 发送消息

#### 数据分析
- `GET /analytics?user_id=xxx&metric_type=overview` - 获取分析数据
- `POST /analytics` - 创建分析记录

#### AI洞察
- `GET /insights?user_id=xxx` - 获取洞察列表
- `POST /insights` - 创建洞察

#### AI生成
- `POST /ai/generate` - 生成AI内容
  ```json
  {
    "prompt": "用户输入",
    "type": "chat"
  }
  ```

## 🗃️ 数据库结构

### users (用户表)
- `id` - UUID主键
- `email` - 邮箱
- `name` - 用户名
- `avatar_url` - 头像URL
- `bio` - 个人简介
- `subscription_tier` - 订阅等级 (free/pro)
- `created_at` - 创建时间
- `updated_at` - 更新时间

### projects (项目表)
- `id` - UUID主键
- `user_id` - 用户ID (外键)
- `title` - 项目标题
- `description` - 项目描述
- `type` - 项目类型 (script/image/idea/analysis)
- `thumbnail_url` - 缩略图URL
- `content` - 项目内容 (JSONB)
- `status` - 状态 (draft/completed/archived)
- `created_at` - 创建时间
- `updated_at` - 更新时间

### chat_messages (聊天消息表)
- `id` - UUID主键
- `user_id` - 用户ID (外键)
- `role` - 角色 (user/ai)
- `content` - 消息内容
- `suggestions` - 建议列表 (数组)
- `created_at` - 创建时间

### analytics (分析数据表)
- `id` - UUID主键
- `user_id` - 用户ID (外键)
- `metric_type` - 指标类型 (overview/engagement/reach)
- `value` - 数值
- `change_percentage` - 变化百分比
- `period_start` - 周期开始
- `period_end` - 周期结束
- `created_at` - 创建时间

### insights (洞察表)
- `id` - UUID主键
- `user_id` - 用户ID (外键)
- `type` - 类型 (best_time/top_tags/content_suggestion)
- `title` - 标题
- `description` - 描述
- `data` - 数据 (JSONB)
- `created_at` - 创建时间

## 🔒 安全性

### Row Level Security (RLS)

Supabase已启用行级安全策略，确保：
- 用户只能访问自己的数据
- 所有数据操作都经过身份验证
- 防止未授权访问

### 环境变量

**重要：** 
- 永远不要将 `.env.local` 提交到Git
- `SUPABASE_SERVICE_KEY` 只能在服务端使用
- 前端只使用 `VITE_SUPABASE_ANON_KEY`

## 📱 功能特性

### 已实现功能

✅ 用户认证和授权  
✅ 项目管理（创建、读取、更新、删除）  
✅ AI聊天助手（消息存储和检索）  
✅ 数据分析仪表板  
✅ AI智能洞察  
✅ 响应式设计  
✅ 实时数据同步  

### 待扩展功能

🔄 Google Gemini AI集成  
🔄 文件上传和存储  
🔄 实时协作  
🔄 高级数据可视化  
🔄 导出功能  

## 🚢 部署

### Vercel部署（前端）

1. 在Vercel导入项目
2. 设置环境变量（所有VITE_开头的变量）
3. 构建命令：`npm run build`
4. 输出目录：`dist`

### Railway/Render部署（后端）

1. 创建新服务
2. 连接Git仓库
3. 设置环境变量
4. 启动命令：`npm run server`

### 环境变量配置

确保在部署平台设置所有必需的环境变量。

## 🐛 故障排除

### 问题：无法连接到Supabase

**解决方案：**
1. 检查 `.env.local` 中的URL和密钥是否正确
2. 确认Supabase项目状态正常
3. 检查网络连接

### 问题：数据库查询失败

**解决方案：**
1. 确认已运行 `schema.sql` 初始化数据库
2. 检查RLS策略是否正确配置
3. 查看Supabase日志

### 问题：后端API无法访问

**解决方案：**
1. 确认后端服务器正在运行
2. 检查端口3001是否被占用
3. 验证CORS配置

## 📞 支持

如有问题，请：
1. 查看Supabase文档：https://supabase.com/docs
2. 查看项目Issues
3. 联系开发团队

## 📄 许可证

Apache-2.0

---

**祝你使用愉快！🎉**