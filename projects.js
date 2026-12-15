window.portfolioProjects = [
  {
    id: "ai-native-crm",
    featured: true,
    type: "外贸销售 · CRM Agent",
    title: "AiNativeCrm",
    summary: "把客户会话、商机和政策资料串成一次调查，让销售核对依据、生成跟进建议，并在审批后继续执行。",
    image: "assets/crm-approval.webp",
    alt: "CRM 本地演示中的审批续跑和重试结果，记录两次提交尝试与一个已创建任务",
    tags: ["TypeScript", "Pi Agent", "PostgreSQL"],
    sections: [
      { title: "业务问题", paragraphs: ["外贸销售准备跟进时，要在会话、商机和公司资料之间反复核对。工作台把资料调查、建议生成、修改提案和审批续跑组织成可追踪的任务。"] },
      { title: "我参与的实现", paragraphs: ["保存运行和首个事件后入 PostgreSQL 队列，由独立 Worker 执行并回写失败状态；审批通过后从持久化上下文继续。客户事实由 PostgreSQL 保存，Mem0 辅助召回，WeKnora 用于查找政策和产品资料。", "收集执行状态、耗时和 Token 用量，将脱敏事件投影到 Langfuse。设计 10 条评测器回归样例，结合确定性规则和四维 LLM 评分。"] },
      { title: "演示与验证", paragraphs: ["项目展示包含一次报价调查的本地流程演示，展示来源核对、人工审批、两次提交尝试下只创建一个任务，以及错误事实拦截。客户记忆的两个界面来自真实应用的浏览器验收，使用合成记录。"] }
    ],
    links: [{ label: "打开图文案例", url: "case-study.html" }]
  },
  {
    id: "quoteflow",
    featured: true,
    type: "智能报价 · 销售跟单",
    title: "QuoteFlow",
    summary: "客户在聊天里改了数量，又想沿用昨天的价格。销售可以对照原话核价，确认回复，把成交的报价转成订单，一直跟到尾款收齐。",
    image: "assets/quoteflow-board.png",
    alt: "QuoteFlow 商机看板按草稿、待审核、已审核和已报价排列演示报价，标出金额与跟进日期",
    tags: ["Go", "React", "TypeScript", "Electron"]
  },
  {
    id: "xingyuan",
    type: "电商经营 · 对话查数",
    title: "微盟星元",
    summary: "让店长通过对话查订单、营业额和库存，并拿到带统计口径和数据依据的经营日报。",
    art: "ecommerce",
    tags: ["Agent Skills", "CLI", "JSON Schema"],
    sections: [
      { title: "业务问题", paragraphs: ["店长要查昨天的营业额、订单量和库存，往往需要在多个后台页面来回核对。星元把查询和日报摘要组织成对话流程。"] },
      { title: "我参与的实现", paragraphs: ["编写经营 Skill，将店铺、日期和指标适配到已有 CLI，解析数值、单位、统计时间和异常状态。复用服务端授权限制店铺访问范围，程序提供计算结果和缺项，模型负责组织摘要。"] },
      { title: "回归检查", paragraphs: ["用经营场景核对实际选择的店铺、日期、工具参数和回答依据。对真实零值、空结果、缺字段和调用失败分别处理，避免日报把查询失败说成零营业额。"] }
    ]
  },
  {
    id: "welllog",
    type: "工业数据 · 质量复核",
    title: "测井质检 Agent",
    summary: "逐点比较同一口井的不同测次，帮复核人员定位异常井深，按需补读证据并生成可核对的报告。",
    image: "assets/welllog-analysis.webp",
    alt: "测井合成验证图，展示异常位置和首轮摘要与完整证据的大小",
    imageNote: "合成验证",
    tags: ["TypeScript", "MCP", "Pi Agent SDK"],
    sections: [
      { title: "业务问题", paragraphs: ["长曲线的局部尖峰容易在抽样中丢失。复核人员既需要看到异常在哪，也需要能回到完整数据复核结论。"] },
      { title: "我参与的实现", paragraphs: ["接入测次查询和曲线比较工具。程序在相同深度网格上逐点计算差异，Agent 根据异常位置补读片段，提交时由程序核验计算值、证据快照和分页覆盖。"] },
      { title: "验证结果", paragraphs: ["在 100,001 点合成曲线上验证尖峰和跨块异常。一个样例完整证据约 4 MB，首轮工具返回约 2.4 KB 的摘要与证据引用。10 个合成场景共做了 30 次脚本回放，真实模型结果另行记录。"] }
    ]
  },
  {
    id: "weknora",
    type: "开源贡献 · Go",
    title: "WeKnora",
    summary: "围绕工具执行和上下文维护提交补丁，覆盖数字精度、图文合并、分页和读取预算。",
    art: "open-source",
    tags: ["Go", "MCP", "回归测试"],
    sections: [
      { title: "数字精度", paragraphs: ["修复 MCP 工具执行前二次解析导致的大整数 ID 和高精度小数失真。复用保留数值精度的解码，检查原始调用、审批改参与恢复执行的实际 HTTP 请求。"] },
      { title: "上下文和资源边界", paragraphs: ["保留相邻消息合并中的图文与顺序，为分页增加重复游标检测和 100 页上限，修复文件搜索绕过读取预算的问题。下方是对应的公开 PR。"] }
    ],
    links: [
      { label: "#4975 · MCP 参数精度", url: "https://github.com/Tencent/WeKnora/pull/4975" },
      { label: "#3949 · 图文上下文", url: "https://github.com/Tencent/WeKnora/pull/3949" },
      { label: "#4007 · 分页终止", url: "https://github.com/Tencent/WeKnora/pull/4007" },
      { label: "#4810 · 文件读取预算", url: "https://github.com/Tencent/WeKnora/pull/4810" }
    ]
  }
];

