/* =========================================================================
   PROJECT ARCLIGHT · 内容数据层 (single source of truth)
   -------------------------------------------------------------------------
   定位：不描述系统，只描述决策那一刻。
   主旨：把事实摆齐，判断留给经营者；不替你做事，不替任何岗位。
   方法：三层（打通 / 推演 / 判断）＋ FDE 前线工程师进场。
   站点结构：
   · 主站 = PROJECT ARCLIGHT → 首页 / 产品 / 品牌 / BLOG / 联系我们
   · ARC CORE子站 = PROJECT ARCLIGHT的旗舰会员产品 → 关于ARC CORE / 课程系列 / 会员中心
   账号体系：
   · 门户账号 = ARC CORE账号，注册用手机号（不用邮箱）。
   · 企业主购入ARC CORE后可做企业认证，认证后获得子账号权益并可下发给团队。
   未来接后端时：把 window.ARCLIGHT 换成 fetch('/api/content').then(r=>r.json())
   ========================================================================= */
window.ARCLIGHT = {
  /* 内测期后端在别的域名时填这里，例如 'https://api.example.com/api'；
     备案通过、后端回到同域后改回空字符串 */
  apiBase: "/api",

  legal: { icp: "", police: "" },   /* 备案号下来后填这里，例如 "苏ICP备2026xxxxxx号-1" */

  meta: {
    contentVersion: "v5.1.0",
    lastUpdated: "2026-12-04",
    company: "PROJECT ARCLIGHT",
    companyLatin: "ARCLIGHT",
    companyDesc: "让每一项决策都经得起检验",
    slogan: "让每一项决策都经得起检验",
    category: "让每一项决策都经得起检验",
    categoryLatin: "ARCLIGHT",
    brand: "ARCLIGHT",
    brandCN: "ARC CORE",
    product: "ARC CORE · 年度护航",
    productLatin: "ARCLIGHT",
    productSlogan: "一次进场，全年校准",
    productCredit: "旗舰会员产品 · 年度护航",
    scope: "企业级 · 线下进场 + 全年可排期"
  },

  /* ---------------- 主导航 ---------------- */
  nav: [
    { label: "首页", href: "index.html", key: "home" },
    { label: "产品", href: "product.html", key: "product" },
    { label: "ARC CORE", href: "arclight.html", key: "arclight" },
    { label: "NEWS", href: "blog.html", key: "blog" },
    { label: "系统说明", href: "system.html", key: "system" },
    { label: "联系我们", href: "contact.html", key: "contact" }
  ],

  /* -------- ARC CORE子站二级导航 -------- */
  arclightNav: [
    { label: "关于ARC CORE", href: "arclight.html", key: "arclight", note: "给经营者的全年校准" },
    { label: "课程系列", href: "courses.html", key: "courses", note: "当前系列 · 效能变革" },
    { label: "会员中心", href: "member.html", key: "member", note: "权益与学习进度" }
  ],
  productPages: ["product", "build", "arclight", "courses", "member", "login", "register", "system"],

  navDropdowns: {
    product: {
      kicker: "两条路径",
      note: "想在一年里持续校准判断，走ARC CORE；有一个具体的经营问题要算清，走PLATO。",
      items: [
        {
          no: "01", t: "ARC CORE", sub: "ARCLIGHT · FLAGSHIP",
          d: "一年，AI 赋能，协同共进。每月一次校准，把上个月的判断拿出来复核。",
          tags: ["一次进场", "全年校准", "陪跑"],
          href: "arclight.html", cta: "了解ARC CORE"
        },
        {
          no: "02", t: "PLATO", sub: "PLATO",
          d: "进场，搭起来，交出去。把散落的经营数据接成一条能走的线，按约定验收。",
          tags: ["进场", "定判断", "交出去"],
          href: "build.html", cta: "了解PLATO"
        }
      ]
    }
  },

  hero: {
    kicker: "ARCLIGHT · OPERATING INTELLIGENCE PLATFORM",
    titleLines: ["PROJECT ARCLIGHT —", "把经营数据，变成经营判断"],
    desc: "把分散的经营事实接成一份，把经营结构建起来，让领导者的判断快一步、准一步。旗舰会员产品「ARC CORE」，一次进场，全年校准。",
    primaryCta: { label: "看平台怎么建", href: "product.html" },
    secondaryCta: { label: "了解ARC CORE", href: "arclight.html" },
    coverPrompt: "abstract dark technology key visual, near black background, luminous flowing teal and cyan light ribbons sweeping diagonally, turquoise glow trails with bokeh particles, deep blue hints, minimal geometric, subtle film grain, high end conference stage aesthetic, cinematic, no text",
    coverSize: "landscape_16_9"
  },

  /* ---------------- 首页跑马灯 ---------------- */
  ticker: [
    "ARCLIGHT",
    "强化领导者的判断",
    "经营提效",
    "同一个经营事实",
    "可推演 · 可追溯",
    "判断留痕",
    "不替代任何岗位",
    "不做外包"
  ],

  palette: [
    { name: "Void", hex: "#000407", use: "页面主背景 · 近黑" },
    { name: "Abyss", hex: "#002C30", use: "深松石 · 区块底" },
    { name: "Pipeline", hex: "#015C61", use: "松石 · 分隔与描边" },
    { name: "Tide", hex: "#028C7B", use: "青绿 · 渐变的落点" },
    { name: "Signal", hex: "#02C0BF", use: "品牌主色 · 青" },
    { name: "Arc", hex: "#30DCD5", use: "高亮色 · 亮青（唯一强调色）" },
    { name: "Deep Blue", hex: "#0460A6", use: "蓝 · 渐变收尾" },
    { name: "Slate", hex: "#45484A", use: "中性灰 · 辅助说明" }
  ],

  stats: [
    { k: "三层", v: "打通 · 推演 · 判断" },
    { k: "一个原则", v: "不替代任何岗位" },
    { k: "全年", v: "持续校准经营判断" },
    { k: "一条底线", v: "决策权始终在经营者手里" }
  ],

  pillars: [
    { no: "01", t: "打通", d: "同一个经营事实", desc: "把 ERP、MES、CRM、供应链与表格接成同一份经营事实。同一件事不再有八个版本，经营者与一线看同一个数。" },
    { no: "02", t: "推演", d: "算在决策之前", desc: "把客户、订单、产能、库存、成本连成一张可推演的结构。不是看上周的汇总，是算「如果这样做，三个月后会怎样」。" },
    { no: "03", t: "判断", d: "决策权在人", desc: "结论连同依据一起摆到经营者面前。决策留痕、责任到人。平台给依据，人给结论。" }
  ],

  services: [
    { no: "01", icon: "flow", t: "经营数据打通", d: "ERP、MES、CRM、供应链与表格，接成同一份经营事实。口径一次对齐，此后谁看都是同一个数。" },
    { no: "02", icon: "chart", t: "经营视图与推演", d: "把客户、订单、产能、库存、成本连成一张结构，在决策之前算清「这样做，三个月后会怎样」。" },
    { no: "03", icon: "cube", t: "经营偏差与预警", d: "不是报表墙，是每个经营单元今天的偏差：哪里在漏、哪里在拖、哪里在涨，以及还来得及改什么。" },
    { no: "04", icon: "book", t: "经营知识沉淀", d: "把定价逻辑、毛利结构、历史取舍沉淀成可追溯的依据。判断不因某个人离开而归零。" },
    { no: "05", icon: "agent", t: "判断到执行的协同", d: "判断一旦做出，任务、责任与时限落到人，执行进展回到同一张视图。协同的是动作，不是判断权。" },
    { no: "06", icon: "shield", t: "季度复盘与校准", d: "每个季度把上季度的判断拿出来复核：做对了什么、做偏了什么。" }
  ],

  capabilityFlow: [
    { no: "01", t: "进场", d: "120 分钟，和经营者一起看三张表：订单、产能、成本。哪个数对不上，问题就出在哪里。" },
    { no: "02", t: "定判断", d: "把最要紧的那个经营问题写成一句可验证的话。例如：交付延期，是产能不够，还是排产口径不一致。" },
    { no: "03", t: "建平台", d: "先接经营事实，再建经营结构，让这一个问题在一张视图里能被算清楚、被追溯。" },
    { no: "04", t: "交出去", d: "结构、口径与判断方法交给你的团队，我们退出。平台留下，判断权始终在经营者手里。" }
  ],

  /* 首页 · 案例（标题讲经营判断的变化，数字为客户确认口径） */
  cases: [
    {
      no: "01", industry: "精密制造 · 质量成本", client: "某精密制造集团（应客户要求匿名）",
      title: "报价单里的质量成本",
      metrics: [{ k: "−68%", v: "报告编写工时 · 客户确认口径" }, { k: "3 天 → 2 小时", v: "出报告周期" }],
      tags: ["经营事实", "可追溯"],
      desc: "过去报价靠经验，返工与判罚是事后成本。质检数据接进经营视图后，同类批次的历史代价在报价阶段可见。报告编写工时 −68%，出报告从 3 天缩短到 2 小时。",
      coverPrompt: "dark industrial technology visual, near black background, glowing teal data streams over abstract production line, cyan light lines, minimal geometric, film grain, no text"
    },
    {
      no: "02", industry: "连锁零售 · 门店经营", client: "某连锁零售品牌（应客户要求匿名）",
      title: "可复制的门店参数",
      metrics: [{ k: "12 个", v: "经营单元自主复制" }, { k: "−52%", v: "督导重复答疑" }],
      tags: ["经营结构", "可复制"],
      desc: "排班与要货过去凭店长手感，换个人就换一套做法。把经验变成结构里的参数后，12 个经营单元自主复制，督导重复答疑 −52%。",
      coverPrompt: "dark retail technology visual, near black, glowing turquoise store grid and flow lines, cyan rim light, minimal, film grain, no text"
    },
    {
      no: "03", industry: "企业服务 · 经营协同", client: "某专业服务机构（应客户要求匿名）",
      title: "会议结束时的责任人",
      metrics: [{ k: "5 步", v: "转写 · 切题 · 定人 · 派发 · 回溯" }, { k: "+2.6 倍", v: "议题关闭速度 · 客户确认口径" }],
      tags: ["协同", "留痕"],
      desc: "决定、责任人与时限同一次会议里落定，进展回到同一张视图。议题关闭速度 +2.6 倍。",
      coverPrompt: "dark editorial technology visual, near black, luminous cyan waveform converting into task cards, turquoise glow, minimal, grain, no text"
    }
  ],

  brandIntro: {
    lead: "经营者的判断，卡在看不见的地方。数据分散在 ERP、MES、CRM 和几十张表里：经营者看到的是上周的汇总，一线看到的是另一个版本。于是最重要的判断，只能靠经验和会议。",
    points: [
      { t: "做过什么", d: "2023 年起，为制造、零售、专业服务三类客户接过经营事实。第一条线跑在精密制造的质量成本上。" },
      { t: "怎么做的", d: "工程师进现场，先接事实，再建结构，最后把方法交出去。一个季度跑通第一条线。" },
      { t: "边界", d: "不做外包，不接执行层的活。平台交付后归客户。" }
    ],
    naming: [
      { t: "未来", d: "面向 AI 的下一个时代，" },
      { t: "涌现", d: "Emergence —— 判断力在组织里自己长出来的那一刻。" }
    ],
    mission: "让每一项决策都经得起检验。"
  },

  brandStory: [
    { date: "2023 · 第一条线", t: "经营数据第一次走进决策", d: "为一家制造企业把质检结论接进经营视图。质量成本第一次能在报价阶段被看见——也是那一年我们确认：价值不在生成，在于让被切碎的判断重新连起来。" },
    { date: "2024 · 打通", t: "同一份经营事实", d: "ERP、MES、CRM、供应链与表格接成同一份事实。同一件事不再有八个版本，同一个数不再靠在会议室里对出来。" },
    { date: "2025 · 推演", t: "从看汇总，到算未来", d: "把客户、订单、产能、库存、成本连成可推演的结构。经营者的提问方式变了：不再问「上个月怎么样」，而是问「这样做，三个月后会怎样」。" },
    { date: "2026 · 产品化", t: "ARC CORE上线", d: "把一年的校准做成产品：一次进场，之后每月一次。企业认证后可下发子账号。" }
  ],

  /* BLOG：从「新闻聚合」改为「我们的判断」 */
  blog: {
    week: { no: "47", range: "2026.11.16 — 11.22", updated: "2026-11-19" },

    /* 01 · 每周大事件 */
    events: [
      {
        date: "2026-11-19", tag: "资本市场", source: "新浪财经 · 每日经济新闻",
        title: "Anthropic 挂牌纳斯达克，估值 1.4 万亿",
        summary: "发行 8.25 亿股 A 类股，定价区间 70–78 美元，超额认购 10–20 倍。第一个由公开市场直接资助的前沿实验室。",
        prompt: "dark financial technology visual, near black, glowing cyan candlestick chart rising into light, turquoise glow, minimal editorial, film grain, no text"
      },
      {
        date: "2026-11-11", tag: "模型", source: "OpenRouter · Google AI Studio",
        title: "谷歌发布 Gemini 4 Carbon",
        summary: "100 万 token 上下文，主打编码、智能体与复杂推理。已在 Google AI Studio 与 OpenRouter 开放。",
        prompt: "dark tech visual, near black, glowing turquoise carbon lattice with cyan light lines, minimal geometric, film grain, no text"
      },
      {
        date: "2026-11-17", tag: "算力", source: "搜狐科技",
        title: "英伟达推出 Vera CPU 机架平台",
        summary: "面向高性能计算，官方称能效比 x86 提升一倍。戴尔、HPE、联想、Supermicro 供货。",
        prompt: "dark hardware visual, near black, glowing teal server rack with cyan edge light, minimal, film grain, no text"
      },
      {
        date: "2026-11-18", tag: "硬件", source: "每日经济新闻",
        title: "OpenAI 首款硬件拟年底出货",
        summary: "立讯精密独家承担整机制造。形态据称为无屏、语音交互的随身设备，官方尚未确认。",
        prompt: "dark product visual, near black, glowing turquoise torus object with soft cyan rim light, minimal, film grain, no text"
      }
    ],

    /* 02 · 潮流资讯 */
    trending: [
      { date: "2026-11-11", tag: "产品", title: "Claude 进入会议", summary: "Meetings、Whiteboards、Sheets 上线，会议结论直接落进表格。", source: "The Tech Pulse" },
      { date: "2026-11-10", tag: "定价", title: "Meta 推出轻量智能体模型 Muse Ember", summary: "输入成本压到每百万 token 0.1 美元，冲的是高频智能体任务。", source: "华为云社区" },
      { date: "2026-11-10", tag: "模型", title: "百度 ERNIE 5.5 Flash 上 OpenRouter", summary: "100 万 token 上下文，主打编码、智能体与深度研究。", source: "daily-diff" },
      { date: "2026-11-16", tag: "算力", title: "谷歌 Ironwood TPU 跑出智能体 RL 基准", summary: "640 块 TPU 在 18.02 分钟内达到目标准确率，训练等待占比低于 3%。", source: "搜狐科技" },
      { date: "2026-11-16", tag: "硬件", title: "AI 眼镜上半年出货同比 +263%", summary: "Meta 占全球出货九成以上，无屏品类占总量 96%。", source: "Counterpoint" },
      { date: "2026-11-17", tag: "标准", title: "工信部批复 274 项行业标准", summary: "含《具身智能数据生成系统技术要求》，电子与通信行业占 157 项。", source: "工信部" }
    ],

    /* 03 · 前沿项目 */
    projects: [
      {
        name: "ARTEMIS", tag: "Google · Apache-2.0",
        summary: "一句话让 AI 操作安卓真机：自己看屏、定位、点击、滑动。AndroidWorld 完成率 99% 以上，原生 MCP，可接进 Claude Code 与 Codex。",
        url: "https://github.com/google-research/artemis"
      },
      {
        name: "OpenHands", tag: "开源 · MIT",
        summary: "开源软件开发智能体，执行真实工程任务而不只是给建议，可自由切换 Claude、GPT 或本地模型。",
        url: "https://github.com/All-Hands-AI/OpenHands"
      },
      {
        name: "OpenManus", tag: "开源 · MIT",
        summary: "MetaGPT 团队发起的通用 Agent 框架，无需邀请码即可复现「规划 + 交付成果」的完整链路。",
        url: "https://github.com/FoundationAgents/OpenManus"
      },
      {
        name: "Gemini Robotics 2.5 / GR00T 2", tag: "机器人",
        summary: "两周内相继发布，机器人「大脑」进展明显；瓶颈转移到了真机触觉数据的供给。",
        url: "https://deepmind.google/"
      }
    ]
  },

  contact: {
    lead: "先做一次诊断，不谈方案。我们会先问你三个问题：哪个数你不敢在会上被追问、它为什么算不清、现在靠谁在算。",
    channels: [
      { no: "01", t: "预约一次进场", d: "120 分钟，看订单、产能、成本三张表。", action: { label: "写邮件", href: "mailto:hello@example.com" } },
      { no: "02", t: "ARC CORE", d: "咨询、续费与团队席位。", action: { label: "查看ARC CORE", href: "arclight.html" } },
      { no: "03", t: "内容与课程", d: "课程合作、讲师邀约、内容共建。", action: { label: "查看课程系列", href: "courses.html" } }
    ],
    info: [
      { k: "邮箱", v: "hello@example.com" },
      { k: "微信", v: "arc-demo" },
      { k: "地址", v: "上海 · 到访请提前预约" }
    ],
    form: {
      title: "告诉我们一个数",
      note: "提交后仅用于本次业务联系，不会对外共享。",
      fields: [
        { name: "name", label: "称呼", type: "text", placeholder: "你的称呼", required: true },
        { name: "company", label: "公司", type: "text", placeholder: "公司名称", required: true },
        { name: "phone", label: "手机号", type: "tel", placeholder: "11 位手机号", required: true },
        { name: "industry", label: "行业", type: "text", placeholder: "如：精密制造 / 连锁零售", required: false },
        { name: "need", label: "哪个数算不清", type: "textarea", placeholder: "一句话即可，例如：交付到底卡在哪一段，每次开会各说各的", required: true }
      ]
    }
  },

  /* ARC CORE权益：逐条对齐《服务权益清单》（次数 / 权益 / 形态）
     —— 这一组就是「会员是什么」那一段的全部内容，改权益只改这里 */
  benefits: [
    { n: "1 次", t: "AI 起航体检 + 年度决策会诊", d: "全年唯一一次线下，共 90 分钟：访谈 60 分钟 + 会诊 30 分钟，不限地区。", form: "线下" },
    { n: "1 份", t: "AI 体检报告", d: "书面报告，5 个工作日内交付，含「下一步可落地场景清单」。", form: "报告" },
    { n: "12 期", t: "护航月度课堂", d: "线上直播，可回放，每月 1 期，全年 12 期。", form: "直播" },
    { n: "4 次", t: "季度护航答疑会", d: "线上，每季度 1 次，问题提前提交，当次讲透。", form: "直播" },
    { n: "16 门", t: "AI 在线课程", d: "配 10 个学习账号／年，团队可反复看、反复用。", form: "点播" },
    { n: "1 场", t: "专属线上内训", d: "1 场，按企业需求量身定制，线上 90 分钟，可 30 人参加。", form: "线上" },
    { n: "一批", t: "某云厂商试跑额度", d: "云资源 + 大模型代金券，够跑通第一次推演，不用先报预算。", form: "额度" }
  ],

  boundaries: [
    { no: "01", t: "进场一次", d: "全年唯一一次线下，共 90 分钟：访谈 60 分钟 + 会诊 30 分钟，不限地区，差旅据实。需要额外进场，另行预约；每次由同一个人来。" },
    { no: "02", t: "答疑每季度一次", d: "每季度 1 次线上答疑，全年 4 次。问题会前提交，会上讲透；日常不做即时响应，也不含一对一私聊。" },
    { no: "03", t: "内训一场", d: "全年 1 场，线上 90 分钟，可 30 人参加；按企业需求定制，讲什么在开课前和你定。" },
    { no: "04", t: "账号与额度按券面规则", d: "10 个学习账号／年随企业认证下发；某云厂商额度限新开通账号，不折现、不转让，有效期 90 天。" }
  ],

  quota: {
    brief: "",
    issue: {
      title: "发放什么",
      items: [
        "云资源额度：某云厂商的云服务器、GPU 实例、对象存储等基础资源",
        "大模型代金券：可用于主流模型服务商的推理调用，具体以券面载明的规格为准"
      ]
    },
    method: {
      title: "怎么发放",
      items: [
        "签约后提供云账号 UID，3 个工作日内完成绑定",
        "额度直接发到客户自己的账号，自行查看与使用"
      ]
    },
    rules: {
      title: "使用规则",
      items: [
        "有效期 90 天，建议尽早用掉",
        "限指定机型与指定模型，以券面说明为准",
        "限新开通，同一企业不重复享受",
        "不可提现、不可转让、不与其他优惠叠加",
        "逾期未用自动作废"
      ]
    },
    twoStage: {
      title: "为什么分两次",
      items: [
        { t: "签约时 · 试跑额度", d: "小额度，够跑通第一次推演。" },
        { t: "诊断后 · 落地额度", d: "额度更大，绑定具体的平台交付。" }
      ],
      note: "分开发的原因很简单：先验证判断对不对，再决定要不要加码。"
    }
  },

  cost: null,

  /* -------- 企业认证 · 子账号 -------- */
  enterprise: {
    title: "企业认证 · 子账号",
    lead: "手机号注册。完成企业认证后获得 10 个学习账号席位，可下发给管理层。",
    seats: 10,
    steps: [
      { no: "01", t: "手机号注册", d: "用手机号注册并登录。" },
      { no: "02", t: "企业认证", d: "填写企业名称与统一社会信用代码，完成认证后自动获得 10 个子账号席位。" },
      { no: "03", t: "下发子账号", d: "把席位分配给管理层（姓名 + 手机号 + 部门），成员用手机号登录即可使用。" },
      { no: "04", t: "统一查看", d: "主账号在会员中心随时查看每个子账号的权益状态与学习进度。" }
    ],
    rights: [
      "10 个学习账号随企业认证开通，可随时分配与回收。",
      "团队看到同一套：16 门在线课程、12 期月度课堂、4 次季度答疑会、1 场专属内训。",
      "谁学到哪一节、哪个判断偏了，主账号看得见。",
      "人员变动时回收席位，再分给接手的人。"
    ],
    note: "学习账号不额外收费，席位包含在ARC CORE年度服务内；认证信息仅用于权益归属核验。"
  },

  series: [
    {
      id: "arcadia-ai-plus",
      title: "AI+ 旗舰课程：效能变革",
      sub: "ARCADIA AI PLUS · EFFICIENCY",
      level: "旗舰",
      tags: ["系统课", "AI+"],
      credit: "AI+ 旗舰课程",
      updatedAt: "2026-12-02",
      desc: "「AI+ 旗舰课程：效能变革」讲一件事：\n把 AI 从「会聊」变成「能干」。\n共 16 节，前 9 节搭能力——提示词、Agent、工作流、知识库、VibeCoding；后 7 节做落地——把 AI 接进招聘、内容、电商、客服这些真实环节。",
      coverPrompt: "minimal dark abstract course cover, near black background, luminous flowing teal and cyan light ribbon sweeping diagonally, turquoise particles, geometric, editorial, subtle grain, no text",
      lessons: [
        { id: "l01", module: "效能变革", title: "提示词工程", duration: "26:31", video: "/media/course/l01.mp4", free: true, updatedAt: "2026-12-02" },
        { id: "l02", module: "效能变革", title: "Agent智能体通识", duration: "23:29", video: "/media/course/l02.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l03", module: "效能变革", title: "工作流", duration: "28:15", video: "/media/course/l03.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l04", module: "效能变革", title: "知识库", duration: "25:15", video: "/media/course/l04.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l05", module: "效能变革", title: "VibeCoding：用自然语言把想法变成能跑的程序", duration: "25:50", video: "/media/course/l05.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l06", module: "效能变革", title: "AI实习生：让 AI 学会查资料、自主干活，你只验收", duration: "26:04", video: "/media/course/l06.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l07", module: "效能变革", title: "入职培训：给 AI 做「入职培训」，调教成你的专属助手", duration: "25:59", video: "/media/course/l07.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l08", module: "效能变革", title: "正式上岗：给 AI 配齐工具链，让它真正开工", duration: "25:50", video: "/media/course/l08.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l09", module: "效能变革", title: "工位：给 AI 安个工位，搭一个随叫随到的个人工作台", duration: "26:05", video: "/media/course/l09.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l10", module: "增长变革", title: "一人公司实战：用 AI Agent 把自己变成一支团队", duration: "26:02", video: "/media/course/l10.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l11", module: "增长变革", title: "一人公司协作：把「派活→执行→验收→交付」跑成流水线", duration: "25:53", video: "/media/course/l11.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l12", module: "增长变革", title: "一人公司做电商：用 6 套 skill 跑通一整单", duration: "26:11", video: "/media/course/l12.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l13", module: "增长变革", title: "炼出 AI 爆款内容：把内容副业变成可复刻的流水线", duration: "26:23", video: "/media/course/l13.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l14", module: "增长变革", title: "撬动 AI 内容变现：把内容副业变成可提现的生意", duration: "25:58", video: "/media/course/l14.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l15", module: "增长变革", title: "让内容副业自己转：GEO 自动获客版", duration: "26:02", video: "/media/course/l15.mp4", free: false, updatedAt: "2026-12-02" },
        { id: "l16", module: "增长变革", title: "AI效能提升：你当老板+CTO，AI 当你的数字员工", duration: "26:30", video: "/media/course/l16.mp4", free: false, updatedAt: "2026-12-02" },
      ]
    }
  ],

  changelog: [
    { date: "2026-12-04", tag: "权益", text: "会员权益按《服务权益清单》重排：一次体检+会诊、一份体检报告、12 期月度课堂、4 次季度答疑、16 门课程（10 个学习账号）、1 场专属内训、一批某云厂商额度" },
    { date: "2026-11-19", tag: "改版", text: "不再用平台标签定义自己，改为描述决策那一刻" },
    { date: "2026-11-17", tag: "新课", text: "第 16 节上线：年度复盘 · 把判断力变成企业的长期能力" },
    { date: "2026-11-15", tag: "新课", text: "第 15 节上线：数据安全与合规红线" },
    { date: "2026-11-12", tag: "新课", text: "第 13 节上线：让管理层真的用起来" }
  ],

  faq: [
    { q: "你们到底做什么？", a: "从一条流程、一个场景开始，把 AI 搭进业务里：工作流、智能体、企业知识库、数据看板与标准套件，从试点一路陪跑到全面推广。" },
    { q: "ARC CORE和你们是什么关系？", a: "ARC CORE（ARCLIGHT）是旗舰会员产品，由PROJECT ARCLIGHT × ARCADIA 联合出品，是一套「年度 AI 护航服务」：一次到场做体检，交一份体检报告；之后每月一堂月度课堂、每季度一次答疑会，一场专属内训，全年 17 场在线；再配 16 门在线课程（10 个学习账号）和一批某云厂商试跑额度。" },
    { q: "体检那天做什么？", a: "共 90 分钟：访谈 60 分钟 + 会诊 30 分钟。访谈把业务、数据、人这三块对齐，会诊把最该先动的那件事定下来；会后 5 个工作日内交付书面《AI 体检报告》，含「下一步可落地场景清单」。" },
    { q: "内训能讲什么？", a: "1 场，全年 1 场，线上 90 分钟，可 30 人参加。内容按企业需求定制，常见的是把课堂里那一套放到你们自己的场景里讲一遍，讲完就能上手。" },
    { q: "课程更新了要重新下载吗？", a: "不需要。所有课程都来自统一的在线内容库，我们上新后你在网站上即时看到最新版本，无需人工传文件。" },
    { q: "试跑额度怎么用？", a: "签约后提供某云厂商账号 UID，我们 3 个工作日内把券发放到你的账户。按券面规则使用，逾期作废，不折现、不转让。" },
    { q: "答疑能随时找你们吗？", a: "每季度 1 次线上答疑会，全年 4 次，问题请在会前提交；不含日常即时响应、不含一对一私聊。这条边界写进合同，后面才不会有纠纷。" },
    { q: "数据安全怎么保证？", a: "数据不出你的边界，权限按岗位分配，每次机器动作留痕、可回退。签字那一下永远由人来。" }
  ]
};
