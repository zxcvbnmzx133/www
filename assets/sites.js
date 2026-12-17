/* ===== 悠悠的口袋 · 站点数据 =====
 * 分类：{ name, color, desc }
 * 站点：{ n: 站名, u: 网址, c: 分类名, s: 子分类名, d: 一句话说明 }
 * 想加新站，照着格式往数组里加一行即可
 *
 * 整理原则：
 *   1. 子分类名尽量具体、同组同质（比如「游戏娱乐」只留游戏平台和比价，不再混入模组平台、系统工具）
 *   2. 一条说明控制在 30 字以内，写“它能帮你干什么”，少用并列长句，卡片里两行刚好放下
 *   3. 只收正版 / 官方 / 正规工具站，不收破解、盗版、解析类站点
 */
window.HZK_CATS = [
  { name: "AI 工具", color: "#6d5efc", desc: "从日常问答到写作画图，挑几个用得顺手的 AI 助手，帮你省下查资料和写初稿的时间。" },
  { name: "设计灵感", color: "#e0447c", desc: "做设计前先来这里找参考：作品社区、在线设计工具和图标素材，一条龙配齐。" },
  { name: "开发编程", color: "#2f6bff", desc: "查文档、逛社区、练算法，写代码时会反复打开的站点都在这一栏。" },
  { name: "学习提升", color: "#0d9488", desc: "公开课、通识百科和问答社区，适合系统补基础，也适合随手查概念。" },
  { name: "效率办公", color: "#d97706", desc: "笔记、文档、流程图、二维码，再加上几个 Windows 小工具，把工作里零碎的事收进一个工具箱。" },
  { name: "图片视频", color: "#ea6a3a", desc: "不用装软件：压缩、抠图、改格式、套模板，打开网页就能把图和视频收拾利索。" },
  { name: "资源素材", color: "#16a34a", desc: "免费可商用的图片和视频素材，加上开源字体，做图做视频缺料时来这儿补。" },
  { name: "社区资讯", color: "#64748b", desc: "看别人在用什么、聊什么：效率数码、书影音评分和全球新产品社区。" },
  { name: "动漫游戏", color: "#e11d48", desc: "追番之前先查评分、认设定，只收正版播放平台、评分数据库和二次元百科，不碰盗版下载站。" },
  { name: "我的世界", color: "#5a9e3a", desc: "从模组百科到开服联机：MC 玩家找模组、搭服务端、查种子和地图时用得上的站点合集。" },
  { name: "VRChat", color: "#0ea5e9", desc: "从下载客户端到改 Avatar：官方入口、汉化文档、模型素材与联机工具，只收正规站点。" },
  { name: "游戏娱乐", color: "#8b5cf6", desc: "正版游戏平台和跨平台比价查价，买游戏、领喜加一、看史低都在这几站搞定。" }
];

