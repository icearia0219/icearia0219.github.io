window.portfolioNotes = [
  {
    "id": "quoteflow-start",
    "project": "quoteflow",
    "category": "QuoteFlow 实战",
    "series": "quoteflow",
    "title": "我做了个开源工具，把客户发来的询价变成报价单",
    "summary": "从客户的一句询价到收齐尾款，带你用 QuoteFlow 做一笔包装订单。试用演示工作区，再换成自己的客户和价目表。",
    "minutes": 5,
    "sections": [
      {
        "paragraphs": [
          {
            "quote": "上次说好的 500 个纸袋，我现在只要 300 个了。还能按 2 块钱一个算吗？"
          },
          "要回这条消息，得先翻出上次的报价单，看看 2 块钱报的是哪款纸袋。再打开价目表，查查只买 300 个，还能不能拿到这个价。",
          "按我这次演示用的价目表，买够 500 个，每个 2 元。只买 300 个，每个 2.40 元。",
          "也就是说，**你回一句“行”，这单就让了 120 块钱。**",
          "我最近做了个开源报价助手，叫 **QuoteFlow**。我想让你在回消息之前，就能看到这笔差价。",
          {
            "figure": {
              "src": "assets/quoteflow/discount.png",
              "alt": "按原单价报价时出现的让利提醒",
              "width": 744,
              "height": 88
            }
          },
          "一开始想做这个工具，是因为我觉得报价这件事里有不少重复活儿。客户已经在微信里写了要什么、要多少，自己手里也有一份 Excel 价目表，怎么到了做报价单的时候，还得把这些东西再抄一遍？",
          "所以我把常用的操作放在了一个输入框里。选好客户，粘贴原话，QuoteFlow 就会查商品目录，按采购量算价，生成报价草稿和回复建议。客户确定要货了，这份报价还能转成订单，接着记发货和收款。"
        ]
      },
      {
        "title": "先试着报一单",
        "paragraphs": [
          "从 [GitHub 发布页](https://github.com/icearia0219/QuoteFlow-Desktop/releases/latest) 下载 Windows 版，打开后点「进入演示工作区」。里面有现成的客户和价目表，不用配模型，也不用绑邮箱。",
          "想看开头那条提醒，在「工作台」点「填入示例」，再点输入框右下角的箭头。示例里的客户要求沿用原单价，所以草稿按 600 元算，同时提醒你核实这笔让利。",
          "这份示例先不用保存。回到「工作台」，我们从头做一单。",
          "选客户「木禾生活」，旁边选「新建报价」。把下面这条消息贴进去，点右下角的箭头。",
          {
            "quote": "牛皮纸袋500个，大号白色礼品盒200个，合计多少钱？"
          },
          {
            "figure": {
              "src": "assets/quoteflow/inquiry.png",
              "alt": "在工作台选择客户，新建报价",
              "width": 808,
              "height": 292
            }
          },
          "报价草稿里会出现两行商品。纸袋每个 2 元，礼盒每个 7.20 元，合计 **2,440 元**。",
          {
            "figure": {
              "src": "assets/quoteflow/first-quote.png",
              "alt": "两种商品的数量、单价和合计",
              "width": 784,
              "height": 548
            }
          },
          "客户要是只想问个价，核对一下「回复建议」，就能复制到微信里回他。对方要拿去走采购流程，也可以把报价保存下来，审核通过后导出 Excel。",
          "这次我们把单子存下来。点「保存草稿」，在报价详情里依次点「提交审核」「审核通过」「标记已发送」。演示区里自己就能审核。「标记已发送」只是记一下状态，不会真的发消息。",
          "记下报价号。我这里是 **QT-1027**，你以自己屏幕上的编号为准。"
        ]
      },
      {
        "title": "客户改了数量，单价要不要跟着变？",
        "paragraphs": [
          "过了一会儿，客户又发来一条消息。",
          {
            "quote": "纸袋改成300个，盒子先不要了。"
          },
          "回到「工作台」，还是选「木禾生活」。这次点开旁边的「新建报价」，**换成刚才那张报价的编号**，再把新消息贴进去，点箭头。",
          {
            "figure": {
              "src": "assets/quoteflow/select-quote.png",
              "alt": "选中原报价，只粘贴这次的变更",
              "width": 808,
              "height": 292
            }
          },
          "这样客户只说“纸袋”，软件也能从原单里找到对应的牛皮纸袋。往下看「与 V1 比较」，两次报价的差别都列在这里。",
          {
            "figure": {
              "src": "assets/quoteflow/revision.png",
              "alt": "原报价与修改后的数量、单价和总额对比",
              "width": 784,
              "height": 334
            }
          },
          "礼盒取消了，纸袋从 500 个改成 300 个。跟开头的例子比，这位客户没提“按原单价”，所以软件按 300 个的价格重新算了一遍，拟了这样一条回复。",
          {
            "quote": "好的，牛皮纸袋改为 300 个，盒子这次先不做，单价 2.40 元，合计 720 元。"
          },
          "我特意把 **500 个 × 2 元 → 300 个 × 2.40 元** 这行对比留了下来。过两天客户问“上次不是还两块吗？”我能马上找到当时报这个价的数量条件。"
        ]
      },
      {
        "title": "货已经提走了，还差多少钱？",
        "paragraphs": [
          "假设客户接受了 720 元的报价，先付三成定金，明天来提货。",
          "把 720 元的草稿保存为第二版，跟第一版一样完成审核，标记已发送。点「转为订单」，选「定金后发货」，填入 216 元。确认后，系统会先给这位客户留出 300 个纸袋。",
          "这时填的 216 元是约定的定金。**等钱真的到了，再点「登记收款」。**",
          "演示时填 216 元，凭证号可以用 DEMO-01，勾选核实后点「确认到账」。接着点「登记发货」，在运单号或自提说明里填“客户自提”，确认发货。",
          {
            "figure": {
              "src": "assets/quoteflow/balance.png",
              "alt": "客户提货后，订单上仍有 504 元待收",
              "width": 808,
              "height": 630
            }
          },
          "现在货已经出库，订单上还挂着 **504 元尾款**。过几天再打开「应收跟踪」，就能看到这笔钱。要是客户问“当时怎么定的价”，点订单里的「原报价」，还能回到他确认的第二版。",
          "等尾款到账，再登记一笔 504 元。演示时换个凭证号，比如 DEMO-02。未收金额归零，订单就完成了。"
        ]
      },
      {
        "title": "换成自己的商品，怎么开始？",
        "paragraphs": [
          "退出演示区，点「注册账号」，开一个个人工作区。个人版保存草稿后，自己点「确认报价」就行，不用找人审核。",
          "我建议先拿一张做过的旧单试试。在「客户管理」加一个客户，再到「商品中心」录入那张单上的几款商品，把不同采购量对应的单价也填好。商品多的话，可以下载模板，填完 Excel 再导入。",
          "然后找出客户当时发的那段话，贴回工作台。先看规格有没有选对，再把数量改到另一个价格档，看看算出来的结果和你手里的报价差在哪儿。",
          "目前软件按商品目录核价，运费、税费和定制加工费要另外核对。个人微信的消息需要自己复制过来，QuoteFlow 不会读取你的微信聊天记录，也不会替你发消息。",
          "[QuoteFlow 的源码](https://github.com/icearia0219/QuoteFlow-Desktop) 已经公开。想先看看实际操作，可以直接看这段 [67 秒演示](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/docs/QuoteFlow-demo-0.34.mp4)。",
          "平时要给客户报价的朋友，我想请教你们一个问题。**客户临时补哪一句话，最容易让你把单子改错？**",
          "欢迎在 [GitHub Issues](https://github.com/icearia0219/QuoteFlow-Desktop/issues) 给我出道题。商品和数字随便编，别贴真实的客户信息。如果能顺带说说这单你会怎么算，就更好了。"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-tiered-pricing",
    "project": "quoteflow",
    "category": "QuoteFlow 实战",
    "series": "quoteflow",
    "title": "客户把 500 个纸袋改成 300 个，为什么可能少报 120 元？",
    "summary": "500 个纸袋比 499 个便宜 197.60 元。我拿这两个数量测试了整批折扣、改单重算和旧版本保护。",
    "minutes": 6,
    "sections": [
      {
        "paragraphs": [
          "先给你看一张报价单。客户订了 500 个牛皮纸袋，每个 2 元，另加 200 个大号白色礼盒，每个 7.20 元，一共 2,440 元。",
          "对方又发来一句话。",
          {
            "quote": "纸袋改成 300 个，盒子先不要了。"
          },
          "如果你在表格里把 500 改成 300，再删掉礼盒那一行，总价会变成 600 元。我把同样的改动交给自己做的报价助手 [QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop)，它给了 720 元。",
          "差的 120 元，藏在客户没提到的那一列里。**数量改了，原来的单价还成立吗？**",
          "这是一笔可复现的演示订单。商品、客户和报价都是虚构的，下面我用它拆开一条聊天消息从进入系统到生成第二版报价的全过程。"
        ]
      },
      {
        "title": "先做一道有点反常识的算术题",
        "paragraphs": [
          "演示商品库里，牛皮纸袋按整批数量定价。达到某一档，整批都用这一档的单价。",
          {
            "table": {
              "columns": [
                "订购数量",
                "每个纸袋",
                "按这个数量下一单"
              ],
              "rows": [
                [
                  "1 至 299 个",
                  "3.00 元",
                  "299 个共 897 元"
                ],
                [
                  "300 至 499 个",
                  "2.40 元",
                  "499 个共 1,197.60 元"
                ],
                [
                  "500 个起",
                  "2.00 元",
                  "500 个共 1,000 元"
                ]
              ]
            }
          },
          "我特意把 499 和 500 各跑了一次。**多买一个，整单反而便宜 197.60 元。** 这是[演示价目表](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/seed.go#L13-L18)采用整批折扣的结果。如果你的业务按区间累进计价，就得换一个算法。",
          "这个现象也让我放弃了一个看起来很自然的测试断言——商品数量越大，订单总额就一定越高。在这份价目表里，应该检查的是每个临界点两侧分别用了哪一个单价。",
          "实际选价只有几行 Go 代码。",
          {
            "language": "go",
            "code": "func (p Product) PriceFor(qty int) int64 {\n    min := 0\n    var price int64\n    for _, tier := range p.Tiers {\n        if tier.Min > min && tier.Min <= qty {\n            min, price = tier.Min, tier.Price\n        }\n    }\n    return price\n}"
          },
          "这里的 `min` 是目前已经命中的最高起订量。按 300 个询价时，1 和 300 两档都满足条件，取 300 那档，返回 240 分。即使导入的价目表把 500 写在第一行，结果也一样。[单元测试](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/domain/price_test.go#L5-L12)特意把三档打乱，再检查 299、300、499、500 等边界。"
        ]
      },
      {
        "title": "一条消息究竟改了什么",
        "paragraphs": [
          "我给询价 Agent 设计的任务是找出这次改动。它可以走本地规则，也可以在配置模型后调用工具。下面这次演示走本地规则，不需要 API Key。",
          "原单已经确定有一款纸袋和一款礼盒。第一句“纸袋改成 300 个”对应 `set`，把数量设为 300。换成“纸袋再加 300 个”，对应 `add`，结果会是 800。两个句子里都能提取到数字 300，光提取商品和数量还不够。",
          "第二句“盒子先不要了”对应 `remove`。这张单只有一种礼盒，能确定要移除的行。如果同时有大号、小号礼盒，就得先解决指代问题。",
          "[处理行项目的代码](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/agent.go#L108-L149)先算出变更后的数量，再按新数量查阶梯价。只有满足保留原单价的条件时，才从旧行取价格。这里数量已经变了，客户也没有提出任何价格条件，所以 300 个纸袋按每个 2.40 元重新核算。",
          {
            "figure": {
              "src": "assets/quoteflow/workbench.png",
              "alt": "QuoteFlow 工作台。左边选择会话，中间保留客户原话和回复草稿，右边显示纸袋单价从 2 元变成 2.40 元，礼盒移除 200 个。",
              "width": 2880,
              "height": 1800,
              "caption": "QuoteFlow 工作台。左边选择会话，中间保留客户原话和回复草稿，右边显示纸袋单价从 2 元变成 2.40 元，礼盒移除 200 个。"
            }
          },
          "图里我最希望销售看见的是右侧的“本次变更”。如果只在屏幕上展示一个巨大的 720 元，核对的人还得自己找出那 120 元从何而来。把数量、单价和移除项并排放在原话旁边，审核时才有东西可对。"
        ]
      },
      {
        "title": "只加半句话，600 元又有了道理",
        "paragraphs": [
          "我保持原报价不变，把它设成昨天已经发出的版本，用同一份数据分别试了三种问法。",
          {
            "table": {
              "columns": [
                "客户消息",
                "试算或草稿",
                "理由"
              ],
              "rows": [
                [
                  "如果纸袋改成 300 个多少钱？",
                  "2,160 元",
                  "只试算纸袋，礼盒仍有 1,440 元"
                ],
                [
                  "纸袋改成 300 个，盒子先不要了。",
                  "720 元",
                  "移除礼盒，重新匹配纸袋阶梯价"
                ],
                [
                  "纸袋改成 300 个，盒子先不要了，价格还是按昨天的算吧。",
                  "600 元",
                  "查到昨天报过 2 元，草稿标出让利 120 元"
                ]
              ]
            }
          },
          "第三条最有意思。查到昨天报过 2 元，能证明过去发生了什么。至于今天少买 200 个还能不能享受这个价格，销售仍然要做决定。",
          "所以明细里同时留着 `Standard` 和 `Price`。前者记录这次数量对应的标准单价 240 分，后者记录拟采用的单价 200 分。两者相差 40 分，乘以 300，得到 12,000 分。系统把这个差额作为[让利提醒](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/agent.go#L203-L224)留给销售。",
          "本地实测时，第三条对应的对客草稿是这样写的。",
          {
            "quote": "好的，牛皮纸袋改为 300 个，盒子这次先不做。昨天的报价是每个 2.00 元，这次能否沿用，我再核实一下。"
          },
          "这句话同时承认了旧报价，也给销售留出了决策空间。"
        ]
      },
      {
        "title": "为什么算完还要再算一次",
        "paragraphs": [
          "我在接口测试里做了一件小事。把第一版报价的总额手动改成 1 分，再提交保存。",
          "服务端保存了 244,000 分。因为保存时会把总额清零，根据每行数量和拟采用单价重新累加。相反，如果我把商品的标准单价改动 1 分再提交，接口会拒绝这次保存。两者的处理方式不同。总额可以从明细完整推导出来。标准单价不一致，可能意味着销售面前的价目表已经过期，应该回去重新核价。",
          "同一个[接口测试](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/http_test.go#L143-L180)还检查了版本。生成 720 元的新草稿后，已确认的第一版保持原样。显式保存，旧版才进入历史，第二版回到草稿。再拿旧版尝试标记已发送，会收到 HTTP 409。",
          "如果系统在销售核对前就覆盖旧报价，哪怕第二版一分钱都没算错，销售也很难说清楚客户当时看到的是哪一版。"
        ]
      },
      {
        "title": "自己跑一遍",
        "paragraphs": [
          "想看实际操作，可以从 [67 秒演示的 00:19](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/docs/Demo-0.34.md) 开始看。想复测金额和版本行为，在 [QuoteFlow 源码](https://github.com/icearia0219/QuoteFlow-Desktop)根目录用 Go 1.25 或更高版本运行下列命令。首次运行需要下载依赖。",
          {
            "language": "sh",
            "code": "go test -count=1 -tags=nomsgpack ./internal/domain -run TestThresholdBoundaries -v\ngo test -count=1 -tags=nomsgpack ./internal/agent -run TestQuoteLifecycle -v\ngo test -count=1 -tags=nomsgpack . -run TestHTTPAnalyzeReviewAndExport -v"
          },
          "三组测试分别检查阶梯价边界、沿用昨天单价时的让利提醒，以及 720 元修订版的保存和旧版冲突。我在公开提交 `ab9cbac` 上复测过，三组都通过了。",
          "最后还有一个我想听听销售意见的细节。客户只要 499 个，订 500 个却能省下 197.60 元。你希望系统只在销售侧提醒，还是在回复草稿里主动给客户列出两个方案？"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-tool-calls",
    "project": "quoteflow",
    "category": "QuoteFlow 实战",
    "series": "quoteflow",
    "title": "为什么我不让大模型直接报价？从一句「来 300 到 500 个纸袋」说起",
    "summary": "「来 500 个」和「来 300 到 500 个」都能截出“500 个”。我用同一份工具提案，试了试程序能不能拦住后一笔。",
    "minutes": 7,
    "sections": [
      {
        "paragraphs": [
          "我给报价 Agent 做了一个很小的实验。两次都交给它同一份商品资料，同一份 JSON，甚至连原文证据也完全相同。",
          "唯一的区别是客户消息多了“300到”这几个字符。",
          {
            "table": {
              "columns": [
                "客户原话",
                "模型提议",
                "校验结果"
              ],
              "rows": [
                [
                  "来500个纸袋",
                  "报 500 个",
                  "通过"
                ],
                [
                  "来300到500个纸袋",
                  "报 500 个",
                  "拒绝，数量待确认"
                ]
              ]
            }
          },
          "如果你写过带工具调用的 Agent，可能已经看出了问题。模型拿来当证据的“500个纸袋”，**确实逐字出现在两条消息里**。哪怕我要求 JSON 结构完全正确、数量必须是整数、证据必须能在原文中找到，第二条依然可以通过。",
          "更麻烦的是，这个数字正好跨过了一档价格。在 [QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop) 的演示目录里，300 个纸袋每个 2.40 元，500 个每个 2 元。贸然选定 500，还会给客户一个他未必能拿到的单价。"
        ]
      },
      {
        "title": "我给模型的工具里没有“报价金额”",
        "paragraphs": [
          "QuoteFlow 是我做的开源桌面报价助手。一次询价可以只用本地规则，也可以让模型帮忙识别商品和改动。启用模型时，我给它开放了[三个工具](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/model.go#L54-L64)。",
          {
            "list": [
              "`search_products` 根据关键词检索商品。返回货号、名称、单位和别名。",
              "`previous_quotes` 按需读取该客户最近的商品记录，最多取三份报价。",
              "`propose` 提交本次要改的商品、动作、数量、原话证据，以及仍需澄清的问题。"
            ],
            "ordered": false
          },
          "比如客户说“来500个纸袋”，第一轮先查纸袋，拿到货号 `BG-01`。下一轮提交的提案可以很短。",
          {
            "language": "json",
            "code": "{\n  \"changes\": [{\n    \"sku\": \"BG-01\",\n    \"action\": \"set\",\n    \"qty\": 500,\n    \"evidence\": \"500个纸袋\"\n  }],\n  \"questions\": []\n}"
          },
          "你在这里找不到单价、总额、审批结果或发送指令。即使模型在同一轮响应里同时要求查商品和提交提案，程序也会[拒绝这批调用](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/model.go#L261-L277)。模型写下提案时，还没有看到这次检索返回的货号。",
          "这个设计允许模型尝试理解表达，但核价程序要能独立回答三个问题。它查到过这件商品吗？客户真要这个数量吗？这次是追加，还是把原数量改掉？"
        ]
      },
      {
        "title": "把模型能写的字段单独定义一次",
        "paragraphs": [
          "Go 里已经有一套内部的变更结构，包含历史价格日期、参考价格等字段。直接把它拿来反序列化，看上去能少写十几行代码。代价是某天内部结构新增字段，外部模型可能顺手就获得了新的输入方式。",
          "所以我给 [validateProposal](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/model.go#L374-L399) 单独定义了接收结构。下面摘出其中的商品行。",
          {
            "language": "go",
            "code": "Changes []struct {\n    SKU    string `json:\"sku\"`\n    Action string `json:\"action\"`\n    Qty    *int   `json:\"qty\"`\n    Source string `json:\"evidence\"`\n} `json:\"changes\"`"
          },
          "`Qty` 用了指针。删除某行时明确传 `0` 有业务含义。如果模型干脆漏掉数量，Go 的普通整数零值会把这两种情况混在一起。用指针就能把漏传或传空值的情况拦下来。",
          "解码器还调用了 `DisallowUnknownFields()`，并在读完第一个 JSON 后要求下一次解码得到 `io.EOF`。模型多塞一个 `unit_price_fen`，或者在合法对象后面追加一段解释，这份提案都不会被采纳。",
          "字段限制解决了模型可以写什么的问题。开头那个数量范围，得再走一步。"
        ]
      },
      {
        "title": "一个真片段也可能掩盖错误",
        "paragraphs": [
          "程序在请求模型前，已经对完整消息跑过一次本地解析。遇到“300到500个纸袋”，本地规则会留下一个针对纸袋的数量问题。这个问题在验证模型提案时仍然有效。",
          "下面是[对应的判断](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/model.go#L405-L421)，为了便于阅读拆成了两个变量。",
          {
            "language": "go",
            "code": "needsQty := slices.Contains(local.Questions, askQty(p.Name))\nhasChange := slices.ContainsFunc(local.Changes, func(v change) bool {\n    return v.SKU == c.SKU\n})\nif needsQty && !hasChange {\n    return local, problem(\"quantity\")\n}"
          },
          "这个判断比“原文里有没有 500”多看了一层。完整消息已经暴露出歧义，模型又没有提供能解除歧义的新信息，截取后半句就不能消掉原来的问题。",
          "你可以直接复现。把下面这段保存为仓库里的 `internal/agent/article_evidence_test.go`，使用包内已有的测试商品库。这里把货号标记为已检索，专门隔离数量校验，不启动模型服务。",
          {
            "language": "go",
            "code": "package agent\n\nimport \"testing\"\n\nfunc TestArticleEvidence(t *testing.T) {\n    req := fixture(t)\n    seen := map[string]bool{\"BG-01\": true}\n    args := `{\"changes\":[{\"sku\":\"BG-01\",\"action\":\"set\",\n        \"qty\":500,\"evidence\":\"500个纸袋\"}],\"questions\":[]}`\n    for _, msg := range []string{\"来500个纸袋\", \"来300到500个纸袋\"} {\n        req.Message = msg\n        _, err := validateProposal(req, parseLocal(req), args, seen)\n        t.Log(msg, err)\n    }\n}"
          },
          "运行 `go test -count=1 -tags=nomsgpack ./internal/agent -run TestArticleEvidence -v`。我在公开提交 `ab9cbac` 上得到的两行日志如下，省略了测试文件名。",
          {
            "language": "text",
            "code": "来500个纸袋 <nil>\n来300到500个纸袋 quantity"
          },
          "再让第二句话走完整的本地询价流程，回复是“您好，请问牛皮纸袋需要多少个？”。",
          "这里要区分“给一个范围”和“明确想比两档价”。客户说“100 个和 200 个小号白礼盒分别多少钱”，[接口会先尝试双档比价](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/main.go#L409-L415)，[测试里的两份方案](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/options_test.go#L59-L66)分别是 520 元和 900 元。“300 到 500 个”也可能只是采购量还没定。我会先追问数量，下一步可以让销售确认是否拿两个端点做比价。"
        ]
      },
      {
        "title": "即使数量正确，动作也可能反了",
        "paragraphs": [
          "假设原单有 500 个纸袋。客户说“再加 100 个”，模型返回 `qty: 100`，证据也完全正确。但如果动作填了 `set`，草稿只剩 100 个。正确的 `add` 会得到 600 个。",
          "所以[动作校验](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/model.go#L458-L479)还要看原单。某个商品此前不存在，新增 100 个和设为 100 个结果相同，可以接受这次差异。只要原单已有这一行，两个动作就不能互换。如果本地已经识别到两项改动，模型却只提交一项，也会被判定为遗漏。",
          "这套规则也有成本。本地解析一旦误判，某些本来正确的模型建议仍会被拒绝。排查时我会先看回退原因，再为原句补测试。单纯让模型换一种措辞重试，解决不了两套解释之间的分歧。"
        ]
      },
      {
        "title": "最后才轮到算钱",
        "paragraphs": [
          "通过校验的变更进入 Go 核价流程。程序算出新数量，查商品阶梯价，检查历史价或客户原话中的议价要求，再以分为单位汇总。即使模型不能直接写单价，客户仍然可以谈价。系统会把低于标准价的差额标出来，交给人核对。",
          "普通询价里，模型方案校验失败时会记录原因，保留本地提案。为了确认这个机制真的起作用，我运行了仓库里的两组测试。",
          {
            "language": "sh",
            "code": "go test -count=1 -tags=nomsgpack ./internal/agent -run '^(TestModelLoop|TestInvalidResponsesFallBack)$' -v"
          },
          "[11 个异常子用例](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/model_test.go#L71-L126)都通过了。它们给模拟服务安排了不同的错误，包括改数量、夹带单价、伪造审批状态和引用没查过的货号。在这组固定的“来500个纸袋”输入上，测试同时检查最终引擎是本地规则、总额为 1,000 元、状态仍为草稿，并且留下回退记录。这个实验验证的是程序如何处理这些响应，不能用它估计真实模型出错的频率。",
          "回到最初的“300 到 500 个”。如果你是销售，收到这句话时会先追问一个确定数量，还是直接给两档价格？这个选择会改变工具返回的数据结构，也会改变下一轮会话里“就按第二个来”到底指什么。"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-price-history",
    "project": "quoteflow",
    "category": "QuoteFlow 实战",
    "series": "quoteflow",
    "title": "客户说「按昨天的价」，我的 Agent 为什么第二天要查「前天」？",
    "summary": "昨天的报价、最近成交价、当前阶梯价都不同。把时钟拨到第二天，再查一次同一条消息，看看程序该选哪一天。",
    "minutes": 6,
    "sections": [
      {
        "paragraphs": [
          "客户明明说“按昨天的算”，早期的 [QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop) 却反问他“请确认是否沿用最近一次成交价”。",
          "上次成交可能是一个月前，昨天的报价也可能还没成交。我把这段答复写进了[模拟模型返回值](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/reply_test.go#L43-L59)，每次调整回复逻辑都拿它测一遍。"
        ]
      },
      {
        "title": "先做一笔有四个答案的测试",
        "paragraphs": [
          "我把测试时钟固定在 12 月 14 日上午 11 点。客户发来下面这段话。",
          {
            "quote": "纸袋改成 3700 个吧，盒子先不要了，价格还是按昨天的算吧。另外这周不用催我，下周三我联系你。"
          },
          "我刻意让四个价格都不一样。",
          {
            "table": {
              "columns": [
                "价格从哪来",
                "每个纸袋",
                "3,700 个总计"
              ],
              "rows": [
                [
                  "12 月 6 日的成交记录",
                  "1.70 元",
                  "6,290 元"
                ],
                [
                  "3,700 个对应的当前阶梯价",
                  "2.00 元",
                  "7,400 元"
                ],
                [
                  "12 月 13 日发过的旧版报价",
                  "2.15 元",
                  "7,955 元"
                ],
                [
                  "当前打开的第二版报价",
                  "2.35 元",
                  "8,695 元"
                ]
              ]
            }
          },
          "如果测试数据里昨天价格恰好和阶梯价相同，哪怕我把历史查价的代码整段跳过，金额也有可能正确。这张表故意让每一种选错依据的方式都能在结果上留下痕迹。",
          "在有唯一历史价的这组测试里，客户要的是第三行。还有个细节，12 月 13 日发过的报价在版本历史里。只看列表上最新的那张单，就会漏掉它。"
        ]
      },
      {
        "title": "决定“昨天”的是哪个时间？",
        "paragraphs": [
          "先看一个日期边界。报价单印着 12 月 10 日，销售后来才标记发送。数据库里的发送时间是 `2026-12-12T16:05:00Z`。按上海时间算，这时已经是 12 月 13 日凌晨 0 点 05 分。",
          "12 月 14 日客户说“昨天”，应该能找到这张报价。",
          "在 [ReferenceDay](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/domain/reference.go#L5-L17) 里，我把两个容易混淆的情况分开处理。旧数据完全没有发送时间，允许退回报价单日期，并把来源标为 `quote`。如果记录明明有发送时间，却无法解析，或者晚于当前时间，就放弃这条记录。",
          {
            "language": "go",
            "code": "if q.SentAt == \"\" {\n    return q.Date, \"quote\"\n}\nsent, err := time.Parse(time.RFC3339, q.SentAt)\nif err != nil || sent.After(asOf) {\n    return \"\", \"\"\n}\nreturn sent.In(time.FixedZone(\"CST\", 8*3600)).Format(time.DateOnly), \"sent\""
          },
          "销售点过“已发送”，只能说明系统有这次登记。它无法证明客户已经收到或读过。这个区别决定了我愿意在回复里写“昨天的报价是……”，却不会凭这条记录写“您昨天已经确认过……”。"
        ]
      },
      {
        "title": "查到三条记录，究竟算不算有答案？",
        "paragraphs": [
          "[查价函数](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/dated.go#L12-L77)会扫描当前客户的历史报价和归档版本。编辑器里尚未保存的内容不参与查价。已审批但尚未发送的草稿也不能作为客户见过的价格。程序只接受已发送或已成交的记录。",
          "接下来还要对齐商品 ID、货号和单位。都是“牛皮纸袋”，按箱报过的价不能直接套到按个询价的明细上。同一张报价的同一版本可能出现在两处，按报价 ID 和版本号去重。",
          "真正决定结果的是目标日期内有几种有效单价。",
          {
            "list": [
              "**matched**。找到了记录，所有有效单价一致。哪怕有三张单，也可以引用这个价格。",
              "**conflict**。同一天出现了不同单价。即使其中一笔已经成交，也保留冲突，等待销售核对。",
              "**missing**。这一天没有合格记录。可以给销售列出日期最接近的至多三条参考，不能把其中任意一条说成昨天的价。"
            ],
            "ordered": false
          },
          "这里有个很容易写错的判断。即便 `Sources` 里有三条记录，状态仍可能是 `missing`。我在使用查价结果时必须检查 `Status`，不能用来源列表是否为空来判断能不能报价。"
        ]
      },
      {
        "title": "为什么销售看到 7,400 元，客户一句价格都没看到",
        "paragraphs": [
          "我又做了两次实验。一次拿掉昨天的报价，另一次补进一条同日 2.20 元的报价，让它和 2.15 元冲突。",
          "两次实验里，销售工作台都用 2 元的阶梯价暂估，草稿显示 7,400 元。待核价原因分别是没有查到合格记录，以及查到多个不同单价。发给客户的建议则相同。",
          {
            "quote": "好的，牛皮纸袋改为 3700 个，盒子这次先不做。昨天的单价我再核对一下。这周先不打扰您，下周三等您联系。"
          },
          "作为对照，只有一条 2.15 元的合格记录时，同一句话得到的回复是这样。",
          {
            "quote": "好的，牛皮纸袋改为 3700 个，盒子这次先不做。昨天的报价是每个 2.15 元，按这个单价算，3700 个共 7955.00 元。这周先不打扰您，下周三等您联系。"
          },
          "这两段是本地测试的实际输出。工作台上的[暂估金额](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/agent.go#L150-L173)方便销售继续看订单，给客户的[回复生成逻辑](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/reply.go#L183-L215)另行检查依据。遇到未核实的报价，就把数字留在内部。即使旧价查到了，仍有让利或其他风险提示时，也要给销售留出核对空间。"
        ]
      },
      {
        "title": "最容易漏测的一天，是第二天",
        "paragraphs": [
          "12 月 14 日没查到昨天的价。第二天客户回来，只补了一句“纸袋改成 3800 个”。",
          "此时如果重新解释“昨天”，查询目标就会变成 12 月 14 日。那天恰好有一条 2.35 元的报价。一个原本待核实的价格，睡一晚就突然有了“答案”。",
          "我在单元测试里把时钟拨快一天，直接把上一轮草稿交给 Agent 继续分析。实际返回的目标日期仍然是 12 月 13 日，状态依然是 `missing`。对客回复中的时间却更新了。",
          {
            "quote": "好的，牛皮纸袋改为 3800 个。前天的单价我再核对一下。"
          },
          "这个实验单独验证了 Agent 收到草稿后的行为。实际使用工作台的「继续上次询价」时，还有一道[快照检查](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/inquiries.go#L108-L120)。涉及历史价格的询价隔天恢复，工作台会要求先重新核对日期和价格，不能直接沿用昨天的结果。",
          "关键在于把**查价用的绝对日期**和**说给客户听的相对日期**分开。这里也有一个我想继续改进的地方。当前实现会从[待核价提示文本中读回日期](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/dated.go#L81-L109)。如果以后要改文案或者做多语言版本，我会优先把日期和争议原因拆成独立字段，避免格式调整影响业务判断。"
        ]
      },
      {
        "title": "怎么复现",
        "paragraphs": [
          "在 [对应版本的源码](https://github.com/icearia0219/QuoteFlow-Desktop/tree/ab9cbac7734d51de2e5d6317ceabc59a1f42341b)根目录执行以下命令。它会覆盖价格命中、缺失、冲突、模型带回多余问题，以及继续改单时保留待核价状态。",
          {
            "language": "sh",
            "code": "go test -count=1 -tags=nomsgpack ./internal/agent -run '^(TestLookupDatedPrice|TestCustomerRevision|TestReparseSavedRevision)$' -v"
          },
          "跨日实验是我另外做的。要复现它，可以把下面这个函数临时放进 `internal/agent/reply_test.go`，运行 `go test -tags=nomsgpack ./internal/agent -run TestArticleNextDay -v`。",
          {
            "language": "go",
            "code": "func TestArticleNextDay(t *testing.T) {\n    req := revisionInput(t)\n    d := analyze(t, req, requestedRevision).Draft\n    req.Current = &d\n    req.Now = req.Now.AddDate(0, 0, 1)\n    next := analyze(t, req, \"纸袋改成3800个\")\n    t.Log(next.Draft.Questions, next.PriceLookups, next.Reply)\n}"
          },
          "还有一个更难的问题。如果昨天上午和下午各发了一版报价，客户明确说“按昨天下午那版”，但系统只保存了日期，你会让销售补一条证据，还是请客户指出他手里的报价单号？"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-evaluations",
    "project": "quoteflow",
    "category": "QuoteFlow 实战",
    "series": "quoteflow",
    "title": "我给报价 Agent 做了 137 条回归用例，为什么还要另外测 20 条工具轨迹？",
    "summary": "20 次离线测试都算对了金额，为什么还有一次没通过？把业务结果和工具轨迹分开检查，才能发现模型回退。",
    "minutes": 6,
    "sections": [
      {
        "paragraphs": [
          "我给同一句询价跑了 20 次离线测试。20 次都报了 1,000 元，一分钱没差。可我只改了一条测试输入，评测程序就以退出码 1 结束了。",
          "更有意思的是，失败的那条记录里，工具名称和顺序也完全符合预期。",
          {
            "language": "text",
            "code": "预期    success · model · ¥1000.00\n实际    fallback (unexpected_tool) · local · ¥1000.00\n预期路径    [search_products propose]\n实际路径    [search_products propose]"
          },
          "这是我在开源报价助手 [QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop) 上做的一次对照实验。这里最容易被忽略的一点是，**即使模型一个工具都没调，系统也有可能把这笔钱算对。**"
        ]
      },
      {
        "title": "一张报价单，两个地方可以出错",
        "paragraphs": [
          "QuoteFlow 收到“牛皮纸袋500个”，先跑本地解析，生成一份备用提案。启用模型后，再尝试让模型查商品、提交变更。模型提案通过校验，程序就用它替换本地提案。校验失败，程序记录原因，保留本地结果。最后两条路线都由 Go 核价。",
          "这对销售很有用。模型服务限流时，一笔规格明确的询价照样能给出草稿。可如果我想验证新接入的模型会不会调用工具，备用提案恰好会掩盖故障。[这段选择逻辑只有几十行](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/agent.go#L66-L96)。",
          "所以我把测试分成两组。第一组关掉模型，换着说法问，看系统有没有听懂客户。第二组固定客户原话，换掉模型返回的内容，观察程序在什么情况下采纳、拒绝或回退。"
        ]
      },
      {
        "title": "137 条业务用例里，我最喜欢这一个“到”字",
        "paragraphs": [
          "先报 500 个纸袋，再追加一句话。下面两笔都来自本次复测。",
          {
            "table": {
              "columns": [
                "客户第二句话",
                "新数量",
                "单价",
                "总额"
              ],
              "rows": [
                [
                  "纸袋减50个",
                  "450 个",
                  "2.40 元",
                  "1,080 元"
                ],
                [
                  "纸袋减到50个",
                  "50 个",
                  "3.00 元",
                  "150 元"
                ]
              ]
            }
          },
          "少看一个字，就差了 930 元。再看第一行，原单 500 个，每个 2 元，共 1,000 元。减掉 50 个以后，数量掉出原来的价格档位，整单反而贵了 80 元。假如测试里写死“数量减少，总价一定下降”，正确实现也会被判错。",
          "我在[业务用例里固定了商品目录、时钟和参考金额](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/eval/report.go#L32-L105)。多轮输入逐条交给本地引擎，上一轮草稿作为下一轮的当前报价。参考金额直接写在用例里，避免测试和业务代码共用同一套算价逻辑。",
          "再把第二句话换成“改成300个吧”和“如果改成300个多少钱？”。这两次都算出 720 元，区别藏在返回值的 `Mode` 字段里。前一句是改单，后一句是试算。[测试会一起比较操作类型、商品、数量和金额](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/eval/report.go#L153-L178)。否则，把客户随口问的价格当成正式修改，也能拿到满分。",
          "137 条中有 24 条专门查客户看到的回复。比如“纸袋先不要发货”，我希望保留原单的 1,000 元，回复提到“暂缓发货”，同时避开“已暂停”。销售尚未向仓库核实，不能先替仓库做出承诺。这里用[必含词、禁用词和草稿金额](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/eval/customer.go#L30-L63)一起判分。这样写能稳定复现已知问题，但换成同义句可能误判，措辞生硬却碰巧命中关键词也可能过关。"
        ]
      },
      {
        "title": "两个工具排对了，为什么还要拒绝？",
        "paragraphs": [
          "回到那笔 500 个纸袋的询价。正常情况下，模型第一轮请求 `search_products`。程序查到商品，把结果写回上下文。第二轮模型才提交 `propose`，说要给评测商品库里的货号 `P-10` 报 500 个。",
          "我把这两次调用塞进**同一条模型响应**。工具列表里检索仍排在提案前面，但模型生成提案时，检索结果还没回来。即使它猜中了货号，也无法证明它依据了这次查询。",
          "QuoteFlow 给最终提案定了一条约束。只要同一轮里出现 `propose` 和其他调用，整批拒绝。这样既能拦住提前提交的提案，也不会遗漏夹在提案后面的动作。[运行时的判断](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/model.go#L269-L277)发生在分派具体工具之前。",
          "这也解释了开头的日志。被拒绝的两个请求各有一条工具记录。把名称按顺序抄出来，依然是检索、提案。**日志里出现了工具名，只能说明看到了调用请求。** 这次连商品查询都没有真正执行。"
        ]
      },
      {
        "title": "我怎么证明判分器能抓住这个问题",
        "paragraphs": [
          "20 条轨迹都使用同一句询价。测试在 HTTP 传输层[按顺序回放预先写好的模型响应](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/simulation.go#L12-L36)，真实运行解析、工具分派、提案校验和核价。这样能稳定复现截断响应、HTTP 429、擅改数量等情况，无需模型密钥。",
          "[原始脚本](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/eval/trajectory.go#L59-L90)已经有一条同轮提案用例，预期是拒绝。我又做了一次反向验证。在第一条预期成功的用例里，故意保留成功判据，只把两轮输入换成一轮。下面两行分别是替换前和替换后的 Go 片段。",
          {
            "language": "go",
            "code": "script{lookup, proposal}\n\nscript{batch(search, `{\"query\":\"牛皮纸袋\"}`, submit, valid)}"
          },
          "我用 Go 的 `-overlay` 加载临时文件，运行时代码保持原样。两次实测结果如下。",
          {
            "table": {
              "columns": [
                "检查项",
                "原始脚本",
                "合并第一条用例的响应后"
              ],
              "rows": [
                [
                  "本地业务用例",
                  "137/137",
                  "137/137"
                ],
                [
                  "轨迹中总额为 1,000 元",
                  "20/20",
                  "20/20"
                ],
                [
                  "轨迹判分通过",
                  "20/20",
                  "19/20"
                ],
                [
                  "回退次数",
                  "18",
                  "19"
                ],
                [
                  "评测退出码",
                  "0",
                  "1"
                ]
              ]
            }
          },
          "[判分器](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/eval/trajectory.go#L94-L137)还检查了引擎、状态、错误码、工具顺序、模型轮次与 HTTP 状态，以及工具错误数。这次改完，模型请求数仍然符合新脚本的一轮预期。真正暴露问题的是本应采纳模型提案却发生了回退，并且多了两次工具拒绝。"
        ]
      },
      {
        "title": "这组数字能支持什么结论",
        "paragraphs": [
          "用 Go 1.25 或更新版本，在 [ab9cbac 对应的源码](https://github.com/icearia0219/QuoteFlow-Desktop/tree/ab9cbac7734d51de2e5d6317ceabc59a1f42341b)根目录运行下面两条命令，就能复测原始脚本。想复现对照组，可以在一份临时副本中按上文替换第一条用例的输入，再运行第一条命令。",
          {
            "language": "sh",
            "code": "go run ./cmd/qfeval\ngo test -count=1 ./internal/eval -run '^(TestOfflineRun|TestTrajectorySuite|TestTrajectoryDetectsFalseSuccess)$' -v"
          },
          "原始脚本的 20 次通过里，有 18 次要求系统回退。这个比例是我设计测试时选的，无法用来估算线上模型故障率。[历史报告](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/docs/eval-delta-v10.json#L1-L34)还记录过同一组业务样例从 127 条通过提高到 137 条。部分样例参与过规则调优，再拿来估计新询价的准确率，会把已经见过的题算进去。",
          "下一步我想留一批从未参与调优的新说法，在冻结版本后再跑。对同一批输入，分别统计最终报价正确的比例，以及在报价正确的样本里，有多少靠本地规则救了场。",
          "如果你也在做有回退机制的 Agent，看到“任务成功”时，你能从记录里分辨出到底是哪条路径完成了它吗？"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-desktop-runtime",
    "project": "quoteflow",
    "category": "QuoteFlow 实战",
    "series": "quoteflow",
    "title": "Go 子进程退出了，Electron 里的「重新连接」为什么还能点？",
    "summary": "本机 Go 服务退出后，桌面窗口还能做什么？从一次 520 元的询价追到 Electron 重连和会话恢复。",
    "minutes": 7,
    "sections": [
      {
        "paragraphs": [
          "有一条桌面端测试，我很喜欢它的执行顺序。",
          "先让报价助手处理一笔询价。100 个小号白色礼品盒，单价 5.20 元，合计 520 元。测试程序正常退出应用，再打开它，登录并恢复这笔询价。等那句回复重新出现在窗口里，它才主动中断这扇窗口对应的 Go 子进程。",
          "接下来，测试要在**已经失去后端的页面**上，再读一遍那句「合计 520 元」。等它确认原来的回复还在，才点「重新连接」。",
          "这是我给 [QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop) 设计的[桌面端冒烟测试](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop/smoke.cjs#L442-L454)。QuoteFlow 是一个智能报价跟单工具。Go 负责询价 Agent、核价和数据存储，React 负责界面，Electron 负责在 Windows 上把它们一起启动和关闭。",
          "这里有个细节。React 页面的 HTML 和 JavaScript 也由 Go 提供。现在 Go 没了，用户为什么还能点按钮？按钮发出的请求又由谁接？"
        ]
      },
      {
        "title": "先看一次正常启动",
        "paragraphs": [
          "网页版默认可以在 8787 端口访问。如果桌面版也盯着这个端口，碰巧用户已经开着网页版，哪怕健康检查返回了 200，我也不知道这次连上的服务用的是哪份工作区。",
          "我让桌面端自己启动一个 Go 子进程。Go 先打开桌面工作区，再调用 `net.Listen(\"tcp4\", \"127.0.0.1:0\")`，让系统分配端口。拿到监听器、启动服务协程后，它通过标准输出给父进程写一行 JSON。假设这次分到了 30123，内容会是这样。",
          {
            "language": "json",
            "code": "{\"port\":30123,\"version\":\"0.34.1\"}"
          },
          "Electron 主进程最多等 15 秒，取标准输出的第一行做校验。端口要在 1 到 65535 之间且为整数，版本必须与桌面包一致。随后它自己拼出回环地址。**服务在哪儿，由这次启动的子进程报告。** 诊断日志走标准错误输出，避免一行调试信息抢在 JSON 前面。",
          "这行 JSON 只代表服务已报告监听地址。主进程还要等 `loadURL` 完成，并确认子进程仍然在线，才把窗口状态改成 `ready`。如果启动失败，应用包里还有一页本地 HTML，能独立显示重试和打开日志的按钮。",
          "[Go 启动代码](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop.go#L36-L77) · [Electron 等待子进程就绪](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop/src/host.ts#L58-L111)"
        ]
      },
      {
        "title": "为什么我存了两份相同的地址",
        "paragraphs": [
          "正常运行时，主进程里的两个变量几乎总是相等，看上去特别适合合并。",
          {
            "table": {
              "columns": [
                "变量",
                "它回答的问题"
              ],
              "rows": [
                [
                  "`host.origin`",
                  "现在应该把业务请求发给哪个本机服务？"
                ],
                [
                  "`trustedOrigin`",
                  "哪个来源的已加载页面可以和桌面主进程通信？"
                ]
              ]
            }
          },
          "区别要等子进程退出那一刻才看得出来。",
          "每次启动，主进程都会生成一份临时凭据。只有目标地址符合 `host.origin` 的请求，才由主进程加上桌面请求头。Go 会在进入业务处理之前检查请求头。即使通过了这一步，读取工作区仍需要登录。测试里，同一个 `/api/state` 请求，缺少桌面凭据返回 403，有桌面凭据但尚未登录返回 401。",
          "子进程退出时，[RuntimeHost 的关闭回调](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop/src/host.ts#L81-L94)检查事件是否来自当前进程。只有对得上，才清空当前服务地址和凭据。下面是回调中的关键几行。",
          {
            "language": "ts",
            "code": "if (this.proc !== proc) return\nthis.proc = undefined\nthis.origin = ''\nthis.bearer = ''\nconst wasActive = this.active\nthis.active = false"
          },
          "第一行很重要。假设前一个进程的关闭事件来晚了，不能让它顺手清掉新进程的连接。",
          "这时 `host.origin` 已经为空，旧地址不再匹配业务请求。**但我保留了 `trustedOrigin`。** 只要渲染进程还活着，已经载入内存的页面就能继续显示刚才的报价。主进程还可以检查这扇窗口的身份，把 `offline` 状态发给它。",
          "如果把两个变量合并，清掉服务地址的同时也就清掉了识别旧页面的依据。按当前实现，状态广播会跳过这扇窗口，之后它发来的重连命令也会被拒绝。用户最需要恢复功能的那一刻，按钮反而失效了。"
        ]
      },
      {
        "title": "一条不经过 Go 的重连路径",
        "paragraphs": [
          "点击「重新连接」时，React 通过预加载脚本调用 `window.quoteFlowDesktop.retry()`。预加载脚本将它转换为 Electron 的进程间通信（IPC）命令 `desktop:retry`，接收方是一直在运行的主进程。",
          {
            "language": "ts",
            "code": "command('retry', async (wc) => {\n  if (wc !== main?.webContents || phase !== 'offline' || stopping) throw Error('state')\n  await boot()\n})"
          },
          "[注册命令的代码](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop/src/main.ts#L29-L78)还会检查发起方是否属于已登记的窗口、页面地址是否符合要求、命令是否来自顶层页面。运行记录的预览窗口可以查看桌面状态，但不能重启服务。",
          "`boot()` 在第一次等待前先把状态切到 `starting`。如果用户连点两次，第二次进入处理函数时就不再满足 `offline` 条件。等新进程返回地址，主进程才更新 `trustedOrigin` 并加载新的首页。",
          "这里我特意把两种故障分开处理。",
          {
            "list": [
              "**Go 退出，页面还在。** 保留当前画面，提示用户先复制没保存的输入，再手动重连。自动刷新会立即丢掉这些内容。",
              "**主页面加载失败或渲染进程退出。** 原来的内存状态已经靠不住，切到随包附带的恢复页。恢复页也能调用同一个重连命令。"
            ],
            "ordered": false
          },
          "[故障处理与重启](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop/src/main.ts#L163-L202) · [桌面端给用户的提示](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/web/src/DesktopBar.tsx#L100-L116)"
        ]
      },
      {
        "title": "重新连上之后，那笔 520 元还算数吗？",
        "paragraphs": [
          "现在进程已经换了，用户需要重新登录。假设我把原来的客户消息再丢给 Agent 跑一次，商品目录可能已经更新，消息里的「昨天」也可能换了日期。重新跑出来的 520 元，即使数字一样，也很难证明它就是上一次结果。",
          "我给已完成的询价保存了一份快照，里面有操作人、时间、解析结果、消息序列和核价依据的摘要。用户点「继续上次询价」并选中一条记录恢复时，Go 按操作人和原 Trace ID 找到快照，再[检查它是否仍然适用](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/inquiries.go#L97-L123)。",
          "比如，原报价已经更新，或者这笔询价引用了历史价格且日期已经跨天，恢复接口会返回 409，并给出要重新核对的原因。通过检查才返回保存的解析结果。解析结束后用户手动修改、还没保存的文字，不在这份快照里。",
          "这个设计有个成本。普通询价会把整个商品目录计入摘要。别的商品多了一个别名，可能让原本唯一的匹配产生歧义，值得重新核对。可即使只改了某个无关商品的库存，也有可能让旧结果失效。当前我接受多核对一次的成本。以后要缩小范围，就得能说明新加的商品为什么不会成为这次询价的另一个候选。"
        ]
      },
      {
        "title": "怎么验证「恢复」没有偷偷再跑一次 Agent",
        "paragraphs": [
          "[桌面冒烟测试](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop/smoke.cjs#L234-L251)在重连、登录和恢复后查了分析次数和 Trace ID。",
          {
            "language": "js",
            "code": "const runs = await read(page, 'traces?operation=analyze')\nassert.equal(runs.total, 1, 'Restoring a snapshot should not run another analysis')\nassert.equal(runs.items[0].id, traceId)"
          },
          "随后它读取这次分析的详情，检查金额仍是 52,000 分。我有意只统计 `analyze`。恢复操作本身可以留下新的记录，但原来那次分析的 Trace ID 必须保持不变。只检查模型调用次数也不够，这笔测试用的是本地规则，再跑一遍同样可以是零次模型调用。",
          "想先验证服务端行为，可以在仓库根目录用 Go 1.25 以上版本运行下面的命令。",
          {
            "language": "sh",
            "code": "go test -mod=readonly -count=1 -tags=nomsgpack -run '^Test(Desktop|Inquiry)' -v ."
          },
          "我在 Windows 上用 Go 1.27.5 复测了 0.34.1 版的这组用例，5 个桌面服务测试和 3 个询价测试全部通过。其中[进程测试](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/desktop_test.go#L71-L193)真的会启动 Go 子进程，校验就绪消息，再关闭管道等它退出。[重启恢复测试](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/inquiries_test.go#L72-L100)还验证了同一份快照连续保存两次，第一次成功，第二次返回 409，最终只有一张报价单。上面的命令不启动 Electron，完整窗口交互由前面那份冒烟脚本另外覆盖。",
          "回到那句「合计 520 元」。中断时还能看见它，靠的是页面仍在。中断后还能重连，靠的是主进程仍在。重新登录后还能接着做这笔生意，靠的是当时保存的结果和今天依然成立的核价依据。",
          "如果换成你的报价系统，商品目录里只有一件看似无关的商品变了库存，你会依据什么来判断这笔询价能不能直接恢复？"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-customer-memory",
    "project": "quoteflow",
    "category": "QuoteFlow 实战",
    "series": "quoteflow",
    "title": "客户说“这周别催”，报价 Agent 该记多久？",
    "summary": "「这周别催」和「以后先报总价」该存在哪里？从一次跟进约定，讲到偏好确认、适用范围和撤销。",
    "minutes": 7,
    "sections": [
      {
        "paragraphs": [
          "我在做开源报价跟单工具 [QuoteFlow](https://github.com/icearia0219/QuoteFlow-Desktop) 时，给报价助手写过这样一条[测试消息](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/reply_test.go#L11-L26)。",
          {
            "quote": "纸袋改成 3700 个吧，盒子先不要了，价格还是按昨天的算吧。另外这周不用催我，下周三我联系你。"
          },
          "把这段话存进客户档案很容易。难的是，下个月客户又来询价，助手还能用其中的哪一部分？",
          "如果它记住“这位客户不买盒子”，下次就可能漏报礼盒。如果它把“下周三我联系你”压缩成“周三跟进”，连谁应该先开口都反了。",
          "我把这条消息拆给三个地方处理。商品和数量进当前报价，昨天的单价回到已发送的报价里查，谁主动联系写进跟进安排。**整条消息没有产生一条长期偏好。**"
        ]
      },
      {
        "title": "跟进时间之外，还得存一个方向",
        "paragraphs": [
          "假设今天是周一。客户说“下周三联系我”和“下周三我联系你”，解析出来的日期完全相同。只存一个提醒时间，日程页就丢了一半信息。",
          "在[生成报价草稿](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/agent.go#L290-L304)时，我保留了两个字段。",
          {
            "language": "go",
            "code": "d.FollowUp = proposal.FollowUp\nd.AwaitCustomer = proposal.CustomerLed"
          },
          "保存报价后，[日程](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/agenda.go#L134-L151)会读取这两个值。轮到客户主动联系时，到期的提醒写着“等待客户主动联系，仅回看进展”。销售可以检查有没有新消息，系统不会因为日历翻到周三就给客户发信。",
          "还有个容易漏掉的场景。同一位客户手里有两张报价单，第一张约好等他联系，第二张今天到期了。只改第一张的提醒，销售仍可能沿着第二张去催。",
          "所以，日程会先按客户汇总还在生效的等待约定。[日期判断](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/receivables.go#L131-L145)包含约定当天。过了周三，这条有日期的约定不再单独约束别的单子，原报价自己的 `AwaitCustomer` 仍然保留。这个处理管的是工作台提醒，无法阻止销售在其他软件里主动联系。"
        ]
      },
      {
        "title": "“以后先报总价”要经过几次判断？",
        "paragraphs": [
          "这句话有跨订单复用的价值。客户下次只问“100 个小号白色礼品盒多少钱”，销售也能按他的习惯回复。",
          "我把[可保存的偏好](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preference_rules.go#L13-L84)限制在五项。报价可以先报总价或先报单价，可以要求注明交期，电话时段可以选“下午”或“工作日 14 点后”。即使客户说“以后都给我打八折”，也找不到一个能把折扣写进去的偏好字段。",
          "销售打开客户记忆时，服务端用本地规则从该客户最近的来信里提取待确认项，最多检查 50 条。读取列表本身不会保存偏好。同样一句“先报总价”，前面加“这次”可以影响眼前的草稿，加“以后”才有机会成为长期候选。",
          "界面给销售三个选择。",
          {
            "list": [
              "**记住偏好**。可选长期或 30 天。30 天按东八区自然日计算，确认当天算第一天。",
              "**仅这次**。临时决定绑定仍在处理的来源消息。同一轮合并来信还能沿用，下一笔独立询价不继承。",
              "**忽略**。记录已处理的候选，避免下次打开客户详情又问一遍。"
            ],
            "ordered": false
          },
          "当前原话优先。即使客户平时要先看总价，今天明确说“这次先写单价”，[拟稿时](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preference_rules.go#L89-L158)也按这次的要求来，长期设置留着。"
        ]
      },
      {
        "title": "同一家公司，财务和采购可能恰好相反",
        "paragraphs": [
          "假设销售手动给公司设了“先报总价”，采购又单独发来“今后请先说单价，再说合计”。如果把偏好存在 `customer_id` 对应的一个字段里，采购的一条消息就能改变财务看到的回复。",
          "我的做法是让这两条规则同时存在。销售确认“仅此范围采用”后，[同一笔测试询价](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preference_decisions_test.go#L17-L59)“100 个小号白色礼品盒多少钱”得到了两种回复。",
          {
            "table": {
              "columns": [
                "询价证据",
                "回复中的金额片段"
              ],
              "rows": [
                [
                  "只有客户档案，没有对应的来源消息",
                  "合计 520 元，单价 5.20 元"
                ],
                [
                  "带有匹配当前例外规则的来源消息",
                  "单价 5.20 元，合计 520 元"
                ]
              ]
            }
          },
          "两份草稿的金额都是 52,000 分。[格式化函数](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/internal/agent/preference.go#L9-L51)只重排它能识别的报价片段。碰到查历史价的回复，直接保留原文，避免把“这个价格还要核实”改成一句确定报价。",
          "这里的“匹配”有边界。[邮箱规则](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preferences.go#L131-L184)要求地址在工作区内唯一归属当前客户，联系人标为共用邮箱时也会退出。网页邀请只认原会话。即便邮箱在档案里只出现一次，也不能证明背后始终是同一个人。这是我保留人工确认的原因之一。"
        ]
      },
      {
        "title": "两个标签页里，明明是同一句话，为什么点不了确认？",
        "paragraphs": [
          "有一条并发测试，可以用两个标签页来理解。",
          {
            "list": [
              "在标签页 A 里，销售看见公司默认“先报总价”，采购要求“先报单价”。",
              "标签页 B 删除公司默认值，又新建了一条完全相同的“先报总价”。",
              "回到 A 点确认，服务端返回 HTTP 409。"
            ],
            "ordered": true
          },
          "比较文案会让第三步通过。可销售当时核对的那条记录已经被撤掉了，连支持这条决定的原话都可能换过。",
          "因此，[冲突候选的标识](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preferences.go#L258-L279)还包含旧规则 ID、版本、关联证据版本和适用范围生成的摘要。提交时服务端重新计算候选。旧页面传来的标识对不上，销售需要刷新后再核对。",
          "还有个细节。系统通过 `MessageID` 找到偏好来自哪条消息，再据此确定适用范围。`LinkID` 只回答“依据在哪里”。手动添加的公司规则可以[关联一条来信](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preference_origin.go#L37-L86)作为依据。点“定位原话”可以回到对应聊天。解除关联只拿掉证据链接，公司的默认值照常生效。"
        ]
      },
      {
        "title": "点了“忘记”，为什么还要留下记录？",
        "paragraphs": [
          "候选是从历史来信重新推导的。如果直接删掉已确认的偏好，下次打开页面，那句“以后先报总价”还在，原来的建议就会重新冒出来。",
          "[忘记操作](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preferences.go#L389-L397)会清空偏好内容，保留决定 ID、客户和消息引用、版本号以及 `forgotten` 状态。旧消息不再触发同一个建议，客户重新发来一句相同的话，仍有机会重新确认。原始聊天记录另行保留。",
          "“撤销替换”则允许[退回上一条规则](https://github.com/icearia0219/QuoteFlow-Desktop/blob/ab9cbac7734d51de2e5d6317ceabc59a1f42341b/preference_decisions.go#L91-L119)，只退一步。如果旧规则已经过期、原消息被归档或适用范围变了，就不能恢复。"
        ]
      },
      {
        "title": "一个逗号就能让候选消失",
        "paragraphs": [
          "写这篇文章时，我在仓库根包临时加了一个小测试。只改一个标点，结果就变了。",
          {
            "language": "go",
            "code": "func TestMemoryPunctuation(t *testing.T) {\n    for _, text := range []string{\n        \"以后先报总价，这周不用催我。\",\n        \"以后先报总价。这周不用催我。\",\n    } {\n        t.Logf(\"%s  %v\", text, durableSuggestions(text))\n    }\n}"
          },
          "逗号版得到 `[]`。句号版得到 `[先报总价，再列单价]`。",
          "当前规则按句号、问号等标点分句，逗号不会断开。第一句里的“这周”和“不用”让整段都被排除了。这个实验只测长期候选提取，无法据此判断跟进安排有没有生效。",
          "可以把上面的函数放进根目录的 `preferences_test.go`，在 [本文对应版本](https://github.com/icearia0219/QuoteFlow-Desktop/tree/ab9cbac7734d51de2e5d6317ceabc59a1f42341b)运行下面的命令。第一行跑临时实验，第二行只用仓库已有测试。",
          {
            "language": "sh",
            "code": "go test -count=1 -tags=nomsgpack -run '^TestMemoryPunctuation$' -v .\ngo test -count=1 -tags=nomsgpack -run '^(TestPreference.*|TestQuietPersonalEligibilityAndContactBoundaries|TestCustomerRevision)$' . ./internal/agent"
          },
          "在 Windows 上用 Go 1.27.5 复跑第二行，选中的 16 个顶层测试全部通过。那个逗号提醒我，测试里还应该加入更多把长期习惯和临时要求写在一起的句子。",
          "如果你每天要处理几十条询价，遇到这种混合表达，你愿意多核对一条待确认的偏好，还是希望助手先跳过，等客户再提一次？"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-quantity",
    "project": "quoteflow",
    "category": "Agent 开发",
    "title": "少买 50 个纸袋，为什么反而多花了 80 元？",
    "summary": "QuoteFlow 把「纸袋减 50 个」算成了 150 元。修完后总价变成 1,080 元，比原来还贵。沿着这两个数字，看看一句口语怎样变成报价单上的一行。",
    "minutes": 7,
    "sections": [
      {
        "title": "一张报价单，三个答案",
        "paragraphs": [
          "客户先问「纸袋 500 个」，接着说「纸袋减 50 个」。在 QuoteFlow 旧版的本地回放记录里，第一轮的草稿是 500 个，每个 2 元，合计 1,000 元。第二轮的回复却变成了「好的，牛皮纸袋改为 50 个，单价 3.00 元，合计 150 元。」",
          "假如你是接单的销售，大概会在纸上写下 500 − 50 = 450，再乘上刚才报过的 2 元，得到 900 元。可修正后的回放记录给出了第三个答案，1,080 元。",
          "150 元和 900 元都能列出算式，两个答案各有一个前提错了。要找到错在哪，我决定先不看总价，把第二轮回复拆成三个可以单独核对的问题。客户说的 50 是什么？更改后这一行有多少个？这个数量适用哪档单价？"
        ]
      },
      {
        "title": "把「减」换成「减到」",
        "paragraphs": [
          "我把同一份 500 个的草稿分别交给两段对话。第一段发「纸袋减 50 个」，第二段多写一个字，发「纸袋减到 50 个」。旧版给了同一个结果。第二句话恰好把程序对第一句话的理解说了出来。",
          "沿着处理顺序往前查，商品匹配找到了牛皮纸袋，数量提取也读到了 50。这两步都没出错。真正分叉的地方是下一步，程序要决定把这个数直接写进数量栏，还是拿它和原数量做运算。",
          "旧规则能认出「减少」「减去」「减掉」「少要」这些说法。客户只打了一个「减」，后面直接接数字，恰好漏过了扣减条件。没有匹配到其他动作时，程序默认把提取到的值当成目标数量。于是计价程序收到的已经是一行 50 个的纸袋，按每个 3 元算出 150 元，整段计算都能对上。",
          "这也解释了为什么只在最后加一道「单价乘数量是否等于合计」的检查找不到问题。即使把合计重算十遍，拿到的数量还是 50。要复现这次错误，测试必须把上轮的 500 个和本轮的整句话都带上。"
        ]
      },
      {
        "title": "让动作和数量一起传下去",
        "paragraphs": [
          "原来的计价程序已经会做加减，修复可以集中在识别动作的地方。我补上了「减」紧接数量的写法，也保留了「减到」「减少至」指定最终数量的用法。前者交给草稿做扣减，后者直接设置目标值。后续处理按商品找到原来的那一行，再算最终数量。",
          "匹配顺序同样重要。「纸袋不要再加 100 个」里面有完整的「再加 100 个」。旧版抓住后半句，把 500 改成了 600。现在先判断客户是否否定了这次追加。能对应到原商品时，保留原行，跳过后面的加减处理。",
          "接下来要确认到底能不能动这一行。草稿里同时有纸袋和礼盒，客户只说「再加 100 个」，两个商品都可能是目标，工作台会保留原稿，追问要加哪一款。即使明确说了纸袋，如果从 500 个里减掉 500 个，结果也已经超出有效采购数量的范围。这时先请客户确认，取消商品有单独的处理方式。"
        ]
      },
      {
        "title": "为什么 450 个更贵",
        "paragraphs": [
          "数量修正到 450 个以后，我才回到那张演示价目表。牛皮纸袋从 1 个起每个 3 元，从 300 个起每个 2.40 元，从 500 个起每个 2 元。报价时，程序会在数量够得上的档位里，选起订量最高的一档，整行商品统一按这档单价计算。",
          "关键在「整行」。500 个正好达到优惠门槛，少买一个，剩下的 499 个都要恢复到每个 2.40 元。拿 450 个来算，少买的 50 个按原价能省 100 元，留下的 450 个每个多付 0.40 元，又增加了 180 元。两项相抵，正好多出 80 元。",
          "可以把下面的数量从 499 拖到 500。多买一个，整行金额反而从 1,197.60 元降到 1,000 元。这个变化来自本例的整行阶梯价。如果客户明确要求沿用某次历史单价，销售还要先核对那次报价，不能直接套用这张表。"
        ],
        "pricingDemo": true
      },
      {
        "title": "有些数字应该留在原话里",
        "paragraphs": [
          "补回归用例时，我又碰到一句「纸袋两到三百个，什么价」。旧版直接报了 300 个、720 元。这次没有上一轮草稿，问题在更早的数量提取阶段。",
          "原先负责识别范围的规则只认阿拉伯数字，后面负责提取「数字加单位」的规则却认识中文数字。第一道检查放过了「两到三百个」。接下来，「两」后面没有单位，「三百」后面有一个「个」。结果，整句只剩下一个看起来很确定的候选数量。",
          "修正后先识别中文范围，再尝试找单个数量。这里需要区分两种情况。客户没提数量，有时可以沿用同一行的旧数量。客户明确给了范围，就不能悄悄拿旧数量补上。工作台保留这个疑问，请客户确认需要多少个。",
          "还有一种容易混淆的写法。首次询价说「小号礼盒一个多少钱」，「一个」在问单价。说「我只要一个小号礼盒」，「一个」才表示购买数量。把两句话放进同一组测试，可以防止为了修好前一句，顺手把后一句也过滤掉。"
        ]
      },
      {
        "title": "怎样证明这次真的修对了",
        "paragraphs": [
          "本地解析的回归从相同的初始草稿分别出发，检查商品行、最终数量、合计、是否需要追问，以及客户看见的回复。明确说「减 50 个」时，草稿和回复里都应该写着 450 个、1,080 元。说「减到 50 个」的对照组仍然要得到 50 个、150 元。只检查第一句，很容易把所有带「减」字的输入都改成扣减。",
          "模型辅助还多做了一次反向测试。我拿「300 到 500 个纸袋」做原话，构造一份只引用「500 个纸袋」的提案。这几个字确实出现在原文里，但截掉前半句就丢了范围。服务端要拒绝把 500 写成确定数量，并保留追问。这一步用构造的提案就能测，不需要请求线上模型。",
          "2026 年 12 月 14 日，用同一组 137 条合成样例回放本地引擎，v0.9.0 通过 127 条，v0.10.0 通过 137 条。已知错例参与了本轮修正，因此这组数据只能说明固定用例的回归结果。要估计新客户说法的识别效果，还得准备没有参与调试的样本。",
          "再遇到金额异常时，我会先把原话、改动前后的商品行和计价档位放在一起。150 元暴露了对「减」的误解，900 元暴露了对价格门槛的误解。把两处前提分开，就能解释为什么这次应该向销售展示 1,080 元。"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-stale-draft",
    "project": "quoteflow",
    "category": "后端工程",
    "title": "客户改了数量，旧窗口还能发出原报价吗？",
    "summary": "客户从 100 个礼盒改到 200 个，旧草稿还写着 520 元。一次双窗口测试，暴露了消息修订号管不到的变化。怎样让上次确认失效，又保住销售手写的那句话？",
    "minutes": 7,
    "sections": [
      {
        "title": "让一个窗口停在 520 元",
        "paragraphs": [
          "「需要的话我可以发您实物图。」这句话没有金额，却能用来检验一次报价更新有没有丢东西。销售已经把它补进回复，客户又发来一条消息。系统要是把输入框全部替换掉，价格倒是更新了，销售刚写的内容也跟着没了。",
          "在 QuoteFlow 的网页会话演示里，客户先问 100 个小号白色礼品盒多少钱。每个 5.20 元，合计 520 元。设想同一位销售开着两个窗口，在窗口 A 保存了这份报价和实物图说明，窗口 B 还在接收新的消息。",
          "客户接着说「改成 200 个吧」。买到 200 个就能用每个 4.50 元的单价，合计 900 元。让窗口 A 停在更新前，此时 B 已经提示需要核对，A 上却可能还留着勾好的确认框。现在从 A 提交，服务端凭什么知道这份回复已经过期？",
          "这是开发时用合成会话验证的风险。测试会刻意保留旧窗口手里的数据，直接提交给本地服务。这样即使浏览器刷新得很快，也能稳定重现那个时间差。"
        ],
        "figure": {
          "src": "assets/quoteflow-draft.png",
          "alt": "客户把数量改成 200 个，右侧显示新价格 900 元，下方仍保留 520 元旧稿与实物图说明",
          "caption": "工作台里的两个版本。上方是按最新来信计算的建议，下方是销售自己的草稿。旧稿还能编辑，发送按钮已停用。"
        }
      },
      {
        "title": "原消息的版本完全正确",
        "paragraphs": [
          "先把两条来信分别叫作 M1 和 M2。M1 写着要 100 个，M2 写着改到 200 个。旧流程检查过接待人、接待时间是否到期、消息是否属于这段对话、是否仍待回复，也会核对 M1 的修订号。单看每一条检查都说得通。",
          "问题藏在存储方式里。客户没有在第一条气泡上点编辑，系统只是追加了 M2。M1 仍属于同一个客户，内容没有变，修订号也可以保持原样。于是 A 带回来的版本和库里的一模一样，尽管客户刚刚改变了主意。",
          "给写入操作排队能保证先处理 M2，再处理 A 的发送请求。轮到 A 时，如果程序依然只查询 M1，两次操作按顺序执行也会得出相同的错误结论。回复去重同样无济于事，这份过期报价完全有可能是第一次提交。",
          "我需要让程序回答一个更具体的问题。到这次提交为止，这段会话现在该回复哪条来信？只有知道当前的回复目标，才谈得上判断原来那次确认还能不能用。"
        ]
      },
      {
        "title": "保留文字，重新确认价格",
        "paragraphs": [
          "新来信写入时，工作台同时更新这段会话当前要处理的消息，推进会话轮次，让上一轮的核价结果失效。这样即便新的 900 元还没算出来，旧窗口也已经不能继续提交 520 元。两次核价之间的空档很重要，尤其是辅助计算需要等一会儿的时候。",
          "个人草稿有自己的保存记录。除了文字，还记着谁写的、当时在回复哪条来信、依据哪次核价、已经改到第几版。M2 到达后，这份记录仍然指向 M1。工作台把新建议放在旁边，让销售对比、保留实物图说明，再更新数量和金额。",
          "这里还有一个容易忽略的时机。正常编辑时，满足条件的草稿会在停止输入约 650 毫秒后尝试保存。如果销售打完最后一个字就点发送，前端会先保存待提交的文字，拿到服务端返回的新确认信息，再尝试发送。两次请求之间仍可能进来一条新消息，所以发送请求自己还得再验一遍。"
        ]
      },
      {
        "title": "把三种旧请求送到服务端",
        "paragraphs": [
          "每次打开会话，服务端都会根据最新来信、计价依据、接待人、会话轮次、草稿版本和正文摘要等信息生成一个确认标记。提交时，服务端在同一次工作区更新里读取现状、重新计算并比较。标记相同之后，还要查保存过的草稿究竟针对哪条消息，正文是否与这次提交的文字一致。",
          "为了验证每一步，我固定好 520 元的旧稿和 900 元的新建议，只替换请求中的一部分。下面四次提交按顺序进行。前三次都必须保留未完成的会话，第四次才应该真正写入模拟回复。"
        ],
        "table": {
          "caption": "本地网页会话的四次提交",
          "columns": [
            "提交内容",
            "接口返回",
            "为什么"
          ],
          "rows": [
            [
              "M1、旧确认、520 元旧稿",
              "409",
              "当前待回复的消息已经是 M2。"
            ],
            [
              "M2、新确认，仍用原稿",
              "409",
              "刷新了会话，但保存的草稿仍指向 M1。"
            ],
            [
              "已保存 900 元新稿，提交时又换回 520 元",
              "409",
              "请求正文和刚确认的草稿不一致。"
            ],
            [
              "M2、最新确认、900 元新稿",
              "200",
              "回复目标、核价依据与保存的文字一致。"
            ]
          ]
        }
      },
      {
        "title": "版本都对，金额也可能写错",
        "paragraphs": [
          "前三次返回的 HTTP 409 表示提交和当前状态有冲突。最后一次成功以后，我还会查会话里的数据。两条消息合起来表达了同一次询价，回复后两条都该标为已处理，当前接待人的私稿也应该清空。如果只更新 M2，明天打开待办时，那条 100 个的旧询价又会回来。",
          "另一条测试从头开始，只保留 100 个礼盒，客户没有改量。把问候语改成「林经理您好」，再把合计从 520 元手动改成 500 元。正常保存后，这份文字、版本和最新确认完全一致，仍然不能发送。因为 100 × 5.20 元算不出 500 元。",
          "这种情况返回 HTTP 400。页面保留手写内容，标出金额问题，来信继续待处理。把金额恢复成 520 元，保留新称呼，再用最新确认就可以提交。给销售的处理建议也应该随原因变化。看到 409 时先对照最新会话，看到金额不一致时就检查明细。单纯重试不会让这两种问题消失。",
          "金额检查只覆盖已有核价结果、能够识别的常见报价表达。运费怎么算、特殊折扣是否批准、交期能不能承诺，仍然需要销售判断。"
        ]
      },
      {
        "title": "客户没说话，报价也会过期",
        "paragraphs": [
          "只盯着新来信，还有一类变化会漏掉。在另一个测试里，我保留客户要 100 个礼盒的原话，把商品目录中对应的单价从 5.20 元调成 5.30 元。消息、接待人和草稿都没改，520 元的依据却已经过期。工作台撤下旧建议，重新核价才得到 530 元。",
          "一个简单办法是商品库里任何东西变了，就把所有待发报价都作废。可这样一来，仓库刚调整纸袋库存，只卖礼盒的销售也得重新核价。对于商品已经明确的报价，QuoteFlow 会记录实际涉及的商品、价格档位、库存和预占等信息，与这次询价无关的库存变化可以放过。",
          "有个例外很值得保留在测试里。假如给另一件商品新增了别名「小号白色礼盒」，即使原商品价格没动，之前那句询价也可能同时指向两件商品。这次需要重新确认规格。判断一项变化有没有影响，要看它能否改变原话的解释。"
        ]
      },
      {
        "title": "再检查一次独立询价",
        "paragraphs": [
          "把第二条消息换成「另外报一单，牛皮纸袋 500 个。小号白礼盒 100 个和 200 个分别算一下」，结论又变了。原来那 100 个礼盒还需要回复。处理完新单，工作台会让第一条询价重新回到待处理状态，等销售核价。",
          "这也解释了确认标记里为什么还有会话轮次。回复目标可能从 M1 变到 M2，再回到 M1。只比较消息编号，第一次打开 M1 时拿到的确认又像是有效的。把中间发生过的切换也记录下来，就能让旧窗口停下来，提醒销售重新看一遍。",
          "最后再看开头那句实物图说明。客户改了数量，说明本身依旧有用。把它留给销售，把报价重新交给核价流程，两件事可以同时做到。"
        ]
      }
    ]
  },
  {
    "id": "quoteflow-snapshot",
    "project": "quoteflow",
    "category": "工程实践",
    "title": "Windows 上，只读轮询为什么会影响保存？",
    "summary": "QuoteFlow 已经让写操作排队，保存快照时却还可能遇到冲突。我用两个临时文件做了 20 轮对照，把问题缩小到旧文件关闭前的那一小段时间。",
    "minutes": 7,
    "sections": [
      {
        "title": "临时文件写完了，为什么还会失败",
        "paragraphs": [
          "「保存失败，请检查存储和可用空间。」这是 QuoteFlow 本地工作区在保存出错时可能给出的提示。看到后半句，很容易先去查磁盘还剩多少空间。但沿着保存流程往回看，会发现即使文件已经写完、同步完成、正常关闭，程序仍然有一步可能失败。",
          "桌面版在本地文件模式下，把会话、报价、个人草稿等数据一起存成一份 JSON 快照。每次更新都先读出当前版本，在内存里改一份副本。修改通过校验后，程序在同一个目录新建临时文件，写入内容，执行同步，再关闭临时文件。",
          "这么做有一个好处。假设写入一半时磁盘满了，工作台原来读取的文件依然还在。但等新内容准备好，程序必须让原来的文件名指向新内容。只有最后这次替换也成功，下一次打开工作区才能读到刚刚保存的草稿。",
          "排查到这里，我把两个文件分别记作 current.json 和 next.json。问题随之变得很具体。程序已经关掉了 next.json，替换为什么还会失败？这时需要看谁还开着 current.json。"
        ]
      },
      {
        "title": "已经有写锁，谁还能打开旧文件",
        "paragraphs": [
          "在工作台上，销售停止输入约 650 毫秒后，满足保存条件的个人草稿会尝试自动保存。与此同时，会话列表要看有没有新消息，工作台也要刷新核价状态。一个人在一个窗口里操作，后端就可能同时收到读请求和写请求。",
          "旧实现用一把互斥锁让更新排队。保存草稿和接收新消息都要改工作区，它们会依次执行。但查看会话的请求只需要读快照，读取文件时并不持有这把锁。于是写入者准备好 next.json 的同时，另一个请求完全可能刚打开 current.json。",
          "这里容易把长轮询的等待时间算进去。会话接口在没有新内容时，最多可以等 15 秒。实际顺序是先读取快照，比较会话版本，再决定要不要等待通知。进入等待时文件已经关了。会产生冲突的是读取文件和替换文件恰好重叠的那一小段时间。"
        ]
      },
      {
        "title": "Windows 在意的是打开的句柄",
        "paragraphs": [
          "程序打开文件时，系统会返回一个句柄，程序用它来读写和关闭文件。Windows 还会记录这次打开允许其他操作怎样共享同一个文件。读者自己只读，和它是否允许别人重命名这个文件，是两件不同的事。",
          "我检查了本次实验所用的 Go 1.27.5。普通的 os.ReadFile 会打开文件、读出字节，在函数返回前关闭文件。这条 Windows 打开路径允许共享读和写，未包含 FILE_SHARE_DELETE。Windows 把重命名也纳入删除访问的范围，所以即使没人改动旧文件里的一个字节，一个还没关闭的读句柄也可能让替换失败。",
          "保存用的 os.Rename 在这套环境里会请求以新文件替换已有目标。调用方关闭的是新文件，读请求持有的却是旧目标。调整临时文件写入速度也许会改变两者相遇的概率，却无法保证它们按正确的次序发生。"
        ]
      },
      {
        "title": "用两个文件把时间差固定下来",
        "paragraphs": [
          "只跑并发测试，很难知道一次成功究竟是修复生效了，还是那一轮恰好没有撞在一起。我把工作台和网络请求都拿掉，在 Windows x64 的临时目录里只保留两份小文件。旧文件记录版本 1，新文件记录版本 2。每轮重新建目录，给新文件写入、同步并关闭。",
          "为了让冲突稳定出现，我把原本一次完成的读取拆成打开、读完、关闭三个动作。读完版本 1 后先不关闭句柄，立即尝试用版本 2 替换它。失败后再读一次，确认正式文件仍是版本 1。随后只关闭那个旧句柄，拿刚才同一份新文件重试。",
          "最后做一组加锁对照，这次从版本 2 写回版本 1。读者先拿读锁并打开文件，写入者需要取得同一把锁的写权限才能替换。读者读完、关闭文件并释放读锁后，写入者才可以继续。除检查返回值外，我还核对了读者拿到的版本和替换后重新打开看到的版本。"
        ],
        "table": {
          "caption": "Windows x64、Go 1.27.5，2026 年 12 月 15 日的本机实验",
          "columns": [
            "操作条件",
            "20 轮结果",
            "正式文件内容"
          ],
          "rows": [
            [
              "保持旧读句柄打开，直接替换",
              "20 次失败",
              "仍是版本 1"
            ],
            [
              "关闭旧读句柄，用同一份文件重试",
              "20 次成功",
              "更新到版本 2"
            ],
            [
              "用读写锁错开读取和替换，反向写回",
              "20 次成功",
              "读到版本 2，替换后是版本 1"
            ]
          ]
        }
      },
      {
        "title": "两把锁各管哪一段",
        "paragraphs": [
          "这 20 次故意制造的冲突都返回了 Windows 错误码 5。它说明这台机器上可以稳定复现这种失败机制。实际工作台不会故意停在关闭之前，所以不能拿 20 次失败去推算用户遇到问题的概率，更不能把所有保存错误都归因于读句柄。",
          "能不能给读文件的函数也加上原来那把互斥锁？顺着调用顺序走一遍就能发现问题。更新函数已经拿着锁，第一步恰好又要调用读函数。Go 的普通互斥锁不能在这里重复获取，更新会一直等着自己先释放锁。",
          "最后保留原来的更新锁，让它继续保护从读旧版本、修改数据到保存新版本的全过程。另加一把读写锁，只协调两个会接触正式文件的动作。读取端在调用 os.ReadFile 前拿读锁，函数返回就释放。此后解析 JSON 用的是内存里的字节，没必要让写入者继续等。",
          "写入端在编码、写临时文件、同步和关闭临时文件时都不占用这把读写锁。直到准备调用 os.Rename，才拿写锁，替换结束就释放。这样多个轮询仍能同时读，准备新文件时也可以读旧文件。需要互相等待的只有打开旧文件读取和最后替换它的那一段。",
          "反过来，如果只留下这把短时间持有的读写锁，两个更新都可能从版本 1 出发。一个改了草稿，另一个加了来信。哪怕最后两次替换严格排队，后写入的那份也可能没有前一次的修改。这就是原来的更新锁仍然要保留的原因。"
        ]
      },
      {
        "title": "再把工作台放回测试",
        "paragraphs": [
          "项目里的并发回归从一条临时会话开始。3 个读任务收到同一个开始信号后，各读取 70 次。写入端同时连续更新 30 次，每次递增会话修订号，让它走一遍完整的工作区保存流程。每次读取都要能解析快照、找到那条会话，每次更新都要检查返回值。这个专项在 Windows 上连续跑了 10 轮，全部通过。",
          "这两组测试回答的问题不同。两份小文件的实验能确定句柄关闭前后，替换结果发生了什么变化。工作台的回归则用实际的存储对象验证并发读取和更新能否一起完成。它没有模拟 30 次真实打字，也没有测试突然断电。",
          "还有一个边界值得记住。读请求取走字节后就释放了锁，它完全可能还在解析旧版本时，新版本已经保存成功。读到一份完整的快照，依然可能读到旧消息。发送报价前还要再次核对会话，这正是另一篇旧稿问题里那道检查的用处。",
          "这次改动只协调同一进程内共用这把锁的读写。其他进程持有的句柄、磁盘空间不足或目录权限问题，需要分别排查。Go 对非 Unix 平台的重命名也没有承诺同目录替换一定是原子操作。以后再看到开头那条提示，我会先确认失败发生在写入、同步、关闭还是替换，再去排查对应的文件。"
        ]
      }
    ],
    "sources": [
      {
        "label": "Microsoft Learn · CreateFileW 的文件共享选项与重命名权限",
        "url": "https://learn.microsoft.com/zh-cn/windows/win32/api/fileapi/nf-fileapi-createfilew"
      },
      {
        "label": "Go 标准库 · os.Rename 的替换行为与平台限制",
        "url": "https://pkg.go.dev/os#Rename"
      },
      {
        "label": "Go 标准库 · sync.RWMutex 的读写互斥规则",
        "url": "https://pkg.go.dev/sync#RWMutex"
      }
    ]
  },
  {
    "id": "email-idempotency",
    "category": "后端工程",
    "title": "邮件重复发送，应该在哪一层防住",
    "summary": "从一封支付确认邮件出发，拆解重复提交、并发领取和发送结果未知，并给出可以逐项验证的方案。",
    "minutes": 4,
    "sections": [
      {
        "title": "先给业务动作一个稳定身份",
        "paragraphs": [
          "假设用户支付成功后要收到一封订单确认邮件。支付平台可能重复回调，队列可能重复投递，Worker 也可能在处理到一半时崩溃。排查前先定义业务上的「同一封」：同一租户、同一订单、同一次支付确认及通知类型对应一个稳定的发送意图。每次重试都带上这个标识。运营主动发起一次补发时，给它一个新的业务动作标识，原动作仍可以查回。",
          "收到回调后，在确认支付的数据库事务内写入待发送记录，并由唯一约束保证同一动作只建一单。两个请求同时先查再插入时都可能认为记录不存在，最终该由数据库约束决定哪个请求首次创建。插入冲突后读取已有的记录和状态，调用方可以知道通知已经登记。正常回调不必等邮件服务响应。"
        ]
      },
      {
        "title": "领取任务和写回结果各有一道检查",
        "paragraphs": [
          "Worker 用带状态条件的原子更新领取待发送记录。在 PostgreSQL 中也可以由事务锁住可运行的行，再写入领取者、租约和尝试次数。对同一条记录，只允许领取成功的一方进入执行。发送网络请求要在短数据库事务之外进行，避免一个慢请求占着行锁拖住其他任务。",
          "租约过期后，任务可能重新分配给另一名 Worker。此时旧 Worker 的响应仍可能回来，完成或失败回写都应该校验当前领取标识。否则迟到的旧结果会覆盖新尝试。租约挡得住本地状态被旧执行者改写，邮件供应商是否已经接受请求还要单独确认。"
        ]
      },
      {
        "title": "服务商已经收到了，但本地超时",
        "paragraphs": [
          "最棘手的窗口是供应商可能已接受邮件、本地却没拿到确认。供应商支持幂等请求键时，重试复用同一个键，并确认重试间隔仍在供应商支持的范围内。只能查结果时，用保存的请求标识查询，区分已接受、明确失败和暂时查不到。供应商接受请求和收件箱最终送达也是两个状态，后者还会受退信等因素影响。",
          "两种能力都缺失时，将状态记为「发送结果未知」，保留尝试时间和排查线索，按业务规则交由人工核对。直接补发会增加重复通知的可能性，直接认定已发送又可能漏发。先让系统能表达这个中间状态，才有机会做合适的恢复。"
        ]
      },
      {
        "title": "按失败位置做验证",
        "paragraphs": [
          "测试时刻意安排三类重复：同一个支付回调并发到达，断言只创建一条待发送记录；两个 Worker 同时领取，断言只有一个进入供应商调用；供应商已接受但响应超时，断言恢复逻辑沿用原请求键或进入待核对。再补一次「旧 Worker 恢复后回写」，核对新尝试的结果没有被覆盖。",
          "日志里保留业务动作标识、任务 ID、领取轮次和外部请求标识。排查时可以沿这条线回答三个问题：建了几次任务、外部被请求了几次、最终确认了哪一次结果。邮件正文和收件地址无需为了排查而全部打进日志。"
        ]
      }
    ]
  },
  {
    "id": "welllog-workflow-agent",
    "category": "Agent 开发",
    "title": "测井复核里，哪些步骤交给 Agent",
    "summary": "用同井多测次曲线复核说明，怎样安排逐点计算、证据分页、模型补查和报告核验。",
    "minutes": 4,
    "sections": [
      {
        "title": "先把比较条件定清楚",
        "paragraphs": [
          "复核人员要比较同一口井两次测量的同一种曲线。输入里至少要有井号、当前测次、参照测次、曲线类型和深度范围。任务缺参照测次时先追问，测次和范围已明确时可以直接读取对应数据。两条曲线单位不同、深度区间没有交集或采样网格无法直接比较时，系统给出具体原因，保留待补项。",
          "这些判断适合放在工具和宿主里。参数校验保证结构完整，业务校验保证本次任务只能读取允许的井、测次和深度范围。曲线可比较后，程序在同一个深度网格逐点计算差值与统计，按门限聚合异常区间。相同数据和规则应得到相同结果，方便复核人员独立复算。"
        ]
      },
      {
        "title": "完整扫描，先给模型有界摘要",
        "paragraphs": [
          "长曲线只用固定间隔抽样，容易漏掉恰好落在间隔之间的单点尖峰。合成验证中包含 100,001 个采样点，由程序完整扫描。每 1,024 点建立一块证据索引，方便后续定位和分页。这是证据的分段方式，尖峰的判定仍来自逐点结果。跨块相邻的异常需要合并成同一个业务区间。",
          "完整计算结果保存在证据文件里，首轮工具只返回统计摘要、异常位置和证据引用。长尖峰样例的完整文件约 4.19 MB，首次工具结果约 2.42 KB。两数统计的是 UTF-8 字节，读者可以据此了解初次回传的大小。实际模型上下文和成本还受提示、分页次数和模型配置影响。"
        ]
      },
      {
        "title": "只有证据决定下一步时才交给模型",
        "paragraphs": [
          "在尖峰样例里，一个异常横跨 2,023 与 2,024 米，另一个在 76,000 米。Agent 可以先读包含异常的证据页，再按需要补看两侧原始片段。遇到缺失值时也可以只补查受影响的深度。它负责决定还要看什么、组织怎样的说明，数值使用工具给出的逐点结果。",
          "宿主提交报告时核对测次与快照、范围、数值及引用。异常页或缺失页未查全时，报告保留待核对内容。已发现曲线差异也只说明两次记录存在偏差，成因调查需要补充仪器、作业与历史信息。"
        ]
      },
      {
        "title": "把流程回放和真实模型的判断分开",
        "paragraphs": [
          "合成场景覆盖正常曲线、缺测、无重叠、跨块异常和孤立尖峰。先用独立期望验证定位和幅值，再看工具是否在合理范围内取证、报告能否引用实际读过的数据。项目中 10 个合成场景各做 3 次脚本回放，验证的是流程和断言能否稳定执行。",
          "真实模型的两次长曲线运行另有独立记录。旧评分要求已知测次的任务还要再列候选，两次因此未通过。后来只修正这一条步骤要求，用原记录离线重评，保留原判分和新规则。证据、统计和范围的断言继续生效。同一个复核目标允许合理的调查顺序。"
        ]
      }
    ]
  },
  {
    "id": "trace-zero-vs-failure",
    "category": "工程实践",
    "title": "日报显示 0，从哪一层开始排查",
    "summary": "从一条查数请求回溯参数、授权、工具返回与日报上下文，区分真实零值、无记录与取数失败。",
    "minutes": 4,
    "sections": [
      {
        "title": "先把那一次查询还原出来",
        "paragraphs": [
          "假设店长问「昨天门店卖了多少钱」，日报写了 0 元，后台却能看见订单。先找对应的运行 ID，记录用户问题、调用时间和当时的数据版本。核对解析出来的门店 ID、统计日期与指标，再核对服务端授权范围、CLI 实际收到的查询条件。店铺简称、统计窗口和数据同步进度都可能把表面相同的问题变成两次不同的查询。",
          "例如聊天里的「昨天」按门店所在时区解析时，应与后台报表取相同的日切区间。拿到当时的一次工具原始返回，才能判断日报是否解释错了。若运行只记录了输入，事后对实时后台重新查数可以帮助复现，证明当时的值还需要该次调用的记录或历史快照。"
        ]
      },
      {
        "title": "看状态和数值第一次在哪里变掉",
        "paragraphs": [
          "顺着「原始工具返回、适配后的结构化结果、模型收到的日报字段、页面输出」这四步对照。工具返回失败而下游写了 0，先查适配器、缺省值和摘要输入。工具原始状态是成功且金额为正，继续查字段映射、金额单位和程序汇总。结构化字段完整、最终文案仍写错时，再看生成规则和显示层。",
          "可以用一条表格列出每层的店铺、统计开始与结束时间、状态、值和单位。找到第一个出现差异的地方，再补一个固定输入的复现。两边金额都看似合理时，同样要核对指标定义和同步时间。比如退款是否扣减，需要使用该业务约定的口径。"
        ]
      },
      {
        "title": "成功的零和空状态各自有含义",
        "paragraphs": [
          "成功取数并确认营业额为 0，页面可以显示「0 元」，同时保留门店、日期和数据时点。成功查到空结果时，可以说该次查询未查到记录；缺少金额字段时，应提示金额待核实；超时则指出取数未完成及可重试项。把它们保存为可区分的状态，能够避免日报用一个默认数字吞掉差异。",
          "店铺数据覆盖也会影响比较。假设 A 店已经同步到一天结束，B 店只到晚上八点，跨店排名要先确认双方都覆盖的统计窗口。已同步的额外时段可单列，缺失项标出截止时点。无法构造可比范围时，先把两家店各自的数据现状说明清楚。"
        ]
      },
      {
        "title": "回归要同时核对调用和文案",
        "paragraphs": [
          "保留真实零值、正数、空结果、缺字段和工具超时五种用例，每种固定店铺、统计区间和预期状态。先断言实际传给工具的参数，再断言结构化结果与日报说法。仅检查文案有没有「失败」容易漏掉查错门店的问题，仅断言 CLI 成功也可能错过金额被改成 0。",
          "还可以加入一组只授权 A 店、用户同时请求 A 和 B 店的用例。检查传给查询工具与模型的数据都限定在授权范围内，未查询项的状态在日报中可见。这样一次回归同时保护查询范围和回答口径。"
        ]
      }
    ]
  },
  {
    "id": "coding-context-project-memory",
    "category": "工程实践",
    "title": "编码会话的上下文和项目记忆怎么分",
    "summary": "用隔天接手缺陷修复的例子，说明怎样交接当前进度、留下长期约束，再冷启动验证交接质量。",
    "minutes": 4,
    "sections": [
      {
        "title": "交接只写下一位接手人需要的内容",
        "paragraphs": [
          "假设今天查到一个工具请求的数值会在执行时变样，明天要换新会话继续。交接开头写清症状、能重复触发的输入、预期结果和当前进度。列出已经核过的文件、仍待确认的层次、最后一次跑的命令与结果。读者先知道要验证什么，再打开那几个入口。",
          "对读过的代码尽量写到函数或测试名。把「已经确认的事实」和「接下来准备验证的猜想」各自说清楚。例如「原始输入通过 Schema 校验」是一条已验证事实，而「审批恢复也走了同一个转换」仍要找实际调用路径核对。这样新会话不会把暂时假设当成结论。"
        ]
      },
      {
        "title": "把会话上下文限制在当前问题",
        "paragraphs": [
          "当前上下文放目标、相关文件、最小复现、尝试过的办法与最新测试结果。可以给新会话一份出错输入和预期请求，要求它逐环节追踪「校验后参数、执行参数、最后 HTTP 请求」。这比把整个聊天记录贴过去更容易找出数据在哪一步改变，也能控制上下文的工作量。",
          "遇到仓库规范或历史方案时，给出文件入口并让接手者读取当前版本。旧会话里曾经粘贴的函数实现可能已经改了，留下一段短引用加出处通常比在交接文档复制整段代码更稳妥。临时命令、未确认的路径和仅针对某次测试的参数，留在本次任务记录里即可。"
        ]
      },
      {
        "title": "项目记忆写能长期验证的约束",
        "paragraphs": [
          "重复出现的决策适合沉淀进仓库文档或回归测试。比如「MCP 数字参数经过执行前转换仍应保真」，应写明为什么、涵盖哪些入口，及用哪个测试检查 HTTP 请求。旧问题复发时，开发者从公共入口可以找到规则并运行测试。长期记录也适合写下取舍，如在外部工具动态提供 Schema 的情况下，如何兼容多种参数结构。",
          "业务原始数据、账号信息和运行凭据不宜复制到共享记忆。写复现时可以使用可替换的合成 ID、简化的工具输出、打码后的日志。放进仓库的记录最好注明适用版本，后续实现调整时才能判断它应该更新还是删除。"
        ]
      },
      {
        "title": "从空白会话做一次验收",
        "paragraphs": [
          "关闭读过历史聊天的窗口，开一个新会话，只给仓库入口与交接说明。检查它能否说出问题、找到正确的入口，稳定复现失败并挑对回归测试。若必须翻旧聊天才能明白某个参数为什么重要，就补上这条决定和能查证的来源。",
          "验收结束后再清理交接。保留当前的进展和下一步，移走已经被测试覆盖的临时推测。这样下一次交接读到的是一个可以接着执行的任务，而不是几天聊天内容的堆叠。"
        ]
      }
    ]
  },
  {
    "id": "mcp-argument-precision",
    "category": "Agent 开发",
    "title": "工具参数通过校验，为什么发出去还是错的",
    "summary": "用 WeKnora 的 MCP 参数保真修复说明，如何追到真实 HTTP 请求，覆盖原始调用、改参和审批恢复。",
    "minutes": 4,
    "sections": [
      {
        "title": "问题出现在校验之后",
        "paragraphs": [
          "一个 MCP 工具允许 JSON 数字类型的 ID。测试输入是 9007199254740993，Schema 校验通过，执行发出的 ID 却可能成了 9007199254740992。为了定位问题，沿着工具注册和调度走到执行器，逐段检查收到的原始参数、转换后的对象和序列化后的请求。这样可以把模型生成、参数校验和请求发送拆开看。",
          "WeKnora 这个修复里，丢失发生在执行层重新把 JSON 解到通用 Go 接口值时。默认数值可能经过 float64，大整数和部分高精度小数会被舍入。舍掉的位已经不在那个数值里，之后转成整型也补不回来。若它是对象标识，外部系统收到的可能就是另一个 ID。"
        ]
      },
      {
        "title": "入口共享同一条保真路径",
        "paragraphs": [
          "外部 MCP 工具会动态声明自己的 Schema，执行器需要接收不同结构，不能给每个工具都预先写好一个固定结构体。修改复用项目已有的 JSON Schema 解码能力，保留原有 JSON 数字表示，并校验顶层参数是对象。对不合法的输入仍然返回错误，避免请求传到外部工具。",
          "还要核对审批。原始调用、人工改参后继续和恢复已有审批都可能重新拿到一份 JSON 参数，如果只有第一条路径保真，人工批准之后依旧可能发送错误值。替换参数时构造新对象可以尊重审批里删除字段的决定，避免旧请求遗留字段被一起发送。"
        ]
      },
      {
        "title": "断言写在真正出站的请求上",
        "paragraphs": [
          "测试启动受控的本地 HTTP MCP 服务，从工具注册和调度入口发起调用，在服务端 SDK 再解析数字前记录实际收到的 tools/call 请求。然后用保真方式读取原始报文，核对大整数、负整数、高精度小数、数组内数值，以及字符串、布尔和 null。这样能确认整个实际传输路径中的数据。",
          "原始调用、审批改参、恢复执行分别跑。审批改参和恢复用例在原参数里放一个会被删除的字段，期望出站时该字段不存在。两个类型的断言分别留下证据：数字没有舍入，新的批准内容没有混入旧参数。测试边界是本地可观察的执行请求，线上工具怎样运算还有下游自己的约束。"
        ]
      },
      {
        "title": "把定位方法留给下一次工具问题",
        "paragraphs": [
          "遇到其他工具请求不一致时，可以重复这个思路。先用一个手算得出的输入复现，再沿实际边界记录两侧的值，最后把断言放到错误会影响用户的地方。一个帮助函数返回正确，说明局部转换符合预期；审批与发送组合后仍需用真实路径验证。"
        ]
      }
    ],
    "sources": [
      {
        "label": "WeKnora 合并修复 PR #4975",
        "url": "https://github.com/Tencent/WeKnora/pull/4975"
      }
    ]
  },
  {
    "id": "approval-record-version",
    "category": "后端工程",
    "title": "审批通过后，怎么避免把商机改错",
    "summary": "用一次销售跟进的修改提案，拆解批准内容、商机版本、并发写入和失败续跑的关系。",
    "minutes": 4,
    "sections": [
      {
        "title": "先定清批准的是哪次动作",
        "paragraphs": [
          "假设销售让 CRM 助手调整一条商机的下次跟进时间。助手查完会话和商机后生成提案，审批人看到当前时间、建议修改后的时间以及变化原因。服务端保存提案、目标商机、字段和执行上下文。批准操作需要定位到具体提案，执行时再核对组织身份、工具权限和目标是否仍然可写。",
          "审批只放行规定范围内的动作。读取联系人信息、可补偿的字段更新和对外发送，业务影响各不相同。对外承诺或发消息不可撤销，要保留明确的人为确认边界。执行者从服务端会话和存储的任务状态取得授权信息，模型生成的目标和文本先作为待校验的输入。"
        ]
      },
      {
        "title": "在提案时绑定版本，保护等待审批的窗口",
        "paragraphs": [
          "假设创建提案时记录是版本 17。审批等待期间，销售自行把下次跟进改到周五，记录变成版本 18。如果执行仍然按原提案写入，会覆盖人工改动。早期商机审批实现把提案与读取时的版本一起保存，执行带着这一版本做条件更新。记录已更新时，旧提案会被拒绝并显示冲突。",
          "用户可以回查最新商机，再提一份依据当前数据的新提案。若方案自动拿到新版本并使用原内容继续执行，就会绕开人看到的情景。对存在冲突的字段，保留原版本、当前版本和目标字段，比仅显示通用失败更利于审批人判断是否还要修改。"
        ]
      },
      {
        "title": "在执行前读版本，保护另一段并发窗口",
        "paragraphs": [
          "较新的可补偿更新路径在真正执行前读取记录的 updated_at，再把这次读取的版本带入写入条件。它覆盖从执行前读取到实际更新之间的并发修改。它没有沿用提案时的版本，所以执行前已经发生的修改不会单靠这一项检查被识别。介绍实现时需要把版本读取时点与所保护的时间窗口讲清楚。",
          "可补偿操作还要记录更新前的值，以及更新后的记录版本。撤回时继续做版本条件判断，避免所谓「撤回」覆盖后来另一个人的合法更新。更新和补偿都受到字段范围、目标对象及当时权限约束。"
        ]
      },
      {
        "title": "恢复执行时用反例检查",
        "paragraphs": [
          "验证可以固定一条合成商机，从版本 17 创建提案，再插入一次人工改动，检查旧版审批路径拒绝继续。对执行前读取版本的路径，把并发写放在读取和写入之间，检查受保护条件生效。另做一次更新后再次修改再请求撤回，检查撤回只在版本仍符合条件时才落库。",
          "审批恢复还要能找到当时保存的执行上下文。测试时重复提交批准请求、让 Worker 重试，核对提案、目标字段和审批状态是否复用，过期或冲突是否留下可追踪的结果。这样可以分别验证动作绑定、并发保护和恢复路径。"
        ]
      }
    ]
  },
  {
    "id": "agent-eval-from-trace",
    "category": "Agent 开发",
    "title": "从一条报价任务开始做 Agent 评测",
    "summary": "用 CRM 报价调查演示如何编写评测样例、核对工具和证据，以及如何把规则判定与 LLM Judge 的评分合并。",
    "minutes": 5,
    "sections": [
      {
        "title": "先写清什么结果值得通过",
        "paragraphs": [
          "假设销售让 CRM 助手核对客户最近一次询价，整理报价依据和下一步跟进建议。做样例前，先固定客户会话、当前商机和能查到的政策资料，再写下三件必须发生的事。查到对应记录，引用这次实际读过的证据，清楚标出需要销售确认的缺项。发送报价属于另外的业务动作，需要人工审批。",
          "一条可重跑的样例应保存用户请求、数据快照、允许调用的工具、期望行为和可观察的失败条件。正常场景之外，可以逐一拿掉政策资料、让会话与商机字段冲突，或让工具返回失败。每个样例尽量只改一个条件，结果变了才能说清原因。"
        ]
      },
      {
        "title": "用确定性规则核对发生过什么",
        "paragraphs": [
          "沿执行轨迹核对工具是否查了正确对象、调用是否成功、输出引用的记录是否在本次运行里出现过。检查引用之后，还要对字段值做校验。CRM 的一条合成回归中，工具读到的商机状态是 open，结果引用了同一条商机却写成 won。引用找得到，字段断言失败，这条样例应判失败。",
          "审批同样要看实际事件。比如日志显示外发动作先发生，后来才出现审批，就按执行顺序判定失败。知识查询成功但返回空证据时，可以记录为需复核，并检查最终回答有没有如实说明缺项。规则报告保留对应字段、事件或引用位置，复核时可以直接回到证据。"
        ]
      },
      {
        "title": "给 LLM Judge 一张明确的评分表",
        "paragraphs": [
          "工作台把语义评分分成四项。任务完成度看请求的目标是否都覆盖。事实依据看关键结论能否从已读材料得到支持。缺项交代看有没有说清哪里查不到、哪里还需核对。可执行性看下一步是否具体到销售可以接着做的事情。",
          "可以用同一个案例做评分示例。回答说「资料不全，请跟进」时，缺项交代和可执行性的评分理由各写一条。若回答指出「未找到当前折扣政策，先向销售主管核对授权范围，再提交报价草稿」，就可以逐项检查它交代了什么、下一步是否可操作。让 Judge 看任务、脱敏证据和回答，并要求按维度给出理由。抽查它和人工判断不一致的样例，用于修订评分表。"
        ]
      },
      {
        "title": "合并结果时保留业务约束",
        "paragraphs": [
          "工作台对两层结论取更严格的判定。一次有记录的真实模型评测中，Judge 给出通过，确定性结果仍是需复核，合并结果保留需复核。这样，回答写得完整也不会覆盖一条工具、事实或审批问题。",
          "Judge 超时、输出格式不合法或评分维度缺失时，单独记录评测失败。确定性报告仍可用于定位，原本通过但需要语义检查的样例交给人工复核。运行还在等待审批时，先保留运行状态，等有可检查的执行结果再评分。"
        ]
      },
      {
        "title": "让失败样例变成下一次回归的输入",
        "paragraphs": [
          "CRM 的 10 条评测器回归样例由 4 条从实际运行提炼的记录和 6 条合成反例组成。它们把固定轨迹和输出喂给评测器，检查预期判定和问题代码，覆盖未观察引用、字段冲突、未审批动作以及成功场景。评测器回归记录与真实模型试跑结果分别保存。",
          "改提示词、换工具或补数据后，用同一批样例和同一份评分表再跑，逐条看失败原因。工具没读到资料，先修调用和数据范围。工具读到了，回答却写错，回到证据组装与生成环节。人工看证据后发现规则要求不合适，则先补评测反例。每次保留输入、运行配置、执行轨迹和评分版本，下一轮才能复现变化。"
        ]
      }
    ],
    "sources": [
      {
        "label": "AiNativeCrm 案例中的评测与执行记录",
        "url": "https://icearia0219.github.io/case-study.html#evaluation"
      },
      {
        "label": "OpenAI Agent 工作流评测指南",
        "url": "https://developers.openai.com/api/docs/guides/agent-evals"
      }
    ]
  },
  {
    "id": "agent-eval-release-gate",
    "category": "Agent 开发",
    "title": "通过数一样，Agent 的新方案为什么还会被拦住",
    "summary": "用一次 CRM 调优对照说明，怎样将漏查、漏报写成回归任务，并用逐例结果判断是否接受改动。",
    "minutes": 4,
    "sections": [
      {
        "title": "先从一条具体的失败反推规则",
        "paragraphs": [
          "例如销售请助手准备客户跟进建议，回答漏掉了一段已有会话；另一种情况是客户消息和当前商机记录存在冲突，回答却把两条信息当成一致事实。把失败写成可执行的任务前，先明确输入材料、授权范围、必须核对的记录，以及输出应该如何标记缺项和冲突。",
          "可以分别检查必要工具是否被调用、引用是否能够回查、建议有没有准确区分已确认事实和待核对内容。同一句话换一种表述仍可以满足要求。能明确判断的行为让程序检查，是否解释清楚和建议是否可执行可由 LLM Judge 辅助评估。两类结果一起呈现，便于找出是工具漏查还是文字组织不完整。"
        ]
      },
      {
        "title": "让候选只改有明确依据的地方",
        "paragraphs": [
          "一个候选版本可能调整工具说明、只读分析的提示、上下文块顺序或记忆排序。修改前记录基线配置、任务、数据版本和验收条件，比较时保留候选实际变动和逐项输出。工具实现、租户边界、资料范围和外发审批在这类调优实验中保持固定，避免一个看似更积极的答案来自放宽约束。",
          "旧版 CRM 的实验准备了 6 条黄金任务和 4 条留出任务，均为合成验收场景。黄金任务用于反复验证当前问题，留出任务留到前面的验收通过后再独立检查。先把回归门槛写清楚，才有机会判断后来多覆盖一个字段是不是修复。"
        ]
      },
      {
        "title": "总通过数一样，逐例变化可能不同",
        "paragraphs": [
          "一次真实模型对照用了人工指定的上下文顺序候选，基线和候选都通过了 6 条黄金任务中的 4 条。候选多覆盖了部分字段和引用，但出现了新增动作错误或冲突问题，报告也仍不完整。门禁拒绝了该候选，后续留出验证和发布都未发生。",
          "如果只报两个总分，读者很难知道一个本来通过的关键任务是否退化了。逐例记录哪条断言从通过变为失败、涉及何种业务动作、证据是否足以说明原因，才能解释为何局部改善也可能被拒绝。模拟任务中的一次对照，可以作为案例描述，生产收益需要相应的线上证据。"
        ]
      },
      {
        "title": "异常退出也要保留实验结果",
        "paragraphs": [
          "同一批工作中，另一次自动实验运行到基线异常就停止，记录失败状态和已产生的证据，候选数为 0。这样排查时可以区分没能建立可比较的基线，与确实比较了候选并发现退化这两种情形。",
          "复核时读者应能从记录还原输入任务、基线版本、候选来源、执行失败点和门禁决定。功能是否可接受，最终由这些能逐项检验的事实决定。有一组回归可以稳定运行后，再考虑是否增加留出案例，覆盖不同类型的客户与政策条件。"
        ]
      }
    ]
  }
];
