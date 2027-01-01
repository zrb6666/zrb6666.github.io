/* =========================================================
   个人作品集 · 内容配置
   只改这一个文件就能更新整站，不用动 HTML/CSS
   ---------------------------------------------------------
   【项目卡片字段说明】
   name       项目名
   subtitle   一句话定位
   desc       项目简介（2~3 句，讲清解决什么问题）
   cover      截图路径，放到 assets/screenshots/ 下
              截图建议 16:10 或 16:9，宽度 ≥1200px
              文件不存在时会自动显示代码风封面，不会破版
   demo       在线演示 / 应用市场地址（可留空，填了会显示绿色按钮）
   demoLabel  绿色按钮文字，默认「在线演示」；应用市场可填「华为应用市场」
   stack      技术栈数组（留空则不显示该行）
   highlights 亮点列表（可留空）
   links      额外链接（GitHub / Gitee / 官网 等）
   featured   true = 通栏大卡片（建议只给 1 个项目）
   ========================================================= */

const SITE = {
  /* ---------- 基本身份 ---------- */
  name: "There be",                      // 主署名
  alias: "ZRB",                          // 副署名
  role: "独立开发者 / HarmonyOS & 桌面端",
  prompt: "whoami",                      // 首屏那行终端命令，可改成 "cat about.md"
  tagline: "技术宅改变世界",
  intro:
    "高中在读，独立开发者。主要写 HarmonyOS NEXT 原生应用和桌面端工具，" +
    "也参与一些团队项目。",
  location: "贵州 · 贵阳",
  status: "OPEN TO COLLAB",              // 首屏状态标签
  avatarText: "T",

  /* ---------- 首屏数据条 ---------- */
  stats: [
    { k: "since", v: "2025" },
    { k: "projects", v: "5" },
    { k: "released", v: "1 app" },
    { k: "certs", v: "3" },
  ],

  /* ---------- 项目 ---------- */
  /* 顺序即展示顺序；featured 的那个会渲染成通栏大卡片 */
  projects: [
    {
      featured: true,
      name: "Focus Guard · 鸿蒙端",
      subtitle: "番茄钟 · 专注计时",
      year: "2026",
      status: "v1.0.2 · 已上架",
      desc:
        "用 HarmonyOS NEXT（API 12）原生写的专注 App。开了严格模式以后，" +
        "一切到别的应用就会被拦回来；专注时长按实际计时算，没法手动补。",
      highlights: [
        "已在华为应用市场正式上架",
        "任务库：自定义任务、时长与休息节奏",
        "严格模式：跳出就拦截，中途放弃不计入统计",
        "统计只算实际专注的时间",
        "ArkTS 原生实现，适配鸿蒙设计规范",
      ],
      cover: "assets/screenshots/focus-guard-harmony.webp",
      demo: "https://appgallery.huawei.com/app/detail?id=com.focusguard.pro",
      demoLabel: "华为应用市场",
      stack: ["HarmonyOS NEXT", "ArkTS", "ArkUI", "API 12"],
      links: [],
    },
    {
      name: "Focus Guard Pro · 桌面端",
      subtitle: "电脑端番茄钟 · 独立应用",
      year: "2026",
      status: "开源 · 独立发布",
      desc:
        "Focus Guard 的电脑端，和鸿蒙端是两个独立的应用，分开做、分开发。" +
        "用 Electron + Vue 3 写的番茄钟，把专注计时搬到电脑上。",
      highlights: [],
      cover: "", // 暂无截图；补图后填 assets/screenshots/focus-guard-desktop.webp
      demo: "",
      stack: ["Electron", "Vue 3", "JavaScript"],
      links: [
        { label: "GitHub", href: "https://github.com/zrb6666/focus-guard-pro", icon: "github" },
      ],
    },
    {
      name: "LX Focus",
      subtitle: "专注锁 + 音乐播放",
      year: "2026",
      status: "v0.1.0 · 开源",
      desc:
        "基于 LX Music 桌面版二次开发的专注工具。开专注后它会接管窗口和系统的一些操作，" +
        "按你选的歌单放歌，休息时自动切歌或静音；每次的时长、完成情况和" +
        "「走神次数」都会记下来。走神得麻烦一点，但也不搞关不掉的锁屏。",
      highlights: [
        "四层专注锁：窗口层（kiosk / 置顶 / 夺焦）、快捷键层、原生进程层、解锁码",
        "原生 C# 辅助进程吞掉 Win 键与 Alt+Tab，非 Windows 平台自动降级",
        "专注界面：环形计时、多轮循环、7 天柱状图与最近会话",
        "界面里分「已生效」和「无法防护」两组列出，防得住什么、防不住什么都写清楚",
      ],
      cover: "assets/screenshots/lx-focus.webp",
      demo: "",
      stack: ["Electron", "Vue 3", "TypeScript", "C#"],
      links: [
        { label: "GitHub", href: "https://github.com/zrb6666/lx-music-focus", icon: "github" },
      ],
    },
    {
      name: "ClassIsland",
      subtitle: "班级大屏课表软件 · 团队协作",
      year: "2026",
      status: "团队项目",
      desc:
        "班级大屏上用的课表软件，用 .NET + Avalonia 写的，Windows / Linux / macOS 都能跑。" +
        "会自动显示当前课程、上下课提醒和多周轮换的课表，也能装组件、换主题、加插件。" +
        "这是团队项目，从 2023 年做到现在，出过三周年回顾短片和 ClassIsland 2 宣传片；" +
        "我在里面写一部分代码。",
      highlights: ["团队项目，我写其中一部分", "有三周年回顾短片和 ClassIsland 2 宣传片"],
      cover: "assets/screenshots/classisland.webp",
      demo: "https://www.classisland.tech/",
      demoLabel: "官网",
      stack: [".NET", "Avalonia", "C#"],
      links: [
        { label: "GitHub", href: "https://github.com/ClassIsland/ClassIsland", icon: "github" },
        { label: "三周年短片", href: "https://www.bilibili.com/video/BV1sJe36ZEb9/", icon: "link" },
        { label: "CI2 宣传片", href: "https://www.bilibili.com/video/BV1SYZyBDEXJ/", icon: "link" },
      ],
    },
    {
      name: "Skylark Music",
      subtitle: "桌面音乐播放器 · 网易云风格",
      year: "2026",
      status: "v1.1.0 · Windows 安装版",
      desc:
        "基于 LX Music v2.12.7 二次开发的桌面播放器，界面照着网易云音乐的样式重做。" +
        "加了发现音乐页和播放列表抽屉：歌单能拖拽排序、右键直接插队或置顶，" +
        "播放页有旋转封面和歌词黑胶。搜索、歌单、下载、桌面歌词这些核心功能都保留，" +
        "数据目录独立，不会碰 LX Music 原版的配置。",
      highlights: [
        "发现音乐页：推荐歌单、四大榜单 Top5、热搜词、一键随机播放",
        "播放列表抽屉：拖拽排序、右键菜单、稍后播放队列管理",
        "网易云红主题，播放页旋转黑胶唱片",
        "独立数据目录，提供 Windows 安装版",
      ],
      cover: "assets/screenshots/skylark-music.webp",
      demo: "",
      stack: ["Electron", "Vue 3", "TypeScript"],
      links: [
        { label: "GitHub", href: "https://github.com/zrb6666/skylark-music", icon: "github" },
      ],
    },
  ],

  /* ---------- 认证 ---------- */
  /* name 证书名称 / org 发证机构 / issued 发证日期 / valid 有效期至 / level 证书类型
     image 证书图片路径（可留空，填了卡片会出现「查看证书」） */
  certs: [
    {
      name: "HarmonyOS 应用开发者基础认证",
      org: "华为开发者联盟 · 开发者学堂",
      issued: "2026.10.24",
      valid: "2028.10.23",
      level: "Professional Certificate",
      image: "assets/screenshots/cert-harmony.webp",
    },
    {
      name: "人工智能初识微认证",
      org: "Huawei Certification · 学习与认证服务",
      issued: "2026.08.11",
      valid: "2028.08.10",
      level: "Micro Certification",
      image: "assets/screenshots/cert-ai.webp",
    },
    {
      name: "微软基础 C# 开发者认证",
      org: "freeCodeCamp · Microsoft",
      issued: "2026.11.07",
      valid: "",
      level: "Developer Certification",
      image: "assets/screenshots/cert-fcc-csharp.webp",
      verify: "https://www.freecodecamp.org/chinese/certification/fcc-ac965fd2-fa0f-4f73-8566-362b4d0b18ca/foundational-c-sharp-with-microsoft",
    },
  ],

  /* ---------- 技术栈 ---------- */
  stack: [
    { group: "应用开发", items: ["ArkTS", "ArkUI", "HarmonyOS NEXT", "TypeScript"] },
    { group: "桌面端", items: ["Electron", "Vue 3", "C# / .NET", "Avalonia"] },
    { group: "工程", items: ["Git / GitHub", "Gitee", "AGC 发布", "命令行"] },
  ],

  /* ---------- 时间线 ---------- */
  /* time  年份（13 个风格版本都读它，保持 4 位年份以免破版）
     date  精确日期（可选；极客版 / 米哈游版优先显示，缺失时回退到 time）
     tag   分类（可选：项目 / 认证 / 竞赛 / 里程碑）
     image 配图（可选；极客版 / 米哈游版显示缩略图，点击放大）
     顺序：由近到远 */
  timeline: [
    {
      time: "2026", date: "2026.12.31", tag: "项目",
      title: "Skylark Music 开源",
      desc: "基于 LX Music 二次开发的网易云风格播放器，发布 v1.1.0 Windows 安装版。",
    },
    {
      time: "2026", date: "2026.11.07", tag: "认证",
      title: "微软基础 C# 开发者认证",
      desc: "freeCodeCamp 与 Microsoft 联合颁发。",
    },
    {
      time: "2026", date: "2026.10.24", tag: "认证",
      title: "HarmonyOS 应用开发者基础认证",
      desc: "华为开发者联盟 · 开发者学堂颁发。",
    },
    {
      time: "2026", date: "2026.09.25", tag: "项目",
      title: "LX Focus 开源 v0.1.0",
      desc: "基于 LX Music 二次开发，把专注锁与音乐播放合并成一个桌面工具。",
    },
    {
      time: "2026", date: "2026.08.11", tag: "认证",
      title: "人工智能初识微认证",
      desc: "Huawei Certification 微认证。",
    },
    {
      time: "2026", date: "2026.08.10", tag: "项目",
      title: "Focus Guard 上架华为应用市场",
      desc: "v1.0.2 正式上架；开了严格模式就切不走，时长按实际计时。",
      image: "assets/screenshots/appgallery-stats.webp",
      imageAlt: "华为应用市场后台数据：有效曝光 1.75 万、详情页访问 760",
    },
    {
      time: "2026", date: "2026.08.10", tag: "项目",
      title: "Focus Guard Pro 桌面端开源",
      desc: "Electron + Vue 3 独立应用，与鸿蒙端分别开发、分别发布。",
    },
    {
      time: "2026", date: "2026.02.15", tag: "项目",
      title: "网页端 Galgame 上线",
      desc: "用 WebGAL 引擎制作的《ZRB的神秘小礼物》。",
    },
    {
      time: "2025", tag: "里程碑",
      title: "开始独立开发",
      desc: "注册了 AGC 实名开发者，从 ArkTS 写起，自己写完、自己发。",
    },
    {
      time: "2023", tag: "竞赛",
      title: "「贵青杯」贵州省青少年航空航天创新设计大赛",
      desc: "AI 创想家赛项 · 优秀完赛奖。",
      image: "assets/screenshots/cert-guiqingbei.webp",
      imageAlt: "2023 年「贵青杯」荣誉证书",
    },
  ],

  /* ---------- 联系方式 ---------- */
  contacts: [
    { label: "Email", value: "zheng15185057329@126.com", href: "mailto:zheng15185057329@126.com", icon: "mail" },
    { label: "GitHub", value: "zrb6666", href: "https://github.com/zrb6666", icon: "github" },
    { label: "Gitee", value: "zrb114", href: "https://gitee.com/zrb114", icon: "gitee" },
  ],
};
