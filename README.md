<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 创意AI工作室 - 全栈应用

一个集成了前后端的AI创作助手应用，使用React、Express和Supabase数据库。

View your app in AI Studio: https://ai.studio/apps/2958f58e-e3ae-4589-a159-c20f25fab1bf

## ✨ 特性

- 🎨 现代化的UI设计，基于React 19和Tailwind CSS
- 🤖 AI聊天助手，支持消息持久化
- 📊 数据分析仪表板，实时展示增长指标
- 💡 AI智能洞察，提供个性化建议
- 📁 项目管理，支持多种内容类型
- 🔐 用户认证和授权
- 🗄️ Supabase数据库集成
- 🚀 Express后端API

## 🚀 快速开始

**前置要求：** Node.js 18+, Supabase账号

### 1. 安装依赖
```bash
npm install
```

### 2. 配置Supabase

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 在SQL编辑器中运行 `supabase/schema.sql` 初始化数据库
3. 获取项目URL和API密钥

### 3. 配置环境变量

复制 `.env.example` 到 `.env.local` 并填入你的配置：

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key
GEMINI_API_KEY=your_gemini_key (可选)
```

### 4. 运行应用

**同时运行前端和后端：**
```bash
npm run dev:all
```

**或分别运行：**
```bash
# 终端1 - 前端
npm run dev

# 终端2 - 后端
npm run dev:server
```

访问 http://localhost:3000 查看应用

## 📖 详细文档

查看 [SETUP.md](./SETUP.md) 获取完整的设置指南，包括：
- Supabase详细配置
- API文档
- 数据库结构
- 部署指南
- 故障排除

## 🏗️ 项目结构

```
creative-ai-studio/
├── src/                    # 前端源代码
│   ├── lib/               # 库文件
│   │   ├── supabase.ts   # Supabase客户端配置
│   │   └── api.ts        # API调用封装
│   ├── App.tsx           # 主应用组件
│   └── main.tsx          # 应用入口
├── server/                # 后端源代码
│   └── index.ts          # Express服务器
├── supabase/             # 数据库相关
│   └── schema.sql        # 数据库初始化脚本
├── .env.local            # 本地环境变量
└── package.json          # 项目配置
```

## 🛠️ 技术栈

- **前端：** React 19, TypeScript, Vite, Tailwind CSS, Motion
- **后端：** Node.js, Express, TypeScript
- **数据库：** Supabase (PostgreSQL)
- **AI：** Google Gemini API (可选)

## 📝 可用脚本

- `npm run dev` - 启动前端开发服务器
- `npm run dev:server` - 启动后端API服务器
- `npm run dev:all` - 同时启动前后端
- `npm run build` - 构建生产版本
- `npm run lint` - 运行TypeScript类型检查

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

Apache-2.0
