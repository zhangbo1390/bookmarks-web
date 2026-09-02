# Bookmarks Web 前端项目（前端页面）

这是前端项目，负责书签管理页面的展示和交互。

> 说明：本目录是 `bookmarks-web`，它是前端；后端项目在 `bookmarks` 目录中。

## 项目职责

- 展示书签列表
- 用户添加、删除书签
- 调用后端接口获取和提交数据
- 负责页面样式和交互体验

## 技术栈

- React
- Vite
- Tailwind CSS
- ESLint

## 与后端的关系

这个前端项目并不直接存数据，它通过接口访问后端。

例如：
- 前端发起请求：`GET /bookmarks`
- 后端返回书签数据
- 前端渲染到页面中

后端项目目录：
- `../bookmarks`

通常开发时，前端和后端会一起启动：
- 前端：本地开发服务器
- 后端：Express API 服务

## 项目结构

```bash
bookmarks-web/
├── public/              # 静态资源
├── src/                 # React 源代码
├── index.html           # 入口页面
├── package.json         # 前端依赖与脚本
├── vite.config.js       # Vite 配置
├── eslint.config.js     # ESLint 配置
├── README.md            # 前端项目说明
└── ...
```

## 本地启动

在当前目录执行：

```bash
npm install
npm run dev
```

启动后，通常可以在浏览器中访问：
```bash
http://localhost:5173
```

## Vercel 部署

将 `bookmarks-web` 导入为独立的 Vercel 项目。构建命令使用默认的 `npm run build`，输出目录为 `dist`。

在 Vercel 的环境变量中设置：

```bash
VITE_API_URL=https://你的后端域名.vercel.app
```

这个变量会在构建时写入前端产物；修改后需要重新部署前端。后端 URL 需要与 `bookmarks` 项目的 `CORS_ORIGIN` 保持一致。

## 常见开发流程

1. 启动后端服务
2. 启动前端项目
3. 在前端页面中新增书签
4. 前端请求后端接口
5. 后端保存到 SQLite 数据库
6. 页面刷新后展示最新数据

## 总结

这个项目整体上是一个书签管理应用：
- `bookmarks-web`：用户看得见的页面
- `bookmarks`：用户看不见的接口和数据库服务

两者合起来，就是完整的全栈项目。
