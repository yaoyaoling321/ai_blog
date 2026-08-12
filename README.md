# DevBlog — 个人技术博客

纯静态的个人博客网站，使用原生 HTML + CSS + JavaScript 构建，Markdown 驱动内容，支持深色模式和响应式布局。

## ✨ 功能特性

- 📝 **Markdown 写作** — 使用 Markdown 文件管理文章内容，支持代码语法高亮
- 🌓 **深色模式** — 自动跟随系统偏好，支持手动切换，偏好持久化存储
- 📱 **响应式设计** — 完美适配桌面、平板和手机端
- 🔍 **全文搜索** — 客户端实时搜索，支持 `Ctrl+K` 快捷键
- 🏷️ **标签系统** — 文章标签分类，标签云展示，按标签筛选
- 🧭 **哈希路由** — 单页应用路由，支持前进/后退导航
- ⬆️ **回到顶部** — 滚动后自动显示浮动按钮

## 🗂️ 项目结构

```
demo_blog_1/
├── index.html              # SPA 入口文件
├── css/
│   ├── style.css           # 主题变量、布局、导航、卡片、侧边栏
│   ├── article.css         # 文章内容排版与代码块样式
│   └── responsive.css      # 响应式断点与深色模式
├── js/
│   ├── config.js           # 站点配置与文章元数据
│   ├── router.js           # 哈希路由引擎
│   ├── renderer.js         # 页面渲染器 (首页/文章/关于/404)
│   └── app.js              # 初始化、搜索、主题切换等功能
├── posts/                  # Markdown 文章目录
│   ├── hello-world.md
│   ├── markdown-guide.md
│   └── web-dev-tips.md
└── README.md
```

## 🚀 快速开始

### 本地开发

使用任意静态文件服务器启动：

```bash
# 方式一：Node.js serve
npx serve .

# 方式二：Python
python -m http.server 8080

# 方式三：VS Code Live Server 插件
# 右键 index.html → "Open with Live Server"
```

然后在浏览器中打开 `http://localhost:3000`（或对应端口）。

### 发布新文章

1. 在 `posts/` 目录创建新的 `.md` 文件
2. 在 `js/config.js` 的 `ARTICLES` 数组中添加文章元数据：

```javascript
{
  slug: 'my-new-post',         // URL 标识符，与文件名对应
  title: '我的新文章',           // 文章标题
  date: '2025-08-15',          // 发布日期
  summary: '文章摘要描述...',    // 卡片摘要
  tags: ['前端', '教程'],       // 标签
  file: 'posts/my-new-post.md', // Markdown 文件路径
}
```

3. 刷新页面即可看到新文章

### 自定义站点信息

编辑 `js/config.js` 中的配置：

- `SITE_CONFIG` — 网站名称、描述、社交链接等
- `ABOUT_CONTENT` — 关于页面的个人介绍
- `ARTICLES` — 文章列表

## 📦 部署

### GitHub Pages

1. 将代码推送到 GitHub 仓库
2. 进入仓库 Settings → Pages
3. Source 选择 `main` 分支，根目录 `/`
4. 保存后等待部署完成

### EdgeOne Pages

1. 在 [EdgeOne Pages 控制台](https://console.cloud.tencent.com/edgeone/pages) 创建项目
2. 关联 Git 仓库或直接上传文件
3. 自动构建部署（无需构建命令，纯静态）

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 页面 | HTML5 语义标签 |
| 样式 | CSS Variables + Grid + Flexbox |
| 脚本 | 原生 JavaScript (ES6+) |
| Markdown | [marked.js](https://marked.js.org/) |
| 代码高亮 | [highlight.js](https://highlightjs.org/) |
| 字体 | Inter + Noto Sans SC (Google Fonts) |

## 📄 License

MIT