window.HZK_SITES = [
  /* --- AI 工具 --- */
  { n: "DeepSeek", u: "https://chat.deepseek.com", c: "AI 工具", s: "对话助手", d: "国产开源大模型，深度思考加联网搜索，日常问答免费够用" },
  { n: "Kimi", u: "https://www.kimi.com", c: "AI 工具", s: "对话助手", d: "长文本阅读和资料总结一把好手，丢几篇长文进去也不在话下" },
  { n: "豆包", u: "https://www.doubao.com", c: "AI 工具", s: "对话助手", d: "字节的 AI 助手，对话、写作、语音、画图都能干" },
  { n: "通义", u: "https://www.tongyi.com", c: "AI 工具", s: "对话助手", d: "阿里通义千问，文档解析、会议纪要、翻译很顺手" },
  { n: "ChatGPT", u: "https://chatgpt.com", c: "AI 工具", s: "对话助手", d: "OpenAI 的对话助手，通用能力的标杆，需自备海外网络" },
  { n: "Claude", u: "https://claude.ai", c: "AI 工具", s: "对话助手", d: "Anthropic 出品，长文写作和代码理解见长，需自备海外网络" },
  { n: "Perplexity", u: "https://www.perplexity.ai", c: "AI 工具", s: "搜索与绘画", d: "带来源引用的 AI 搜索，查资料比翻十个网页快" },
  { n: "Midjourney", u: "https://www.midjourney.com", c: "AI 工具", s: "搜索与绘画", d: "AI 绘画标杆，出图审美在线，需自备海外网络" },
  { n: "OpenRouter", u: "https://openrouter.ai", c: "AI 工具", s: "模型与接口", d: "一个接口调用多家大模型，按量付费，适合接进自己的小工具" },
  { n: "Gladia", u: "https://www.gladia.io", c: "AI 工具", s: "模型与接口", d: "语音转文字与音频理解 API，整理会议录音时可以用" },

  /* --- 设计灵感 --- */
  { n: "站酷 ZCOOL", u: "https://www.zcool.com.cn", c: "设计灵感", s: "作品社区", d: "国内设计师作品与素材社区，找灵感、看作品集常来" },
  { n: "花瓣", u: "https://huaban.com", c: "设计灵感", s: "作品社区", d: "图片采集与画板整理，做设计前先建个灵感画板" },
  { n: "Figma", u: "https://www.figma.com", c: "设计灵感", s: "工具与资源", d: "在线协同 UI 设计，一个人用免费版也够" },
  { n: "即时设计", u: "https://js.design", c: "设计灵感", s: "工具与资源", d: "国产在线 UI 设计工具，个人免费，中文界面更顺手" },
  { n: "Canva 可画", u: "https://www.canva.cn", c: "设计灵感", s: "工具与资源", d: "在线海报、PPT、封面模板，拖拖拽拽就出图" },
  { n: "iconfont", u: "https://www.iconfont.cn", c: "设计灵感", s: "工具与资源", d: "阿里矢量图标库，海量图标在线改色下载，注意一下授权" },

  /* --- 开发编程 --- */
  { n: "GitHub", u: "https://github.com", c: "开发编程", s: "代码社区", d: "全球最大的代码托管与开源社区，学技术绕不开" },
  { n: "Stack Overflow", u: "https://stackoverflow.com", c: "开发编程", s: "代码社区", d: "报错信息直接搜这里，八成有人问过同样的问题" },
  { n: "掘金", u: "https://juejin.cn", c: "开发编程", s: "代码社区", d: "国内前端与全栈技术社区，中文文章更新快" },
  { n: "CodePen", u: "https://codepen.io", c: "开发编程", s: "代码社区", d: "在线写 HTML/CSS/JS 看效果，做小 demo 特别方便" },
  { n: "MDN", u: "https://developer.mozilla.org/zh-CN/", c: "开发编程", s: "文档教程", d: "前端与 Web 标准最权威的文档，查 API 首选" },
  { n: "Vue 文档", u: "https://cn.vuejs.org", c: "开发编程", s: "文档教程", d: "Vue 3 官方中文文档，教程写得清楚适合入门" },
  { n: "React 文档", u: "https://zh-hans.react.dev", c: "开发编程", s: "文档教程", d: "新版 React 官方中文文档，概念讲得比旧版明白" },
  { n: "Tailwind CSS", u: "https://tailwindcss.com", c: "开发编程", s: "文档教程", d: "原子化 CSS 框架，写样式快、文档可边看边试" },
  { n: "菜鸟教程", u: "https://www.runoob.com", c: "开发编程", s: "文档教程", d: "编程入门速查手册，语法忘了随手翻一翻" },
  { n: "力扣 LeetCode", u: "https://leetcode.cn", c: "开发编程", s: "刷题练习", d: "刷算法题、准备笔试面试的中文站" },

  /* --- 学习提升 --- */
  { n: "哔哩哔哩", u: "https://www.bilibili.com", c: "学习提升", s: "视频课程", d: "别只当它是追番的，上面免费教程和网课比想象中多" },
  { n: "中国大学 MOOC", u: "https://www.icourse163.org", c: "学习提升", s: "视频课程", d: "名校公开课，从通识到专业课都有，多数免费旁听" },
  { n: "网易公开课", u: "https://open.163.com", c: "学习提升", s: "视频课程", d: "国内外名校公开课与 TED 演讲，晚自习式的存在" },
  { n: "可汗学院", u: "https://zh.khanacademy.org", c: "学习提升", s: "视频课程", d: "数学、科学等基础学科免费课程，从零补起" },
  { n: "维基百科", u: "https://zh.wikipedia.org", c: "学习提升", s: "百科问答", d: "查概念、查背景的起点，注意甄别条目来源" },
  { n: "知乎", u: "https://www.zhihu.com", c: "学习提升", s: "百科问答", d: "专业问题和经验分享，搜之前先看高赞答案" },

  /* --- 效率办公 --- */
  { n: "Notion", u: "https://www.notion.so", c: "效率办公", s: "文档笔记", d: "笔记、文档、数据库、任务看板全塞进一个工作区" },
  { n: "飞书", u: "https://www.feishu.cn", c: "效率办公", s: "文档笔记", d: "文档、表格、会议、机器人一站式，个人也能免费用" },
  { n: "腾讯文档", u: "https://docs.qq.com", c: "效率办公", s: "文档笔记", d: "在线表格文档，多人同时改不打架，微信里就能开" },
  { n: "语雀", u: "https://www.yuque.com", c: "效率办公", s: "文档笔记", d: "知识库和文档写得舒服，适合长期整理笔记" },
  { n: "幕布", u: "https://mubu.com", c: "效率办公", s: "文档笔记", d: "大纲式笔记，一键切换成思维导图" },
  { n: "ProcessOn", u: "https://www.processon.com", c: "效率办公", s: "画图与二维码", d: "在线流程图、思维导图、架构图，模板很多" },
  { n: "Excalidraw", u: "https://excalidraw.com", c: "效率办公", s: "画图与二维码", d: "手绘风白板，画架构图和草图的效率神器，免登录" },
  { n: "草料二维码", u: "https://cli.im", c: "效率办公", s: "画图与二维码", d: "把文字、网址、文件生成二维码，永久免费够用" },
  { n: "图吧工具箱", u: "https://www.tbtool.cn", c: "效率办公", s: "系统工具", d: "硬件玩家工具箱，验机、烤机、查配置一站式" },
  { n: "BCUninstaller", u: "https://www.bcuninstaller.com", c: "效率办公", s: "系统工具", d: "开源卸载工具，批量卸载并清理残留" },
  { n: "SpaceSniffer", u: "https://www.space-sniffer.com", c: "效率办公", s: "系统工具", d: "磁盘空间可视化分析，一眼看出谁占了硬盘" },

  /* --- 图片视频 --- */
  { n: "TinyPNG", u: "https://tinypng.com", c: "图片视频", s: "在线工具", d: "在线压缩 PNG / JPG / WebP，几乎看不出损失" },
  { n: "Photopea", u: "https://www.photopea.com", c: "图片视频", s: "在线工具", d: "网页版 PS，免安装，能直接打开 PSD 和 XD 文件" },
  { n: "remove.bg", u: "https://www.remove.bg", c: "图片视频", s: "在线工具", d: "AI 一键抠图，头发丝也能处理得差不多" },
  { n: "Convertio", u: "https://convertio.co/zh/", c: "图片视频", s: "在线工具", d: "在线文件格式转换，文档、图片、音视频都支持" },
  { n: "稿定设计", u: "https://www.gaoding.com", c: "图片视频", s: "模板剪辑", d: "电商图、海报、公众号封面模板，改字就能用" },
  { n: "剪映", u: "https://www.capcut.cn", c: "图片视频", s: "模板剪辑", d: "剪映官网，手机和电脑都能下，字幕和模板省事" },

  /* --- 资源素材 --- */
  { n: "Pexels", u: "https://www.pexels.com", c: "资源素材", s: "素材图库", d: "免费可商用的图片和视频素材库，画质比想象中好" },
  { n: "Unsplash", u: "https://unsplash.com", c: "资源素材", s: "素材图库", d: "免费高清摄影图库，配图、封面不用再愁" },
  { n: "Mixkit", u: "https://mixkit.co", c: "资源素材", s: "素材图库", d: "免费视频片段、音乐和片头模板，做视频缺素材来这" },
  { n: "Google Fonts", u: "https://fonts.google.com", c: "资源素材", s: "字体字库", d: "海量免费开源字体，网页和设计都能直接用" },
  { n: "字由", u: "https://www.hellofont.cn", c: "资源素材", s: "字体字库", d: "中文字体预览与激活工具，方便找可商用字体" },

  /* --- 社区资讯 --- */
  { n: "少数派", u: "https://sspai.com", c: "社区资讯", s: "数码与产品", d: "数字生活与效率工具指南，找好用软件常来" },
  { n: "即刻", u: "https://okjike.com", c: "社区资讯", s: "数码与产品", d: "年轻人同好社区，发现新鲜事和好用小工具的窗口" },
  { n: "V2EX", u: "https://www.v2ex.com", c: "社区资讯", s: "数码与产品", d: "程序员和数码爱好者的茶水间，偶尔有宝藏帖子" },
  { n: "Product Hunt", u: "https://www.producthunt.com", c: "社区资讯", s: "数码与产品", d: "全球新产品发布社区，看别人怎么做独立产品" },
  { n: "豆瓣", u: "https://www.douban.com", c: "社区资讯", s: "书影音", d: "书影音评分和小组讨论，决定看什么之前先查分" },

  /* --- 动漫游戏（只收正版与资料站） --- */
  { n: "Bangumi 番组计划", u: "https://bgm.tv", c: "动漫游戏", s: "评分数据库", d: "中文二次元作品数据库与评分交流，追番前先查分" },
  { n: "MyAnimeList", u: "https://myanimelist.net", c: "动漫游戏", s: "评分数据库", d: "全球最活跃的动漫数据库与社区，英文条目很全" },
  { n: "AniList", u: "https://anilist.co", c: "动漫游戏", s: "评分数据库", d: "界面现代的番剧记录工具，能同步观看进度" },
  { n: "VNDB", u: "https://vndb.org", c: "动漫游戏", s: "评分数据库", d: "视觉小说资料库，查作品信息、评分和制作阵容" },
  { n: "哔哩哔哩番剧", u: "https://www.bilibili.com/anime/", c: "动漫游戏", s: "正版观看", d: "正版新番与经典番剧在线观看，弹幕氛围独一份" },
  { n: "AcFun 番剧", u: "https://www.acfun.cn", c: "动漫游戏", s: "正版观看", d: "国内老牌弹幕网站，部分番剧独播，追番备选" },
  { n: "萌娘百科", u: "https://zh.moegirl.org.cn", c: "动漫游戏", s: "资料百科", d: "二次元梗、角色与作品设定的中文百科" },
  { n: "THBWiki", u: "https://thwiki.cc", c: "动漫游戏", s: "资料百科", d: "东方 Project 中文维基，设定和资料非常细" },
  { n: "SF轻小说", u: "https://www.sfacg.com", c: "动漫游戏", s: "正版阅读", d: "国内正版原创轻小说平台，也能看部分日系授权作品" },
  { n: "刺猬猫", u: "https://www.ciweimao.com", c: "动漫游戏", s: "正版阅读", d: "二次元向正版原创小说平台，同人与轻小说多" },

  /* --- 我的世界 --- */
  { n: "MC百科", u: "https://www.mcmod.cn", c: "我的世界", s: "模组与整合包", d: "最大的 Minecraft 中文模组百科，查模组资料先来这" },
  { n: "BBSMC", u: "https://bbsmc.net", c: "我的世界", s: "模组与整合包", d: "Minecraft 模组与整合包社区，找包、反馈问题都方便" },
  { n: "XyeBBS", u: "https://www.xyebbs.com", c: "我的世界", s: "模组与整合包", d: "我的世界中文论坛，整合包和服务器玩法交流" },
  { n: "Modrinth", u: "https://modrinth.com", c: "我的世界", s: "模组与整合包", d: "现代 MC 模组与整合包平台，资源开源、下载快" },
  { n: "CurseForge", u: "https://www.curseforge.com", c: "我的世界", s: "模组与整合包", d: "大型模组与整合包社区，MC 和各类游戏都覆盖" },
  { n: "PaperMC", u: "https://papermc.io", c: "我的世界", s: "服务端与加载器", d: "高性能 Minecraft 服务端 Paper 官网，开服首选" },
  { n: "FabricMC", u: "https://fabricmc.net", c: "我的世界", s: "服务端与加载器", d: "轻量模组加载器 Fabric 官网，下载安装器与开发文档" },
  { n: "Adoptium", u: "https://adoptium.net", c: "我的世界", s: "版本与运行环境", d: "Temurin 官方 JDK 下载，新版 MC 运行必备" },
  { n: "Oracle Java 下载", u: "https://www.oracle.com/java/technologies/downloads/", c: "我的世界", s: "版本与运行环境", d: "Oracle 官方 Java 与旧版 JDK 归档下载" },
  { n: "Java 官网", u: "https://www.java.com/zh-CN/", c: "我的世界", s: "版本与运行环境", d: "给旧启动器补 Java 运行时的官方入口" },
  { n: "MCAPPX 版本库", u: "https://mcappx.com", c: "我的世界", s: "版本与运行环境", d: "Minecraft 各版本整理与启动器下载" },
  { n: "Planet Minecraft", u: "https://www.planetminecraft.com", c: "我的世界", s: "地图与联机", d: "下载地图、皮肤和材质包" },
  { n: "Chunk Base", u: "https://www.chunkbase.com", c: "我的世界", s: "地图与联机", d: "群系、史莱姆区块、要塞在线查询工具，开图必备" },
  { n: "樱花内网穿透", u: "https://www.natfrp.com", c: "我的世界", s: "地图与联机", d: "免费内网穿透与端口映射，和基友远程联机开服用" },

  /* --- VRChat --- */
  { n: "VRChat 官网", u: "https://www.vrchat.com", c: "VRChat", s: "官方入口", d: "VRChat 官网，下载客户端、注册账号与看公告" },
  { n: "VRChat 汉化文档", u: "https://docs.vrczh.org", c: "VRChat", s: "中文资料", d: "VRChat 中文汉化文档中心，新手入门与 Udon 教程" },
  { n: "VCC 镜像", u: "https://vcc.vrczh.org", c: "VRChat", s: "中文资料", d: "VPM 仓库镜像列表，下载插件和模型包更顺" },
  { n: "BOOTH", u: "https://booth.pm/zh-cn", c: "VRChat", s: "模型与素材", d: "日本创作者市集，VRChat 模型、服饰和世界素材很多" },
  { n: "Sketchfab", u: "https://sketchfab.com", c: "VRChat", s: "模型与素材", d: "3D 模型展示与下载社区，找场景和道具常用" },
  { n: "Poly Haven", u: "https://polyhaven.com", c: "VRChat", s: "模型与素材", d: "CC0 高清 HDRI、贴图和模型，做世界环境免费用" },
  { n: "Unity Asset Store", u: "https://assetstore.unity.com", c: "VRChat", s: "模型与素材", d: "Unity 官方资源商店，插件、材质、模型都有" },
  { n: "Modular Avatar", u: "https://modular-avatar.nadena.dev", c: "VRChat", s: "工具与联机", d: "模块化化身工具，非破坏式地组合 Avatar 部件" },
  { n: "Tailscale", u: "https://tailscale.com/download", c: "VRChat", s: "工具与联机", d: "轻松组虚拟局域网，远程连自己电脑和联机调试" },
  { n: "SlimeVR", u: "https://slimevr.dev", c: "VRChat", s: "工具与联机", d: "开源 VR 全身追踪方案，自己就能攒一套追踪器" },

  /* --- 游戏娱乐（只收正版平台与比价） --- */
  { n: "Steam", u: "https://store.steampowered.com", c: "游戏娱乐", s: "游戏平台", d: "全球最大的 PC 游戏平台，买游戏、创意工坊和社区都在这" },
  { n: "Epic Games Store", u: "https://store.epicgames.com/zh-CN/", c: "游戏娱乐", s: "游戏平台", d: "每周送免费游戏，独占新作也不少" },
  { n: "itch.io", u: "https://itch.io", c: "游戏娱乐", s: "游戏平台", d: "独立游戏与实验作品聚集地，有大量免费游戏和素材" },
  { n: "GOG", u: "https://www.gog.com", c: "游戏娱乐", s: "游戏平台", d: "老游戏正版修复、无 DRM 下载的好去处" },
  { n: "Roblox", u: "https://www.roblox.com", c: "游戏娱乐", s: "游戏平台", d: "沙盒创作平台，玩家自己做地图和玩法" },
  { n: "暴雪战网", u: "https://www.blizzard.com/zh-cn/", c: "游戏娱乐", s: "游戏平台", d: "暴雪游戏官方站点，魔兽、守望、暗黑等入口" },
  { n: "SteamDB", u: "https://steamdb.info", c: "游戏娱乐", s: "比价与资料", d: "查 Steam 史低价格、促销记录和更新数据" },
  { n: "IsThereAnyDeal", u: "https://isthereanydeal.com", c: "游戏娱乐", s: "比价与资料", d: "跨平台游戏比价，买前看看哪家最便宜" }
];
