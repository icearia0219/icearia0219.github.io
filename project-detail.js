(() => {
  "use strict";

  const details = {
    quoteflow: {
      sections: [
        {
          id: "inquiry",
          title: "一条询价，两行明细",
          links: [
            { label: "在线试用 · 客户临时改量，核对新价格并下载 Excel 样单", url: "quoteflow/try/" },
            { label: "观看桌面版 48 秒实录", url: "quoteflow/" },
          ],
          paragraphs: [
            "「牛皮纸袋 500 个，小号白色礼品盒 100 个，合计多少钱？」销售在会话里就能看到每一行商品对应的原话。纸袋每个 2 元，礼盒每个 5.20 元，两项加起来是 1,520 元。",
            "如果客户还想比较买 200 个礼盒的价格，工作台会保留两套方案。纸袋都按 500 个算，礼盒达到下一档单价 4.50 元，第二套合计 1,900 元。销售选中一套，核对后再建报价。",
          ],
          image: {
            src: "assets/quoteflow-inquiry.png", width: 1360, height: 900,
            alt: "会话右侧分列纸袋 1,000 元和礼盒 520 元，下方的回复建议仅内部可见",
            caption: "本地微信模拟。本文截图来自不同版本的演示工作区，客户、消息和订单均为虚构数据。点击截图可查看原图。",
          },
        },
        {
          id: "history",
          title: "「价格还是按昨天的算」",
          paragraphs: [
            "另一笔询价里，客户把纸袋改成 3,700 个，取消礼盒，要求沿用昨天的价格，还说「这周不用催我，下周三我联系你」。这句话同时影响商品、单价和下一次联系的时间。",
            "这条模拟消息发于 12 月 15 日。系统没查到 12 月 14 日已发给该客户或已成交的同款报价，便把按目录价算出的 7,400 元留给销售参考。给客户的建议回复只确认数量和取消项，说明还要核对单价，并约好等客户联系。",
          ],
          image: {
            src: "assets/quoteflow-history.png", width: 1360, height: 900,
            alt: "纸袋报价标为待核价，内部暂估 7,400 元，建议回复中没有金额，跟进改为 12 月 23 日等客户联系",
            caption: "右栏列出查价日期和可供复核的其他报价。下方的建议回复写着「昨天的单价我再核对一下」。",
          },
        },
        {
          id: "draft",
          title: "留住手写内容，拦下旧价格",
          paragraphs: [
            "在网页会话里，销售已经写好了「100 个，合计 520 元」，还补了一句可以发实物图。客户突然把数量改到 200 个。这时右侧核价更新为 900 元，原稿仍在输入框里，方便销售保留自己补写的内容。",
            "发送时，服务端会重新核对最新来信、接待人、计价依据和草稿正文。即使另一个窗口还显示着旧的发送按钮，旧稿也无法通过核对。销售更新文案并再次确认后才能发出。",
          ],
          image: {
            src: "assets/quoteflow-draft.png", width: 1360, height: 900,
            alt: "客户追加消息改为 200 个，工作台显示 900 元的新建议，并保留 520 元的个人旧稿，发送按钮已停用",
            caption: "同一会话中的两版金额可以直接对照。个人草稿与内部建议都不会出现在访客的聊天记录里。",
          },
        },
        {
          id: "orders",
          title: "从报价跟到尾款",
          paragraphs: [
            "看板上有一张 2,440 元的报价单 QT-1026。这个金额表示报给客户的价格。以演示区的定金发货流程为例，客户确认后，销售把它转为订单，接下来要分别看库存、已收款和发货状态。",
          ],
          image: {
            width: 1360, height: 900,
            caption: "看板按报价进度安排跟进。右侧第二张卡片是 QT-1026，实际到账金额在订单和应收记录中查看。",
          },
          flow: {
            steps: [
              ["转单预占", "锁定报价版本和明细，预占商品。重复提交同一份报价不会再创建订单。"],
              ["核实定金", "销售核实并登记 732 元定金后可以发货。整单发货时扣减在库数量，释放预占。"],
              ["结清余款", "发货后仍有 1,708 元待收。登记尾款后，应收余额归零，订单完成。"],
            ],
            caption: "这组金额来自本地演示。收款和发货由人工核实并登记，演示未连接银行或物流系统。",
          },
        },
        {
          id: "engineering",
          title: "工程实现与开发笔记",
          paragraphs: [
            "React 和 TypeScript 实现会话、报价编辑器和看板。Go 服务根据商品目录、数量档位和历史报价核价。启用模型辅助时，模型可以提出商品和数量，服务端再对照原话检查。遇到「两到三百个」这样的范围，工作台会先追问具体数量。",
            "Windows 桌面版由 Electron 启动本机 Go 服务。实战系列从一笔包装订单开始，介绍报价、工具调用、历史查价、评测、桌面恢复和客户记忆。另有三篇记录了开发中遇到的问题和复现过程。",
          ],
          links: [
            { label: "从第一条询价到收齐尾款 · 上手教程", url: "note.html?id=quoteflow-start" },
            { label: "查看 QuoteFlow 实战系列", url: "notes.html?series=quoteflow" },
            { label: "少买 50 个纸袋，为什么反而多花了 80 元？", url: "note.html?id=quoteflow-quantity" },
            { label: "客户改了数量，旧窗口还能发出原报价吗？", url: "note.html?id=quoteflow-stale-draft" },
            { label: "Windows 上，只读轮询为什么会影响保存？", url: "note.html?id=quoteflow-snapshot" },
          ],
        },
      ],
    },
    welllog: {
      sections: [
        {
          id: "scenario",
          title: "从异常井深回到原始证据",
          paragraphs: [
            "复核人员要比较同一口井不同测次上的同一条曲线。整段曲线很长，浏览时的抽样可能跳过局部尖峰。报告需要把异常落到具体深度，再附上可以回读、复算的证据。",
            "例如，复核人员要定位两次测量之间的局部偏差。系统给出异常区间，Agent 根据区间选择证据页或附近片段，再组织核验报告。遇到缺参、单位不一致或深度网格不可比等情况，流程先补齐条件或说明无法直接比较。",
          ],
          image: {
            width: 1440, height: 900,
            caption: "合成验证图。异常沿深度定位。样例对比的是完整证据文件和首轮工具结果的字节大小。",
          },
        },
        {
          id: "implementation",
          title: "逐点比较，按需补读",
          paragraphs: [
            "我参与接入测次查询、曲线采样和比较工具，并在 Pi Tool Calling 的入口校验参数，配合 Skill 说明比较条件。我也参与组织分层证据、检查提交报告的依据和构造边界回归样例。",
            "TypeScript 程序在相同深度网格逐点计算差值，按阈值聚合异常区间。计算结果保存在本地 Artifact。证据索引以 1,024 点分块，给后续读取提供位置。Agent 可以先看异常摘要，再决定需要读取哪些页。",
          ],
          flow: {
            caption: "技术流程示意。逐点计算、调查和报告核验对应各自的输入与产物。",
            steps: [
              ["确认比较条件", "核对井、测次、曲线、深度范围、单位和网格。"],
              ["扫描和索引", "逐点比较、聚合异常并生成完整证据及摘要。"],
              ["按证据调查", "Agent 读取异常页或相邻片段，记录报告引用。"],
              ["核验报告", "校验数值、证据快照及必读分页覆盖。"],
            ],
          },
          callout: "任务范围限定可比较的数据，证据读取限定本次扫描结果。必要的证据页缺失时，报告校验会指出缺口。",
        },
        {
          id: "verification",
          title: "合成曲线与模型试跑",
          stats: [
            ["100,001 点", "合成曲线中的孤立尖峰与跨块异常"],
            ["约 4 MB / 约 2.4 KB", "同一示例的完整证据文件与首轮工具结果"],
            ["30 次", "10 个合成场景各执行 3 次脚本回放"],
          ],
          paragraphs: [
            "回归样例检查尖峰位置、跨块区间、分页边界和报告引用。首轮结果保留必要的统计摘要和证据引用，后续可按页核对完整结果。字节数来自单个案例。",
            "30 次脚本回放验证了场景中的流程行为。两次真实模型运行单独记录，初版评测都要求先列测次。去掉该固定步骤要求后，用已有输出离线重评，两个案例通过。",
          ],
          links: [
            { label: "笔记 · 测井复核里，哪些步骤交给 Agent", url: "note.html?id=welllog-workflow-agent" },
          ],
        },
      ],
    },
    weknora: {
      sections: [
        {
          id: "contribution",
          title: "维护工具执行和上下文边界",
          paragraphs: [
            "在腾讯 WeKnora 开源项目中，我提交了围绕 Agent 工具执行和上下文维护的 Go 补丁。这里列出四项已合并的代表性改动，覆盖工具参数、消息内容、资源目录和工具输出。",
            "贡献包括定位缺陷、实现修改及补充回归检查。验证尽量落在受影响的边界，例如用实际发出的 HTTP 请求核对参数精度。",
          ],
          stats: [
            ["4 项", "本页链接的代表性已合并 PR"],
            ["3 条路径", "数字精度修复的请求回归覆盖"],
            ["100 页", "资源目录遍历的客户端页数上限"],
          ],
        },
        {
          id: "precision",
          title: "让工具收到准确的数字",
          paragraphs: [
            "MCP 工具接受动态 JSON 对象。一些大整数 ID 在原始参数里正确，通过 Schema 校验后却在执行层被解码为 float64，导致实际发送的低位数字发生变化，高精度小数也会受到影响。",
            "补丁复用项目的保真解码，覆盖原始调用和审批后的参数替换。审批结果需要重新构造参数对象，回归也检查已删除的旧字段是否仍混在请求里。",
          ],
          flow: {
            caption: "MCP 参数精度修复的调用链与验证位置。",
            steps: [
              ["接收原始参数", "保留动态工具收到的 JSON 数值。"],
              ["验证与调度", "先走 Schema 校验，再进入 MCP 执行器。"],
              ["统一保真解码", "原始参数和审批参数走相同的解码边界。"],
              ["检查实际请求", "本地 HTTP 服务捕获请求并校验数字和对象键。"],
            ],
          },
          callout: "本地 HTTP 回归分别覆盖原始调用、审批改参和恢复审批，直接比较请求中的大整数与小数。",
          refs: ["#4975"],
        },
        {
          id: "boundaries",
          title: "图文合并、资源分页和文件预算",
          fixes: [
            ["保留图文上下文", "合并相邻消息时，统一图文表示并按原有位置拼接。在流式、非流式及摘要读取路径分别补了检查。", "#3949"],
            ["给分页设置停止条件", "改为逐页拉取资源目录，用已见游标识别循环，保留客户端 100 页上限。回归检查重复游标、正常停止与取消。", "#4007"],
            ["按预算返回文件匹配项", "文件搜索按完整匹配行消耗读取预算，并保留可续读的位置。回归覆盖中文、Emoji 和分页边界。", "#4810"],
          ],
        },
        {
          id: "review",
          title: "公开改动与复核入口",
          paragraphs: [
            "合入记录里有问题描述、改动说明和回归范围。数字精度的回归贯穿工具校验、调度、客户端到本地 HTTP，图文和读取预算的检查围绕各自受影响的接口行为。",
          ],
          refs: ["#4975", "#3949", "#4007", "#4810"],
          links: [
            { label: "笔记 · 编码会话的上下文和项目记忆", url: "note.html?id=coding-context-project-memory" },
          ],
        },
      ],
    },
    xingyuan: {
      sections: [
        {
          id: "scenario",
          title: "用一句话查明经营指标",
          paragraphs: [
            "店长要查昨天的营业额、订单量和库存时，通常需要往返多个后台页面。星元把查数和日报放入一段对话，让查询参数、统计口径和数据截止时间能一并说明。",
            "例如店长问「昨天两家店各卖了多少钱」，流程需要明确是哪些门店、昨天这一时间窗口以及营业额指标。指标缺项时，日报保留其状态和已知依据，便于继续核对。",
          ],
        },
        {
          id: "implementation",
          title: "从经营 Skill 到日报",
          paragraphs: [
            "我参与编写经营 Skill，适配已有 CLI 的查询参数和返回结果，组织日报上下文与回归用例，并把已有店铺授权接进工具查询。已有运行时、经营数据和授权服务来自团队。",
            "适配层整理数值、单位、统计区间和数据截止时间，按授权筛选工具结果。汇总由程序计算，模型读取计算值、统计口径和缺项信息，组织成可回查的经营摘要。",
          ],
          flow: {
            caption: "查数与日报的技术流程示意。",
            steps: [
              ["确定查询条件", "从对话提取门店、日期和指标，明确统计窗口。"],
              ["收敛查询范围", "使用可信服务端提供的授权范围调用已有 CLI。"],
              ["解析结果", "保留数值、单位、统计时点以及查询状态。"],
              ["组织日报", "程序提供合计和缺项，模型组织带依据的摘要。"],
            ],
          },
        },
        {
          id: "verification",
          title: "用边界场景检查日报",
          paragraphs: [
            "回归时同时核对实际选择的门店和日期、工具请求参数、工具状态及回答依据。典型边界包括店铺简称和授权范围、真实零值、空结果、字段缺失及查询失败。",
          ],
          cases: [
            ["成功返回 0", "保留查询口径和统计时点，日报可明确显示 0。"],
            ["返回空结果", "说明给定条件下没有返回记录。"],
            ["关键字段缺失", "说明哪项数据缺失，保留已获得的事实。"],
            ["工具调用失败", "说明对应指标暂不可获取，保留可回查的状态。"],
          ],
          callout: "在「日报显示 0」的排查示例里，先对照请求参数和 CLI 返回，再检查汇总、上下文和模型文本，找到第一次改变结果的位置。",
          links: [
            { label: "笔记 · 日报显示 0，从哪一层开始排查", url: "note.html?id=trace-zero-vs-failure" },
          ],
        },
      ],
    },
  };

  const id = new URLSearchParams(window.location.search).get("id");
  const project = window.portfolioProjects?.find((entry) => entry.id === id);
  const detail = project && details[project.id];
  const heading = document.getElementById("detail-title");
  const intro = document.getElementById("detail-intro");
  if (!detail) {
    document.title = "未找到项目 · 付雨嫣";
    heading.textContent = "未找到项目";
    intro.textContent = "可返回项目展示，选择要阅读的案例。";
    intro.hidden = false;
    return;
  }

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function link({ label, url }, className = "text-link") {
    const node = element("a", label, className);
    node.href = url;
    if (url.startsWith("https://")) {
      node.target = "_blank";
      node.rel = "noopener noreferrer";
    }
    return node;
  }

  function reference(ref) {
    return project.links?.find(({ label }) => label.startsWith(ref));
  }

  function descriptionList(values, className) {
    const list = element("dl", "", className);
    for (const [label, value] of values) {
      const group = element("div");
      group.append(element("dt", label), element("dd", value));
      list.append(group);
    }
    return list;
  }

  function imageFigure({ src = project.image, alt = project.alt, width, height, caption }, eager) {
    const figure = element("figure", "", "detail-figure");
    const original = link({ label: "", url: src }, "detail-image-link");
    original.setAttribute("aria-label", "查看原图 · " + alt);
    original.target = "_blank";
    original.rel = "noopener noreferrer";
    const image = element("img");
    image.loading = eager ? "eager" : "lazy";
    image.src = src;
    image.alt = alt;
    image.width = width;
    image.height = height;
    image.decoding = "async";
    original.append(image);
    figure.append(original, element("figcaption", caption));
    return figure;
  }

  function flowFigure({ steps, caption }) {
    const figure = element("figure", "", "detail-figure detail-flow");
    const list = element("ol", "", "detail-flow-list");
    for (const [title, description] of steps) {
      const item = element("li");
      item.append(element("strong", title), element("p", description));
      list.append(item);
    }
    figure.append(list, element("figcaption", caption));
    return figure;
  }

  function linkList(links) {
    const list = element("ul", "", "detail-links");
    for (const item of links) {
      const row = element("li");
      row.append(link(item));
      list.append(row);
    }
    return list;
  }

  function sectionContent(section) {
    const block = element("section", "", "detail-section");
    block.id = section.id;
    block.append(element("h2", section.title));
    if (section.stats) block.append(descriptionList(section.stats, "detail-stats"));
    for (const paragraph of section.paragraphs ?? []) {
      block.append(element("p", paragraph));
    }
    if (section.image) block.append(imageFigure(section.image, section === detail.sections[0]));
    if (section.flow) block.append(flowFigure(section.flow));
    if (section.cases) block.append(descriptionList(section.cases, "detail-cases"));
    if (section.fixes) {
      for (const [title, description, ref] of section.fixes) {
        block.append(element("h3", title), element("p", description));
        const source = reference(ref);
        if (source) block.append(link(source));
      }
    }
    if (section.callout) block.append(element("p", section.callout, "detail-callout"));
    const links = [...(section.refs ?? []).map(reference).filter(Boolean), ...(section.links ?? [])];
    if (links.length) block.append(linkList(links));
    return block;
  }

  document.title = project.title + " · 付雨嫣";
  document.querySelector("meta[name=description]").content = project.summary;
  heading.textContent = project.title;
  const kicker = document.getElementById("detail-kicker");
  kicker.textContent = project.type;
  kicker.hidden = false;
  intro.textContent = project.summary;
  intro.hidden = false;
  const pills = document.getElementById("detail-pills");
  pills.append(...project.tags.map((tag) => element("li", tag)));
  pills.hidden = false;
  const article = document.getElementById("detail-article");
  const toc = document.getElementById("detail-toc");
  for (const section of detail.sections) {
    article.append(sectionContent(section));
    const item = element("li");
    item.append(link({ label: section.title, url: "#" + section.id }, "detail-toc-link"));
    toc.append(item);
  }
  document.getElementById("detail-layout").hidden = false;
  if (window.location.hash) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }
})();
