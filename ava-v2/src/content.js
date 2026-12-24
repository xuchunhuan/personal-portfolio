export const profile = {
  name: "Ava xu",
  status: "Available for work",
  title: "Digital Designer",
  roles: ["UI 设计", "AI 视觉", "动效设计"],
  avatar: "/media/ava-ponytail.png",
  portrait: "/media/portrait.jpg",
  chineseName: "许春环",
  birth: "1991.07",
  school: "集美大学",
  bio: "我专注于健康、电商与本地生活产品的 UI/UX 设计，工作涵盖 App 与 Web 端体验设计、组件库搭建和交互动效落地。",
  email: "243717129@qq.com",
  phone: "18559595907",
  socials: [],
};

export const jobs = [
  [
    "厦门阳光康健有限公司",
    "2024.06.19 – 至今",
    "负责 C 端健康产品的 UI/UX、组件规范与交互动效设计。",
  ],
  [
    "厦门鞋蜂科技有限公司",
    "2022.10 – 2023.12",
    "负责电商产品界面设计、组件库搭建与动效落地。",
  ],
  [
    "厦门咱家健康信息科技有限公司",
    "2019.04 – 2022.08",
    "负责健康类 App 与 Web 产品的全链路 UX 与视觉设计。",
  ],
  [
    "美团点评",
    "2017.05 – 2019.03",
    "负责本地生活业务页面、营销活动与后台界面设计。",
    "隶属厦门分部",
  ],
];

export const earlyJobs = [
  [
    "华为 ITUX",
    "2016.03 – 2017.04",
    "负责企业端视觉界面与运营物料设计。",
    "隶属武汉百钧城",
  ],
  ["深圳一米阳光科技有限公司", "2015.03 – 2016.03", "负责移动端基础界面设计。"],
];

export const sections = [
  ["home", "首页"],
  ["about", "关于我"],
  ["work", "精选作品"],
  ["skills", "专业能力"],
  ["contact", "联系我"],
];

export const works = [
  {
    id: "pulse",
    layout: "feature",
    category: "App",
    name: "Pulse",
    type: "运动应用 · UI 设计",
    year: "2026",
    image: "/media/pulse.jpg",
    description:
      "将配速、心率和训练里程整理为一组能在跑步途中快速扫读的界面。荧光绿标出当前目标，深色背景保留夜跑时的视觉舒适度。",
  },
  {
    id: "ip",
    layout: "standard",
    category: "IP",
    name: "Mimo",
    type: "角色形象 · 占位示意",
    image: "/media/ip.svg",
    description: "以圆润的轮廓和薄荷色表情设计机器人角色。",
  },
  {
    id: "web",
    layout: "standard",
    category: "Web",
    name: "Form",
    type: "网站设计 · 占位示意",
    image: "/media/web.svg",
    description: "以大字号标题和几何线条构成创意工作室的首页。",
  },
  {
    id: "flux",
    layout: "feature",
    category: "H5",
    slides: [1080, 1080, 1080, 3600, 1080, 1980].map((height, index) => ({
      src: `/media/75-soft/${String(index + 1).padStart(2, "0")}.png`,
      width: 1920,
      height,
    })),
    name: "75 Soft Challenge",
    type: "SunnyFit · H5 活动体验设计",
    year: "2026",
    image: "/media/h5-75-soft.png",
    description:
      "围绕 75 天健康挑战，用运动、饮食与打卡场景呈现每天坚持的小目标。",
  },
  {
    id: "icon",
    layout: "compact",
    category: "Icon",
    name: "Shapes",
    type: "图标设计 · 占位示意",
    image: "/media/icon.svg",
    description: "通过旋转、重复与留白探索一组几何图标。",
  },
  {
    id: "orbit",
    layout: "compact",
    category: "Illustration",
    name: "Orbit",
    type: "未来花园 · AI 视觉",
    year: "2025",
    image: "/media/orbit.jpg",
    description:
      "让宇航员降落在一片柔和的花海中。以镜面头盔为视觉中心，通过生成式图像实验寻找金属反光与自然光线的平衡。",
  },
];

export const skills = [
  [
    "界面与体验",
    "UI / UX Design",
    "从用户旅程到可交互原型，梳理健康、电商与本地生活产品的核心流程，设计 App 与 Web 界面。",
    "/media/pulse.jpg",
  ],
  [
    "AI 视觉创作",
    "AI Visual",
    "从光线、材质和色彩入手，结合生成式图像与后期合成，探索同一主题下的系列视觉。",
    "/media/orbit.jpg",
  ],
  [
    "动效设计",
    "Motion Design",
    "为界面反馈、角色动作和页面转场设计节奏，制作动画素材，与开发团队一起校准交互细节。",
    "/media/75-soft/03.png",
  ],
  [
    "设计系统",
    "Design Systems",
    "整理颜色、字体、间距与图标规范，定义组件的常用状态和使用场景，让设计稿与开发实现保持一致。",
    "/media/icon.svg",
  ],
];
