# Ava Xu · V2
使用 Node.js 24，首次运行 npm ci，之后运行 npm run dev，访问 http://localhost:5179/。Mac 上已安装依赖后也可以双击启动新版.command。保留对应的终端窗口。
第一阶段仅更新导航与首屏。头像为原创静态占位 PNG，可在 src/content.js 的 avatar 字段替换。首屏组件和样式分别见 src/Hero.jsx 与 src/hero.css。其余区块为旧版副本，之后与原站独立维护。项目包含真实联系方式与演示作品，对外发布前请核对。

第二阶段在 src/Avatar.jsx 控制指针、眨眼和待机，src/face.js 渲染 WebGL2 面部网格。地标基于 1254 × 1254 的高马尾头像，替换不同构图的人物时请重新校准。浏览器不支持 WebGL2 时沿用原图。开启减少动态效果时仅保留主动点击眨眼。

第三阶段画廊与精选作品在 src/Showcase.jsx 和 src/showcase.css。访问 /#gallery 查看反向画廊，/#work 查看滚动层叠。rows 和 features 分别决定素材顺序及层叠顺序，引用 src/content.js 中的作品 ID。系统减少动态效果时可手动横向滚动画廊，作品卡片改为普通列表。

第四阶段的个人介绍、专业能力与联系区在 src/Studio.jsx 和 src/studio.css。工作经历与联系信息继续使用 src/content.js。选中能力行可展开介绍，桌面悬停展示示意图。联系按钮唤起邮件客户端。装饰素材 public/media/objects.png 按四宫格排列。支持系统减少动态效果设置。

第五阶段使用原生滚动与 CSS 视图时间线，画廊、作品卡片、介绍和页脚的联动在支持的浏览器生效。首页一次性入场节奏在 src/usePageEntrance.js 调整。

第六阶段在 src/ProjectLink.jsx 和 src/project-transition.css 实现精选作品的封面过渡与历史位置恢复。浏览器不支持 View Transitions 或开启减少动态效果时直接跳转。
