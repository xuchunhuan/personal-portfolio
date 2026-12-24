# Ava xu 作品集

使用 Node.js 22.12+ 或 24。在项目根目录运行 npm ci，再运行 npm run dev，打开 http://localhost:5178/。端口被占用时 Vite 会退出，避免悄悄切换地址。

运行 npm run build 生成 dist，运行 npm run preview 本地检查构建结果。生产环境使用 BrowserRouter，需要将非静态资源的路由回退到 index.html，以支持刷新 /work/pulse 等详情页。

## 替换指南

- src/content.js 的 profile 管理身份、履历、统计、联系方式和媒体地址。简历已录入真实个人信息，发布前请确认公开范围。头像和项目仍是占位内容。同步更新 index.html 的标题和 src/main.jsx 的 Logo 图形。
- works 中每个项目使用唯一英文短名称作为 id，对应 /work/项目id。添加记录即可新增卡片和详情。skills 与 main.jsx 的 icons 按顺序对应。
- public/media 内的头像与封面为生成占位图，建议 3:2 横图，根据 works 的 layout 字段区分主图 feature、次图 standard 和小图 compact，封面会居中裁切。首屏使用 1920×1080 静音循环 MP4 与同名 JPG 封面。可同名替换或修改配置。
- src/main.jsx 包含模块组件、路由与按钮等短文案。src/style.css 控制版心、导航和响应式断点。桌面版心上限 1700px，小屏保留左右各 5% 边距。
- 邮件留言依赖访客的默认邮件客户端，无服务端存储。复制微信号需要 localhost 或 HTTPS。
