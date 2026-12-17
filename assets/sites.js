/* ===== 好站口袋 · 站点数据 =====
 * 想加新站，照着格式往数组里加一行即可：
 * { n: "站名", u: "https://...", c: "分类名", d: "一句话说明" }
 */
window.HZK_CATS = [
  { name: "AI 工具", color: "#6d5efc" },
  { name: "设计灵感", color: "#e0447c" },
  { name: "开发编程", color: "#2f6bff" },
  { name: "学习提升", color: "#0d9488" },
  { name: "效率办公", color: "#d97706" },
  { name: "图片视频", color: "#ea6a3a" },
  { name: "资源素材", color: "#16a34a" },
  { name: "社区资讯", color: "#64748b" }
];

window.HZK_SITES = [
  /* --- AI 工具 --- */
  { n: "DeepSeek", u: "https://chat.deepseek.com", c: "AI 工具", d: "国产开源大模型，深度思考加联网搜索，日常问答免费够用" },
  { n: "Kimi", u: "https://www.kimi.com", c: "AI 工具", d: "长文本阅读和资料总结一把好手，丢进去几篇长文也不在话下" },
  { n: "豆包", u: "https://www.doubao.com", c: "AI 工具", d: "字节的 AI 助手，对话、写作、语音、画图都能干" },
  { n: "通义", u: "https://www.tongyi.com", c: "AI 工具", d: "阿里通义千问，文档解析、会议纪要、翻译很顺手" },
  { n: "ChatGPT", u: "https://chatgpt.com", c: "AI 工具", d: "OpenAI 的对话助手，通用能力的标杆，需自备海外网络" },
  { n: "Claude", u: "https://claude.ai", c: "AI 工具", d: "Anthropic 出品，长文写作和代码理解见长，需自备海外网络" },
  { n: "Perplexity", u: "https://www.perplexity.ai", c: "AI 工具", d: "带来源引用的 AI 搜索，查资料比翻十个网页快" },
  { n: "Midjourney", u: "https://www.midjourney.com", c: "AI 工具", d: "AI 绘画标杆，出图审美在线，需自备海外网络" },

  /* --- 设计灵感 --- */
  { n: "站酷 ZCOOL", u: "https://www.zcool.com.cn", c: "设计灵感", d: "国内设计师作品与素材社区，找灵感、看作品集常来" },
  { n: "花瓣", u: "https://huaban.com", c: "设计灵感", d: "图片采集与画板整理，做设计前先建个灵感画板" },
  { n: "Figma", u: "https://www.figma.com", c: "设计灵感", d: "在线协同 UI 设计，一个人用免费版也够" },
  { n: "即时设计", u: "https://js.design", c: "设计灵感", d: "国产在线 UI 设计工具，个人免费，中文界面更顺手" },
  { n: "iconfont", u: "https://www.iconfont.cn", c: "设计灵感", d: "阿里矢量图标库，海量图标在线改色下载，注意一下授权" },
  { n: "Unsplash", u: "https://unsplash.com", c: "设计灵感", d: "免费高清摄影图库，配图、封面不用再愁" },
  { n: "Canva 可画", u: "https://www.canva.cn", c: "设计灵感", d: "在线海报、PPT、封面模板，拖拖拽拽就出图" },

  /* --- 开发编程 --- */
  { n: "GitHub", u: "https://github.com", c: "开发编程", d: "全球最大的代码托管与开源社区，学技术绕不开" },
  { n: "MDN", u: "https://developer.mozilla.org/zh-CN/", c: "开发编程", d: "前端与 Web 标准最权威的文档，查 API 首选" },
  { n: "Stack Overflow", u: "https://stackoverflow.com", c: "开发编程", d: "报错信息直接搜这里，八成有人问过同样的问题" },
  { n: "掘金", u: "https://juejin.cn", c: "开发编程", d: "国内前端与全栈技术社区，中文文章更新快" },
  { n: "Vue 文档", u: "https://cn.vuejs.org", c: "开发编程", d: "Vue 3 官方中文文档，教程写得清楚适合入门" },
  { n: "React 文档", u: "https://zh-hans.react.dev", c: "开发编程", d: "新版 React 官方中文文档，概念讲得比旧版明白" },
  { n: "Tailwind CSS", u: "https://tailwindcss.com", c: "开发编程", d: "原子化 CSS 框架，写样式快、文档可边看边试" },
  { n: "CodePen", u: "https://codepen.io", c: "开发编程", d: "在线写 HTML/CSS/JS 看效果，做小 demo 特别方便" },
  { n: "力扣 LeetCode", u: "https://leetcode.cn", c: "开发编程", d: "刷算法题、准备笔试面试的中文站" },

  /* --- 学习提升 --- */
  { n: "哔哩哔哩", u: "https://www.bilibili.com", c: "学习提升", d: "别只当它是追番的，上面免费教程和网课比想象中多" },
  { n: "中国大学 MOOC", u: "https://www.icourse163.org", c: "学习提升", d: "名校公开课，从通识到专业课都有，多数免费旁听" },
  { n: "网易公开课", u: "https://open.163.com", c: "学习提升", d: "国内外名校公开课与 TED 演讲，晚自习式的存在" },
  { n: "可汗学院", u: "https://zh.khanacademy.org", c: "学习提升", d: "数学、科学等基础学科免费课程，从零补起" },
  { n: "维基百科", u: "https://zh.wikipedia.org", c: "学习提升", d: "查概念、查背景的起点，注意甄别条目来源" },
  { n: "知乎", u: "https://www.zhihu.com", c: "学习提升", d: "专业问题和经验分享，搜之前先看高赞答案" },

  /* --- 效率办公 --- */
  { n: "Notion", u: "https://www.notion.so", c: "效率办公", d: "笔记、文档、数据库、任务看板全塞进一个工作区" },
  { n: "飞书", u: "https://www.feishu.cn", c: "效率办公", d: "文档、表格、会议、机器人一站式，个人也能免费用" },
  { n: "腾讯文档", u: "https://docs.qq.com", c: "效率办公", d: "在线表格文档，多人同时改不拍腿，微信里就能开" },
  { n: "语雀", u: "https://www.yuque.com", c: "效率办公", d: "知识库和文档写得舒服，适合长期整理笔记" },
  { n: "ProcessOn", u: "https://www.processon.com", c: "效率办公", d: "在线流程图、思维导图、架构图，模板很多" },
  { n: "Excalidraw", u: "https://excalidraw.com", c: "效率办公", d: "手绘风白板，画架构图和草图的效率神器，免登录" },
  { n: "草料二维码", u: "https://cli.im", c: "效率办公", d: "把文字、网址、文件生成二维码，永久免费够用" },
  { n: "幕布", u: "https://mubu.com", c: "效率办公", d: "大纲式笔记，一键切换成思维导图" },

  /* --- 图片视频 --- */
  { n: "TinyPNG", u: "https://tinypng.com", c: "图片视频", d: "在线压缩 PNG / JPG / WebP，几乎看不出损失" },
  { n: "Photopea", u: "https://www.photopea.com", c: "图片视频", d: "网页版 PS，免安装，能直接打开 PSD 和 XD 文件" },
  { n: "remove.bg", u: "https://www.remove.bg", c: "图片视频", d: "AI 一键抠图，头发丝也能处理得差不多" },
  { n: "稿定设计", u: "https://www.gaoding.com", c: "图片视频", d: "电商图、海报、公众号封面模板，改字就能用" },
  { n: "剪映", u: "https://www.capcut.cn", c: "图片视频", d: "剪映官网，手机和电脑都能下，字幕和模板省事" },
  { n: "Convertio", u: "https://convertio.co/zh/", c: "图片视频", d: "在线文件格式转换，文档、图片、音视频都支持" },

  /* --- 资源素材 --- */
  { n: "Pexels", u: "https://www.pexels.com", c: "资源素材", d: "免费可商用的图片和视频素材库，画质比想象中好" },
  { n: "Mixkit", u: "https://mixkit.co", c: "资源素材", d: "免费视频片段、音乐和片头模板，做视频缺素材来这" },
  { n: "Google Fonts", u: "https://fonts.google.com", c: "资源素材", d: "海量免费开源字体，网页和设计都能直接用" },
  { n: "字由", u: "https://www.hellofont.cn", c: "资源素材", d: "中文字体预览与激活工具，方便找可商用字体" },
  { n: "菜鸟教程", u: "https://www.runoob.com", c: "资源素材", d: "编程入门的速查手册，语法忘了随手翻一翻" },

  /* --- 社区资讯 --- */
  { n: "少数派", u: "https://sspai.com", c: "社区资讯", d: "数字生活与效率工具指南，找好用软件常来分享灵感" },
  { n: "豆瓣", u: "https://www.douban.com", c: "社区资讯", d: "书影音评分和小组讨论，决定看什么之前先查分" },
  { n: "V2EX", u: "https://www.v2ex.com", c: "社区资讯", d: "程序员和数码爱好者的茶水间，偶尔有宝藏帖子" },
  { n: "即刻", u: "https://okjike.com", c: "社区资讯", d: "年轻人同好社区，发现新鲜事和好用小工具的窗口" },
  { n: "Product Hunt", u: "https://www.producthunt.com", c: "社区资讯", d: "全球新产品发布社区，看别人怎么做独立产品" }
];
