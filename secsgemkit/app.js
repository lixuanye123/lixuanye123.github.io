(function () {
  "use strict";

  var CFG = window.SECSGEMKIT_CONFIG || {
    trialDownloadUrl: "https://github.com/lixuanye123/SecsGemKit/releases/latest",
    wechatId: "",
    wechatOfficialAccount: "半导体自动化笔记",
    xianyuUrl: "",
    xianyuCoreUrl: "",
    xianyuTroubleshootUrl: "",
    githubIssuesUrl: "https://github.com/lixuanye123",
    contactEmail: "1224846840@qq.com",
    contactEmailEn: "lixuanye777@gmail.com",
    authorHomeUrl: "../index.html",
    wechatRemarkCn: "添加请备注：SecsGemKit + 机型/框架（如 net48 / net8）",
    wechatRemarkEn: "Please include note: SecsGemKit + target framework (net48 / net8 / net10)",
    deliverySlaCn: "确认抬头并付款后 2 小时内发货（工作日白天最晚当晚 22:00 前 / 24h 内必达）",
    deliverySlaEn: "Delivered within 2 hours after licensee confirmation & payment (same-day by 22:00 CST / within 24h guaranteed)",
  };

  /* ==================== Bilingual Text Dictionary ==================== */
  var I18N = {
    zh: {
      metaTitle: "SecsGemKit 2.0 · 零第三方依赖 C# 设备端 SECS/GEM + GEM300 源码协议栈（.NET 4.8 ~ .NET 10）",
      "nav.home": "作者主页",
      "nav.cap": "核心能力",
      "nav.demo": "实测验证",
      "nav.pricing": "版本定价",
      "nav.services": "联调服务",
      "nav.fulfillment": "支付与发货",
      "nav.faq": "常见问题",
      "nav.cta": "免费下载评估版",

      "hero.title": "零第三方依赖的 C# 设备端 <span class=\"hl\">SECS/GEM</span> 协议栈，<br>一套源码覆盖 .NET&nbsp;Framework&nbsp;4.8 至 .NET&nbsp;10",
      "hero.sub": "专为半导体、光伏、面板与自动化设备上位机打造。存量产线 WinForms / WPF 工控机无需升级 .NET 运行时即可直接嵌入；提供免装 win-x64 自包含评估包，连机自动适配任意第三方机台跑通 20/28 步全量预检（带真机安全只读护栏与严格三态判定），一键导出 HTML 与零依赖 8 工作表 Spec 比对 Excel (.xlsx)。",
      "hero.ctaPrimary": "下载免装免费评估版（Trial）",
      "hero.ctaSecondary": "查看版本与企业采购",
      "hero.mirrorLbl": "双包可选（win-x64 免装 95MB / 轻量 4MB）：",
      "hero.mQuark": "夸克网盘（免提取码）",
      "hero.mBaidu": "百度网盘",
      "hero.mBaiduCode": "提取码 drxc",
      "hero.trust1": "全源码明文交付 · 零混淆无加密狗",
      "hero.trust2": "无单机台 Runtime 抽成 · 支持多机型复用",
      "hero.trust3": "闲鱼担保 / 自然人代开电子普票 · 2 小时内发货",

      "m.m1": "第三方 SECS 依赖（Native 零反射）",
      "m.m2": "net48 · netstandard2.0 · net8 · net10",
      "m.m3": "双运行时单测（net48 96 + net10 111）",
      "m.m4Val": "15/15 + 反向",
      "m.m4": "Python secsgem v0.3.0 双向实测互通",
      "m.m5": "P50 往返时延 · 100% Spool 补发",

      "cap.kicker": "ARCHITECTURE & CAPABILITIES",
      "cap.title": "按产线 FAT 验收标准打磨的三层协议栈架构",
      "cap.sub": "不是拼凑的开源包装壳——从字节级 SECS-II 编解码到 E30/E41/GEM300 表驱动状态机与 PLC 桥接，每一层边界清晰、单测覆盖、可直接二次开发。",
      "cap.c1t": "纯自研 Secs.Hsms 零依赖引擎",
      "cap.c1d": "完整实现 15 种 SECS-II 数据格式（1/2/3 字节长度头、大端序、严格畸形帧防御）与 HSMS-SS 主被动状态机。原生单会话保护（SelectStatus=3）、无反射、T3–T8 与 LinkTest 毫秒级可配。",
      "cap.c2t": "三态独立回读与远程命令门控",
      "cap.c2d": "HSMS 链路态、GEM 通信子态（WaitCra / WaitDelay）与 E30 五态控制模型（含 AttemptOnline / HostOffline）三层独立回读；离线与 OnlineLocal 自动拒令（HCACK=2）并上报拒令原因。",
      "cap.c3t": "GEM 全系 S/F 与 Full GEM300 表驱动建模",
      "cap.c3d": "覆盖 S1/S2/S3/S5（含完整 E41 异常恢复）/S6/S7（单文件与 ZIP 程式及 S7F27）/S9（F1–F13）/S10/S14/S16；内置全量表驱动 E39 对象服务、E87 载具与装片口、E40 Process Job（含 S16F21 队列余量）、E94 Control Job 与 E90 基板追踪状态机。",
      "cap.c4t": "内存 + 落盘双 Spool 与 CSV 热重载",
      "cap.c4d": "断线缓存默认内存队列，一行注入 FileSpoolStore（JSON Lines + fsync）即支持工控机重启恢复；CSV 字典热重载自动保留主机已下发的 S2F33/S2F35 报告链接。",
      "cap.c5t": "西门子 S7 / 倍福 ADS 桥接模板",
      "cap.c5d": "附独立类库 samples/PlcBridge：西门子 S7（DB100/101 字节序与 STRING 清洗）与倍福 TwinCAT 3 ADS（Pack=1）三通道解耦轮询、四步批次握手防漏脉冲、32 路报警边沿与断线自恢复。",
      "cap.c6t": "跨语言实测互通与 24h 浸泡压测工具",
      "cap.c6d": "附独立 Python secsgem v0.3.0 互通脚本（Native / Secs4Net 双引擎 15/15 全通）与 SoakRunner 压测工具；5 分钟实测工作集仅增 +1.31%、P50 0.31ms / P99 1.57ms、3,158 条事件零丢失。",

      "demo.kicker": "LIVE VERIFICATION & INTEGRATION",
      "demo.title": "真实运行截图与 15 行 C# 极简三层接入",
      "demo.sub": "免装版解压双击 start-demo.bat，直连自带 Demo 或任意第三方机台（非本机 IP 自动开启「真机安全只读」护栏），跑通 20/28 步全量协议预检（支持导入厂方 Spec 清单自动比对缺口），一键导出 HTML 与零依赖 8 工作表 Excel (.xlsx) 规范档案。",
      "shot.t0": "双端 FAT 总览",
      "shot.t1": "主机自动验收",
      "shot.t2": "三态独立监控",
      "shot.t3": "状态门控拒令",
      "shot.t4": "S7 / ADS 桥接",
      "demo.zoom": "点击放大",
      "code.copy": "复制代码",
      "code.copied": "已复制",
      "code.note": "新机型仅需复制 CSV 字典 + 业务适配类，无需改动底层协议栈",

      "cmp.kicker": "TECHNICAL SELECTION MATRIX",
      "cmp.title": "给技术负责人的选型对照：一次通过厂内 FAT 验收",
      "cmp.sub": "对比海外高价商业 SDK、低价残缺/破解源码与 SecsGemKit 2.0，在成本可控、供应链安全与交付确定性之间取得最佳平衡。",
      "cmp.hDim": "对比维度",
      "cmp.hForeign": "海外商业 SDK（闭源）",
      "cmp.hCheap": "低价残缺 / 破解源码",
      "cmp.hOurs": "SecsGemKit 2.0（自研全源码）",
      "cmp.r1d": "采购成本与授权风险",
      "cmp.r1a": "数千至数万美元起，常按机台收 Runtime License，存在出口管制与续费涨价风险",
      "cmp.r1b": "看似便宜，但来源不明存在版权与合规隐患，无法签正规授权或报销",
      "cmp.r1c": "¥599–¥1,499 一次性源码买断，无单机台抽成，支持闲鱼担保、自然人代开电子普票与正式中英文授权协议",
      "cmp.r2d": ".NET 4.8 老工控机兼容",
      "cmp.r2a": "部分依赖旧版 COM / C++ 桥接或加密狗驱动，跨 .NET 8/10 迁移成本高",
      "cmp.r2b": "大多直接套壳 Secs4Net，不支持 .NET Framework 4.8，老机台被迫升级系统",
      "cmp.r2c": "一套源码同时输出 net48 / netstandard2.0 / net8.0 / net10.0，老工控机免升级直嵌",
      "cmp.r3d": "代码审计与可控性",
      "cmp.r3a": "闭源黑盒 DLL，现场遇到晶圆厂 EAP 细节差异时只能等海外提单排期",
      "cmp.r3b": "代码耦合在 WinForms 按钮事件里，无注释无分层，改一个 S/F 牵一发动全身",
      "cmp.r3c": "Native 版 0 第三方 SECS DLL，100% 明文 C# 源码 + 全量中文 XML 注释，任意深度定制",
      "cmp.r4d": "状态机与 FAT 验收风险",
      "cmp.r4a": "协议成熟，但入门学习曲线陡峭，配套文档多为英文且集成周期长",
      "cmp.r4b": "无单测、无状态门控、断线丢事件、S9 错误响应缺失，到厂 FAT 频频被打回",
      "cmp.r4c": "三态独立回读 + E30 五态 + S9F1–F13 + Full GEM300 (E39/E87/E40/E94/E90)，附 20/28 步预检、真机安全只读与 8 表 Spec Excel 导出",
      "cmp.r5d": "实测证据与验证门槛",
      "cmp.r5a": "申请评估版需走销售审批周期，测试工具往往需另行付费购买",
      "cmp.r5b": "拍前不可测，零自动化测试与第三方主机互通证据，买完发现跑不通",
      "cmp.r5c": "公开免装 win-x64 免费 Trial 即下即跑；附 207 项双运行时单测、双向 Python secsgem 互通与 SoakRunner",

      "scope.kicker": "TRANSPARENT DELIVERY BOUNDARY",
      "scope.title": "把交付边界写在前面，拒绝夸大宣传",
      "scope.sub": "所有已实现能力均对应源码模块与自动化单测；明确列出不包含项，帮助工程团队在立项前精准评估工作量。",
      "scope.inPill": "INCLUDED",
      "scope.inTitle": "完整包含项",
      "scope.in1": "<strong>HSMS-SS 全状态传输层：</strong>主动/被动模式、Select/Deselect/Separate、单会话保护、LinkTest 心跳与 T3/T5/T6/T7/T8 超时。",
      "scope.in2": "<strong>全系 GEM + E41 + GEM300 报文：</strong>S1/S2/S3/S5（含完整 E41 异常恢复）/S6（含内存+落盘 FileSpoolStore）/S7（含 ZIP 与 S7F27）/S9（F1–F13 全系）/S10/S14/S16。",
      "scope.in3": "<strong>全量 GEM300 表驱动状态机：</strong>E39 对象服务（S14F1–F27）、E87（Carrier / SlotMap / LoadPort）、E40 Process Job（含 S16F21 队列余量）、E94 Control Job 与 E90 基板追踪（含 S14F1 实时查询）。",
      "scope.in4": "<strong>5 大核心库全源码与中文 XML 注释：</strong>统一覆盖 net48 / netstandard2.0 / net8.0 / net10.0（按所选版本物理隔离打包），附 Generic Host DI 扩展。",
      "scope.in5": "<strong>联调与验收全家桶：</strong>双端 WinForms + CLI (--headless-fat) 预检套件（20/28 步全量预检、真机安全只读、厂方 Spec 清单比对与 8 表 Excel .xlsx / HTML 导出）、Net48QuickStart、S7/ADS 桥接、207 项单测、双向 secsgem 互通与 SoakRunner。",
      "scope.in6": "<strong>完备工程文档：</strong>开发手册（含 E30 状态图与 8.17 PLC 对接专章）、演示与验收手册、GEM 能力声明表、SF 覆盖矩阵与中英文商业授权协议。",
      "scope.outPill": "OUT OF SCOPE",
      "scope.outTitle": "明确不包含项",
      "scope.out1": "<strong>SECS-I 串口与 HSMS-GS 多会话：</strong>仅实现工业主流 TCP/IP HSMS-SS 单会话协议，串口 T1/T2/T4 超时不适用。",
      "scope.out2": "<strong>C/C++、LabVIEW 原生封装：</strong>纯 C# / .NET 方案，已原生覆盖 .NET Framework 4.8 至 .NET 10，不含非托管 C++ / LabVIEW 封装层。",
      "scope.out3": "<strong>SEMI E84 光电 PIO 硬线 / E116 / E157：</strong>E84 属天车 8 针并行物理 IO，E116 (EPT) 与 E157 腔室过程追踪需结合具体产线工艺按需扩展。",
      "scope.out4": "<strong>特定晶圆厂私有 EAP 方言：</strong>不含某一家 Fab 专属私有 CEID/VID 字典或专有二进制 Recipe 格式解析（可通过 CSV 与 IRecipeStore 自行扩展）。",
      "scope.out5": "<strong>真机 PLC / 运动轴现场调试：</strong>PlcBridge 附标准 S7 / ADS 代码模板与内存模拟内核，不含真机硬件联锁与电气调试。",
      "scope.out6": "<strong>SEMI 官方认证背书与驻场开发：</strong>所有互通与测试结果均为工程实测数据；如需远程 FAT 陪跑或整机定制接入，请参阅下方企业增值服务。",

      "price.kicker": "EDITIONS & COMMERCIAL LICENSING",
      "price.title": "按目标运行时物理隔离分版，先测后买零踩坑",
      "price.sub": "所有源码版均按单生成含专属 LicenseId 与 SHA-256 校验的商业发行包，支持自有设备多机型复用，后续可随时补差价跨版升级。",
      "p0.name": "Trial 免费评估版",
      "p0.fit": "选型验证、免装演示与本机/第三方 20/28 步协议预检",
      "p0.note": "免费下载",
      "p0.f1": "提供 win-x64 免装自包含版（95.8MB）+ 轻量版（4.2MB）",
      "p0.f2": "单次运行 30 分钟有序断链（重启可无限次复测）",
      "p0.f3": "20/28 步全量预检 + 真机安全只读 + 8 表 Spec Excel 导出",
      "p0.f4": "附 Net48QuickStart 与双向 Python secsgem 互通脚本",
      "p0.f5": "不含完整 C# 源码与商业生产授权",
      "p0.cta": "下载免费评估版",
      "p0.mBaidu": "百度网盘(drxc)",

      "p1.name": "标准源码版 · Secs4Net",
      "p1.fit": "适合新建 .NET 8 / .NET 10 现代上位机项目",
      "p1.note": "试水价",
      "p1.f1": "基于开源 Secs4Net 3.1.0 传输层（MIT）",
      "p1.f2": "全套自研 GEM (E30/E41) + GEM300 源码",
      "p1.f3": "含西门子 S7 / 倍福 ADS 桥接与落盘 Spool",
      "p1.f4": "含双端 Demo、单测、手册与 7 天启动答疑",
      "p1.f5": "不含 .NET 4.8 目标与自研 Secs.Hsms 底层",
      "p1.cta": "咨询 / 购买标准版",

      "p2.badge": "RECOMMENDED · 主推",
      "p2.name": "专业源码版 · Native 纯自研",
      "p2.fit": "老产线 .NET 4.8 工控机 & 零第三方依赖首选",
      "p2.note": "早鸟价",
      "p2.f1": "100% 自研 Secs.Hsms，0 个第三方 SECS DLL",
      "p2.f2": "四目标原生支持 .NET 4.8 ~ .NET 10 LTS",
      "p2.f3": "附 Net48QuickStart + 全套 GEM300 / PLC 桥接",
      "p2.f4": "207/207 双运行时单测 + SoakRunner 压测",
      "p2.f5": "2.0.x 缺陷修复永久免费 + 6 个月功能更新",
      "p2.cta": "立即采购专业版",

      "p3.name": "双引擎旗舰源码版 · Dual",
      "p3.fit": "多产线团队与需要双引擎对照验证的研发部门",
      "p3.note": "全功能旗舰",
      "p3.f1": "Native + Secs4Net 双引擎同包运行期一键切换",
      "p3.f2": "完整覆盖 .NET 4.8 / netstandard2.0 / 8 / 10",
      "p3.f3": "含 Native ↔ Secs4Net 跨引擎互操作单测集",
      "p3.f4": "全套 PLC 桥接、互通脚本、压测与中英文档",
      "p3.f5": "支持企业多机型复用与 7 天架构级启动答疑",
      "p3.cta": "采购双引擎旗舰版",
      "pc.credit": "升级任意商业版全额抵扣 ¥249",
      "pc.name": "个人工程师入门档 · 核心协议栈源码精讲版（.NET 4.8 ~ .NET 10）",
      "pc.desc": "面向个人学习研究与架构参考：完整交付零依赖 Secs.Hsms + 核心 Secs.Gem（E30/E41/动态事件/文件 Spool）+ Secs.Equipment 纯 C# 明文源码（不含 GEM300、HostSimulator 28 步预检、PLC 桥接与商业出货授权）。",
      "pc.f1": "156/156 双运行时核心单测（net48 + net10）零改动全绿",
      "pc.f2": "附《核心源码精讲导读手册》+ Net48/Net10 快速示例",
      "pc.f3": "含 1 次 30 分钟 1v1 源码架构答疑",
      "pc.note": "个人学习版",
      "pc.cta": "咨询 / 拍下 ¥249 源码精讲版",
      "price.policy": "升级政策：2.0.x 协议缺陷修复永久免费 · 2.x 功能更新 6 个月内免费 · 个人源码精讲版 / 标准版后续均支持按差价平滑升级商业全量版",

      "svc.title": "单点排障、远程 FAT 陪跑与交钥匙服务",
      "svc.sub": "除了标准化源码授权，无论你是现场卡在某条 S/F 报文急需救火，还是面临紧迫的晶圆厂进厂验收窗口，均可按需选择独立技术服务。",
      "svc.s0t": "单点远程联调排错（按次救火）",
      "svc.s0p": "¥99 / 次",
      "svc.s0d": "单次 ≤ 30 分钟远程或 SML 抓包排查：快速定位 1 个明确卡点（如 T3 超时、S9F1/F7、S2F33/35 拒码、控制态异常或 .NET 4.8 引用报错）并给出可落地修复方案。",
      "svc.cta0Buy": "闲鱼直拍 ¥99",
      "svc.cta0": "咨询排错",
      "svc.s1t": "远程 FAT 验收陪跑 / Spec 评审",
      "svc.s1p": "¥1,500 起",
      "svc.s1d": "针对已采购源码或现有 C# 机台（限 15 小时 / 5 工作日）：逐项评审晶圆厂 Spec 差异、梳理 VID/CEID/ALID 字典、解析现场 SML 抓包并远程配合厂方 EAP 完成协议层 FAT 签核。",
      "svc.cta": "预约技术评估",
      "svc.s2t": "单机型交钥匙 SECS/GEM 定制接入",
      "svc.s2p": "¥5,000 起",
      "svc.s2d": "含专业源码版 + 厂方 CSV 字典定制 + PLC 桥接适配（S7 / ADS / Modbus）+ 本机 20/28 步达标 + 远程跟进至协议层 FAT 通过。支持 30% / 40% / 30% 里程碑分期付款。",
      "svc.cta2": "沟通机型需求",
      "trust.t1": "支持先下 Trial 实测验证",
      "trust.t2": "支持自然人税务代开电子普票",
      "trust.t3": "签规范中英文商业授权协议",
      "trust.t4": "闲鱼担保 · 交钥匙 3-4-3 分期",

      "ful.kicker": "PAYMENT & FULFILLMENT",
      "ful.title": "透明结算方式、标准发货流程与交付物清单",
      "ful.sub": "拒绝模糊口头承诺——把支付通道、开票口径、发货时效与解压后能收到的每一份源码文件提前写明，先验货再确认收货。",
      "pay.c1Tag": "ESCROW · 平台担保",
      "pay.c1Title": "闲鱼担保交易（首选）",
      "pay.c1Desc": "个人工程师与研发团队最省心的方式。商业源码全量版（¥599/¥999/¥1,499）与 ¥99 单点排错均支持闲鱼平台拍单，资金由平台托管；收到专属压缩包、本机解压跑通单测无误后再确认收货。",
      "pay.c1Btn1": "商业源码闲鱼直达",
      "pay.c1Btn2": "¥99 排错直达",
      "pay.c2Tag": "DIRECT · 确认抬头直付",
      "pay.c2Title": "微信 / 支付宝直付",
      "pay.c2Desc": "适合 ¥249 个人核心源码精讲版、老客户补差价跨版升级或加急当日拿包。添加微信 ouoKami_Sama 或发送邮件核对版本与授权抬头后获取收款码，到账后立即按单构建专属发行包。",
      "pay.c2Btn": "复制下单模板 / 加微信",
      "pay.c3Tag": "INVOICE & 3-4-3",
      "pay.c3Title": "企业报销开票 & 定制分期",
      "pay.c3Desc": "务实合规：支持配合研发报销提供税务局自然人代开增值税电子普通发票（及报销凭据）+ 正式中英文授权协议；大额定制可协商对公。交钥匙项目按 30% 启动 / 40% 本机 28 步达标 / 30% 过厂尾款分期。",
      "pay.m1": "30% 冻结 Spec",
      "pay.m2": "40% 28 步达标",
      "pay.m3": "30% 过厂尾款",

      "flow.s1t": "免费 Trial 先测后买",
      "flow.s1d": "解压免装 win-x64 评估包，15 秒验证本机 20/28 步预检或连机安全只读体检，确认框架匹配。",
      "flow.s2t": "发抬头确认规格",
      "flow.s2d": "微信或邮件发送「版本 + 授权抬头（个人/公司）+ 收货邮箱 + 是否开票」，1 分钟确认口径。",
      "flow.s3t": "付款按单实时打包",
      "flow.s3d": "付款后运行构建脚本写入专属 LicenseId 与中英文授权协议，同步生成不可篡改 SHA-256 校验摘要。",
      "flow.s4t": "双通道送达与验包",
      "flow.s4d": "发至收货邮箱并微信同步限时网盘；您本地核验 SHA-256 与单测全绿后确认收货，开启 7 天答疑。",
      "sla.time": "<strong>发货时效：</strong>确认抬头并付款后 <strong>2 小时内发货</strong>（工作日白天最晚当晚 <strong>22:00 前</strong>，24h 内必达）",
      "sla.channel": "<strong>交付通道：</strong><strong>收货邮箱附件 / 直链 + 微信同步限时网盘</strong>（双保险防企业邮箱拦截，永久留存校验摘要）",

      "pkg.tComm": "商业源码全量包（Native / Dual / Secs4Net）",
      "pkg.tCore": "¥249 核心源码精讲包（CoreSource）",
      "pkg.footNote": "每单物理隔离构建，无任何加密狗、联网激活或代码混淆",
      "ver.pill": "ACCEPTANCE CHECKLIST",
      "ver.title": "收货 3 步验包清单与售后保障",
      "ver.v1t": "核验 SHA-256 防篡改摘要",
      "ver.v1d": "使用 PowerShell 执行 <code>Get-FileHash *.zip -Algorithm SHA256</code>，与随附 <code>.sha256</code> 文件完全一致。",
      "ver.v2t": "核对专属授权抬头与编号",
      "ver.v2d": "打开根目录 <code>LICENSE.zh-CN.txt</code> 与 <code>LICENSE.txt</code>，核对被授权方（Licensee）与专属 <code>LicenseId</code>。",
      "ver.v3t": "一键编译跑通全量测试与演示",
      "ver.v3d": "执行 <code>dotnet test -c Release</code>（商业版 207/207 · 核心版 156/156 全绿）并运行演示程序确认无误后在闲鱼确认收货。",
      "ver.w1": "<strong>售后与更新：</strong>发货后 7 天内文字启动答疑（跑通 Demo + 三层架构接入）；<code>2.0.x</code> 协议缺陷永久免费修复；<code>2.x</code> 功能更新 6 个月免费；核心版 / 标准版均支持补差价升级。",
      "ver.w2": "<strong>数字商品提示：</strong>全明文 C# 源码属可复制虚拟商品，一经发出不支持无理由退换；请务必先跑通免费 Trial 评估包并确认框架需求。",
      "ver.ctaContact": "查看联系方式 / 复制下单模板",
      "ver.ctaTrial": "先下免费 Trial 验货",

      "faq.kicker": "FREQUENTLY ASKED QUESTIONS",
      "faq.title": "工程选型与企业采购常见问题",
      "faq.sub": "整理了设备研发团队、自动化主管与采购在正式下单前最关心的 6 个核心问题。",
      "faq.q1": "老产线工控机只有 Windows 7 / 10 自带的 .NET Framework 4.8，能直接用吗？",
      "faq.a1": "完全可以。专业版（Native）与旗舰版（Dual）内置 100% 自研零第三方 SECS 依赖的 Secs.Hsms 引擎，5 大核心库原生编译输出 net48 与 netstandard2.0 目标，并在真实 .NET Framework 4.8 环境跑通 96/96 项全量单测（双运行时合计 207/207）及 Net48QuickStart 示例，老 WinForms/WPF 工控机无需安装 .NET 8/10 运行时即可直接嵌入。",
      "faq.q2": "SecsGemKit 2.0 和开源 Secs4Net 有什么区别？该如何选版本？",
      "faq.a2": "开源 Secs4Net 仅提供底层 HSMS 传输与编解码（且不支持 .NET 4.8），不包含 E30/E41 状态机、远程命令门控、CSV 字典、断线 Spool、Recipe 与 GEM300 协议逻辑。SecsGemKit 2.0 完整封装了上述业务协议层，并在 Native 版中以自研零依赖引擎彻底替代 Secs4Net：仅用 .NET 8/10 试水可选标准版；需支持 .NET 4.8 或追求 0 第三方 SECS DLL 选专业版（Native）；希望双引擎对照切换选旗舰版（Dual）。",
      "faq.q3": "是否支持对接西门子 S7、倍福 TwinCAT ADS 等常见产线 PLC？",
      "faq.a3": "支持。源码包自带独立类库 samples/PlcBridge，提供西门子 S7（DB100/101 大端字节序与 S7 STRING 清洗）与倍福 TwinCAT 3 ADS（Pack=1 结构体）三通道解耦桥接模板，涵盖慢主机防阻塞、四步批次握手防漏脉冲、32 路报警边沿触发与 PLC 断线自动切 Offline 恢复机制；换三菱 MC / 欧姆龙 FINS 只需替换 IPlcClient 接口。",
      "faq.q4": "授权范围是什么？买一次可以复用在公司的多个设备机型上吗？",
      "faq.a4": "可以。商业源码集成授权允许被授权主体（个人开发者或企业主体）阅读、修改并将 SecsGemKit 集成到自有设备软件及旗下多个不同机型中随设备出货，无任何单机台 Runtime 抽成；仅禁止将 SecsGemKit 作为独立 SECS/GEM SDK 或源码包进行二次转售、分发或公开开源。",
      "faq.q5": "公司走研发报销或对公流程，可以开票并签正规授权协议吗？",
      "faq.a5": "支持。每份商业发行包均按买家主体生成专属 LicenseId、SHA-256 校验文件及规范的中英文《商业源码集成授权协议》，并支持配合企业研发报销提供税务局自然人代开增值税电子普通发票与报销凭据（大额交钥匙定制可协商对公渠道）。建议先下载免费 Trial 评估版在团队本机跑通验收闭环，再提交内部采购审批。",
      "faq.q6": "购买后怎么发货？包含哪些售后服务与版本更新权益？",
      "faq.a6": "确认版本与授权抬头并付款后 2 小时内按单打包发货（工作日白天最晚当晚 22:00 前，24 小时内必达），经「收货邮箱 + 微信同步限时网盘」双通道交付专属校验压缩包（含全量源码、Demo、207 项测试、双向互通与压测工具、中英文授权协议与 SHA-256 校验值）。售后包含发货后 7 天内文字答疑及固定范围内可复现协议缺陷修复；2.0.x 缺陷修复永久免费，2.x 功能增强 6 个月内免费获取。",

      "cta.title": "15 秒跑通 20/28 步全量预检，用 HTML + 8 表 Spec Excel 说话",
      "cta.sub": "无需注册、免装 .NET 10——立即通过夸克/百度/GitHub 下载免费评估版实测，或直接联系作者确认机台框架与 Spec 细节。",
      "cta.btn1": "下载免费 Trial 评估版",
      "cta.btn2": "联系购买 / 咨询联调",
      "foot.oa": "公众号：半导体自动化笔记",
      "foot.fulfillment": "支付与发货",
      "foot.home": "作者主页与简历",
      "foot.repo": "GitHub 仓库",
      "foot.contact": "商务与技术联系",

      "lb.prev": "上一张",
      "lb.next": "下一张",
      "cm.title": "获取 SecsGemKit 2.0 / 预约技术咨询",
      "cm.sub": "支持先下载 Trial 实机验证；复制下方下单模板发给作者，1 分钟确认抬头与支付方式。",
      "cm.tplLbl": "ORDER TEMPLATE · 标准咨询 / 下单信息模板",
      "cm.copyTpl": "一键复制模板",
      "cm.wechatLbl": "WECHAT · 微信直连（首选）",
      "cm.emailLbl": "EMAIL · 收货邮箱 / 开票 / Spec 发送",
      "cm.emailHintZh": "海外联络备用邮箱：lixuanye777@gmail.com（支持发送厂方 Spec 与采购咨询）",
      "cm.emailHintEn": "China / Backup email: 1224846840@qq.com",
      "cm.xianyuLbl": "XIANYU · 闲鱼平台担保交易",
      "cm.oaLbl": "WECHAT OFFICIAL ACCOUNT · 微信公众号",
      "cm.oaHint": "微信搜索关注，回复 FAT 领免装 28 步预检工具 / 查看排障实战更新",
      "cm.copy": "一键复制",
      "cm.xianyuBtn": "闲鱼担保拍单",
      "cm.xianyuBtnSvc0": "闲鱼直拍 ¥99",
      "cm.ghHint": "免装 win-x64 评估包（夸克免码 / 百度 drxc / GitHub），或提交协议技术问题",
      "cm.trialBtn": "夸克直下",
      "cm.baiduBtn": "百度(drxc)",
      "cm.note": "发货与合规声明：确认授权抬头并付款后 2 小时内发货（工作日白天最晚当晚 22:00 前 / 24h 内必达），通过收货邮箱 + 微信同步限时网盘双通道交付专属 ZIP、SHA-256 摘要与中英文授权协议；支持自然人税务代开电子普票。明文源码属可复制虚拟商品，请务必先跑通免费 Trial 评估版并确认需求。",
      "cm.wechatEmptyVal": "暂请优先通过下方邮箱联系",
      "cm.wechatEmptyHint": "也可在邮件中留下微信号，作者将在工作日内主动添加对接",
      "cm.xianyuReady": "支持闲鱼平台拍下对应商业源码规格（平台担保托管，验包跑通单测再确认收货）",
      "cm.xianyuSvc0Ready": "单次 ≤ 30 分钟 SML/日志远程排障支持闲鱼直拍 ¥99（原价 ¥199），拍后约时间排查",
      "cm.xianyuCoreWait": "¥249 个人核心源码精讲版请先加微信 ouoKami_Sama 或发邮件确认学习许可后直付/获取专属拍单链接",
      "cm.xianyuSvcWait": "定制与陪跑项目请先通过微信或邮件发送厂方 Spec 评估工时与报价，支持分期里程碑结算",
      "cm.xianyuEmpty": "暂未配置直链，微信或邮件联系即可获取最新闲鱼拍单口令",
      "toast.copied": "已复制到剪贴板",
      "toast.copyFail": "复制失败，请手动选中复制",
      "ctx.prefix": "当前咨询：",
      "ctx.pcore": "个人核心源码精讲版 · CoreSource（¥249 早鸟价 / 可全额抵扣升商业版）",
      "ctx.p1": "标准源码版 · Secs4Net（¥599 试水价 / .NET 8~10）",
      "ctx.p2": "专业源码版 · Native 纯自研（¥999 早鸟价 / .NET 4.8~10）",
      "ctx.p3": "双引擎旗舰源码版 · Dual（¥1,499 / Native + Secs4Net）",
      "ctx.svc0": "单点远程联调排错（¥99 / 次 · ≤30 分钟 · 闲鱼直拍）",
      "ctx.svc1": "远程 FAT 验收陪跑 / Spec 评审 / 联调排障（¥1,500 起）",
      "ctx.svc2": "单机型交钥匙 SECS/GEM 定制接入（¥5,000 起 · 3-4-3 里程碑分期）",
    },

    en: {
      metaTitle: "SecsGemKit 2.0 · Zero-Dependency C# SECS/GEM & GEM300 Equipment Protocol Stack (.NET 4.8 – .NET 10)",
      "nav.home": "Author Profile",
      "nav.cap": "Capabilities",
      "nav.demo": "Live Proof",
      "nav.pricing": "Pricing",
      "nav.services": "Engineering",
      "nav.fulfillment": "Delivery",
      "nav.faq": "FAQ",
      "nav.cta": "Free Trial",

      "hero.title": "Zero-Dependency C# Equipment <span class=\"hl\">SECS/GEM</span> Stack,<br>One Source Codebase from .NET&nbsp;Framework&nbsp;4.8 to .NET&nbsp;10",
      "hero.sub": "Built for semiconductor, PV, FPD, and factory automation equipment controllers. Embed directly into legacy WinForms/WPF IPCs without runtime upgrades; run the zero-install win-x64 Trial to auto-adapt to any 3rd-party tool, run 20/28-step Full GEM+GEM300 Pre-FAT with Real-Tool Safe Read-Only guard & strict PASS/FAIL/N/A, and export HTML + 8-sheet Spec Gap Excel (.xlsx).",
      "hero.ctaPrimary": "Download Self-Contained Trial",
      "hero.ctaSecondary": "View Editions & Licensing",
      "hero.mirrorLbl": "Packages (win-x64 self-contained 95MB / light 4MB):",
      "hero.mQuark": "Quark Drive (CN)",
      "hero.mBaidu": "Baidu Pan (CN)",
      "hero.mBaiduCode": "code: drxc",
      "hero.trust1": "Full Readable C# Source · Zero Obfuscation or Dongles",
      "hero.trust2": "Zero Per-Tool Runtime Royalties · Multi-Model Reuse",
      "hero.trust3": "Xianyu Escrow / Tax Invoice Support · 2h Same-Day Delivery",

      "m.m1": "Third-Party SECS DLLs (Pure Native, Zero Reflection)",
      "m.m2": "net48 · netstandard2.0 · net8.0 · net10.0 Targets",
      "m.m3": "Dual-Runtime Unit Tests Passing (net48 96 + net10 111)",
      "m.m4Val": "15/15 + Rev",
      "m.m4": "Bidirectional Python secsgem v0.3.0 Interop Verified",
      "m.m5": "P50 Loopback Latency · 100% Spool Recovery",

      "cap.kicker": "ARCHITECTURE & CAPABILITIES",
      "cap.title": "3-Layer Equipment Architecture Engineered to Pass Fab FAT",
      "cap.sub": "Not a thin open-source wrapper—every layer from byte-level SECS-II codec to table-driven E30/E41/GEM300 state machines and PLC bridging is cleanly isolated, unit-tested, and ready for direct extension.",
      "cap.c1t": "Pure Self-Developed Secs.Hsms Engine",
      "cap.c1d": "Full 15-format SECS-II codec (1/2/3-byte length headers, big-endian, malformed-frame guard) and HSMS-SS Active/Passive state machine with native single-session SelectStatus=3 rejection, zero reflection, and configurable T3–T8/LinkTest.",
      "cap.c2t": "Independent 3-Layer State Readback & Command Gating",
      "cap.c2d": "Reads HSMS Connection, GEM Comm SubState (WaitCra / WaitDelay), and SEMI E30 5-State Control (including AttemptOnline / HostOffline) independently; auto-rejects remote commands in Offline/Local with HCACK=2 and reason codes.",
      "cap.c3t": "Complete GEM (E30/E41) & Full Table-Driven GEM300",
      "cap.c3d": "Covers S1/S2/S3/S5 (full E41 exception recovery)/S6/S7 (ZIP & S7F27)/S9 (F1–F13)/S10/S14/S16, plus full table-driven E39 Object Services, E87 Carrier/LoadPort, E40 Process Job (incl. PRGetSpace), E94 Control Job, and E90 Substrate Tracking.",
      "cap.c4t": "Memory + Disk FileSpoolStore & CSV Hot-Reload",
      "cap.c4d": "In-memory spool by default, or drop in FileSpoolStore (JSON Lines + fsync) for power-cycle resilience; hot-reloading CSV dictionaries preserves host-linked S2F33/S2F35 reports automatically.",
      "cap.c5t": "Siemens S7 & Beckhoff TwinCAT ADS Bridge",
      "cap.c5d": "Includes standalone samples/PlcBridge: Siemens S7 (DB100/101 big-endian & STRING sanitization) and TwinCAT 3 ADS (Pack=1 struct) with 3-channel isolation, 4-step batch handshake, 32-bit alarm edge detection, and auto-recovery.",
      "cap.c6t": "Cross-Stack Interop & 24h Soak Stress Tooling",
      "cap.c6d": "Includes Python secsgem v0.3.0 interop suite (15/15 PASS on both Native & Secs4Net) and SoakRunner stress harness (+1.31% working set over 5 min smoke, P50 0.31ms / P99 1.57ms, 3,158/3,158 events delivered).",

      "demo.kicker": "LIVE VERIFICATION & INTEGRATION",
      "demo.title": "Real Runtime Captures & 15-Line C# 3-Layer Integration",
      "demo.sub": "Double-click start-demo.bat in the self-contained win-x64 bundle to run 20/28-step Full GEM+GEM300 Pre-FAT against the built-in demo or any 3rd-party tool (auto-enables Safe Read-Only on non-loopback IPs), compare against Fab Spec CSV/JSON, and export HTML + native 8-sheet Spec Gap Excel (.xlsx).",
      "shot.t0": "Dual-App FAT",
      "shot.t1": "Host Auto-FAT",
      "shot.t2": "3-Layer Status",
      "shot.t3": "Command Gating",
      "shot.t4": "S7 / ADS Bridge",
      "demo.zoom": "Click to Zoom",
      "code.copy": "Copy Code",
      "code.copied": "Copied",
      "code.note": "Add new tool models by copying CSV tables + adapter class—never touch protocol code",

      "cmp.kicker": "TECHNICAL SELECTION MATRIX",
      "cmp.title": "Architecture Comparison: Pass Fab FAT on the First Attempt",
      "cmp.sub": "Compare high-cost closed commercial SDKs, fragile low-cost/cracked code, and SecsGemKit 2.0 across licensing risk, legacy IPC support, and auditability.",
      "cmp.hDim": "Criteria",
      "cmp.hForeign": "Overseas Closed SDKs",
      "cmp.hCheap": "Low-Cost / Cracked Snippets",
      "cmp.hOurs": "SecsGemKit 2.0 (Full Source)",
      "cmp.r1d": "Cost & Licensing Risk",
      "cmp.r1a": "Thousands to tens of thousands USD, per-tool runtime fees, export-control & renewal risk",
      "cmp.r1b": "Unclear provenance & IP liability; impossible to pass corporate legal audit or reimbursement",
      "cmp.r1c": "One-time source buyout (¥599–¥1,499), zero per-tool royalties, escrow/tax-invoice support & formal bilingual license",
      "cmp.r2d": ".NET 4.8 Legacy IPCs",
      "cmp.r2a": "Often tied to legacy COM/C++ bridges or hardware dongles; costly migration to .NET 8/10",
      "cmp.r2b": "Typically wraps Secs4Net only—no .NET Framework 4.8 support, forcing OS/runtime upgrades",
      "cmp.r2c": "Single codebase targets net48 / netstandard2.0 / net8.0 / net10.0 natively on existing IPCs",
      "cmp.r3d": "Auditability & Control",
      "cmp.r3a": "Closed black-box DLLs; stuck waiting on vendor tickets for Fab-specific EAP quirks",
      "cmp.r3b": "Spaghetti code coupled to WinForms button clicks; changing one S/F breaks existing behavior",
      "cmp.r3c": "Zero external SECS DLLs in Native edition; clean layered C# source with XML docs for full control",
      "cmp.r4d": "State Machine & FAT Risk",
      "cmp.r4a": "Mature protocol coverage, but steep learning curve and long integration lead times",
      "cmp.r4b": "No unit tests, missing Offline/Local gating, lost events on disconnect, frequent FAT rejection",
      "cmp.r4c": "3-layer state readback, E30 5-state, S9F1–F13, Full GEM300 (E39/E87/E40/E94/E90), 20/28-step Pre-FAT + Safe Read-Only & 8-sheet Spec Excel",
      "cmp.r5d": "Pre-Purchase Verification",
      "cmp.r5a": "Trial access gated by sales approvals; host simulators frequently sold separately",
      "cmp.r5b": "No pre-purchase test build, zero automated tests or independent host interop proof",
      "cmp.r5c": "Public self-contained win-x64 Trial ready to double-click; backed by 207 unit tests, bidirectional secsgem interop & SoakRunner",

      "scope.kicker": "TRANSPARENT DELIVERY BOUNDARY",
      "scope.title": "Clear Engineering Scope—Zero Overpromising",
      "scope.sub": "Every included feature maps directly to source modules and automated tests, while out-of-scope items are declared upfront for accurate project planning.",
      "scope.inPill": "INCLUDED",
      "scope.inTitle": "Included in Delivery",
      "scope.in1": "<strong>Complete HSMS-SS Transport:</strong> Active/Passive modes, Select/Deselect/Separate, single-session guard, LinkTest heartbeat, and T3/T5/T6/T7/T8 timers.",
      "scope.in2": "<strong>Full GEM + E41 + GEM300 Messages:</strong> S1/S2/S3/S5 (complete E41 exception recovery)/S6 (Memory + FileSpoolStore)/S7 (ZIP &amp; S7F27)/S9 (F1–F13)/S10/S14/S16.",
      "scope.in3": "<strong>Full Table-Driven GEM300 State Machines:</strong> E39 Object Services (S14F1–F27), E87 Carrier/LoadPort, E40 Process Job (incl. S16F21 PRGetSpace), E94 Control Job, and E90 Substrate Tracking (live S14F1).",
      "scope.in4": "<strong>5 Core C# Libraries + XML Docs:</strong> Multi-targeted for net48 / netstandard2.0 / net8.0 / net10.0 (physically isolated by edition) plus Generic Host DI extensions.",
      "scope.in5": "<strong>End-to-End Verification Suite:</strong> Dual WinForms + CLI (--headless-fat) 20/28-step Pre-FAT &amp; Spec Extractor (Safe Read-Only, Fab Spec Gap comparison, HTML + 8-sheet Excel .xlsx), Net48QuickStart, S7/ADS bridge, 207 unit tests, bidirectional secsgem interop &amp; SoakRunner.",
      "scope.in6": "<strong>Engineering Documentation:</strong> Integration &amp; acceptance manuals (with E30 diagrams &amp; PLC chapter), GEM compliance table, S/F matrix, and bilingual commercial license.",
      "scope.outPill": "OUT OF SCOPE",
      "scope.outTitle": "Explicitly Excluded",
      "scope.out1": "<strong>SECS-I Serial &amp; HSMS-GS Multi-Session:</strong> Covers industrial TCP/IP HSMS-SS single-session only; serial T1/T2/T4 timers do not apply.",
      "scope.out2": "<strong>Native C/C++ or LabVIEW Wrappers:</strong> Pure managed C# / .NET solution spanning .NET Framework 4.8 through .NET 10.",
      "scope.out3": "<strong>SEMI E84 Optical PIO Hardware / E116 / E157:</strong> E84 is physical 8-pin parallel OHT I/O; E116 (EPT) and E157 module tracking are extended per tool process.",
      "scope.out4": "<strong>Fab-Proprietary EAP Dialects:</strong> Excludes factory-specific private CEID/VID maps or proprietary binary recipe parsers (extendable via CSV &amp; IRecipeStore).",
      "scope.out5": "<strong>Live PLC / Motion Hardware Commissioning:</strong> PlcBridge provides production-grade S7/ADS templates and in-memory simulation, not physical electrical commissioning.",
      "scope.out6": "<strong>Formal SEMI Certification &amp; On-Site Engineering:</strong> Metrics reflect verified engineering tests; for remote FAT coaching or turnkey integration, see services below.",

      "price.kicker": "EDITIONS & COMMERCIAL LICENSING",
      "price.title": "Physically Isolated Editions—Test Locally Before Buying",
      "price.sub": "Every commercial order ships as a dedicated LicenseId package with SHA-256 checksum, multi-model reuse rights, and upgrade-by-difference flexibility.",
      "p0.name": "Trial Evaluation",
      "p0.fit": "Zero-install demos & local/3rd-party 20/28-step Pre-FAT",
      "p0.note": "Free Download",
      "p0.f1": "Self-contained win-x64 (95.8MB) + lightweight (4.2MB) builds",
      "p0.f2": "30-minute session limit (restartable unlimited times)",
      "p0.f3": "20/28-step Pre-FAT + Safe Read-Only + 8-sheet Spec Excel",
      "p0.f4": "Includes Net48QuickStart & bidirectional Python secsgem interop",
      "p0.f5": "Excludes full C# source & production license",
      "p0.cta": "Download Free Trial",
      "p0.mBaidu": "Baidu (drxc)",

      "p1.name": "Standard Source · Secs4Net",
      "p1.fit": "Modern greenfield .NET 8 / .NET 10 equipment apps",
      "p1.note": "Intro Price",
      "p1.f1": "Built on open-source Secs4Net 3.1.0 transport (MIT)",
      "p1.f2": "Full self-developed GEM (E30/E41) + GEM300 source",
      "p1.f3": "Includes Siemens S7 / Beckhoff ADS bridge & disk Spool",
      "p1.f4": "Includes dual demos, tests, manuals & 7-day onboarding Q&A",
      "p1.f5": "Excludes .NET 4.8 target & pure Native Secs.Hsms engine",
      "p1.cta": "Inquire / Buy Standard",

      "p2.badge": "RECOMMENDED",
      "p2.name": "Pro Source · Pure Native",
      "p2.fit": "Legacy .NET 4.8 IPCs & strict zero-dependency compliance",
      "p2.note": "Early Bird",
      "p2.f1": "100% self-developed Secs.Hsms—0 external SECS DLLs",
      "p2.f2": "Native 4-TFM support: .NET 4.8 through .NET 10 LTS",
      "p2.f3": "Includes Net48QuickStart + full GEM300 & PLC bridge",
      "p2.f4": "207/207 dual-runtime unit tests + SoakRunner harness",
      "p2.f5": "Lifetime 2.0.x bug fixes + 6-month 2.x feature updates",
      "p2.cta": "Acquire Pro Native",

      "p3.name": "Dual-Engine Flagship · Dual",
      "p3.fit": "Multi-line teams requiring live Native vs. Secs4Net switching",
      "p3.note": "Flagship",
      "p3.f1": "Native + Secs4Net engines in one package, runtime switchable",
      "p3.f2": "Full coverage across .NET 4.8 / netstandard2.0 / 8 / 10",
      "p3.f3": "Includes Native ↔ Secs4Net cross-engine interop test suite",
      "p3.f4": "Full PLC bridge, interop scripts, soak tool & bilingual docs",
      "p3.f5": "Multi-model corporate reuse & 7-day architecture onboarding",
      "p3.cta": "Acquire Dual Flagship",
      "pc.credit": "100% Credited Toward Commercial Upgrades",
      "pc.name": "Individual Engineer Tier · Core Protocol Source Study Edition (.NET 4.8 – .NET 10)",
      "pc.desc": "Built for personal study & architecture reference: ships pure zero-dependency Secs.Hsms + core Secs.Gem (E30/E41/Dynamic Events/File Spool) + Secs.Equipment C# source (excludes GEM300, 28-step HostSimulator, PLC bridge & commercial redistribution rights).",
      "pc.f1": "156/156 dual-runtime core unit tests passing (net48 + net10)",
      "pc.f2": "Includes Core Source Walkthrough Guide + Net48/Net10 samples",
      "pc.f3": "Includes one 30-min 1-on-1 architecture Q&A session",
      "pc.note": "Personal Study",
      "pc.cta": "Inquire / Buy ¥249 Core Study",
      "price.policy": "Update Policy: Lifetime free 2.0.x bug fixes · 6 months free 2.x updates · Core Study & Standard editions can upgrade to Pro/Dual anytime by paying the difference",

      "svc.title": "Focused Debug, Remote FAT Coaching & Turnkey Delivery",
      "svc.sub": "Need quick diagnosis on one stubborn S/F error or full hands-on delivery before a tight Fab FAT deadline? Choose the exact level of engineering support.",
      "svc.s0t": "Single-Issue Remote SML Troubleshooting",
      "svc.s0p": "¥99 / session",
      "svc.s0d": "Up to 30-min focused remote or SML log diagnosis for one concrete blocker (T3 timeout, S9F1/F7, S2F33/35 reject codes, control-state gating, or .NET 4.8 build issues) with actionable fixes.",
      "svc.cta0Buy": "Xianyu ¥99",
      "svc.cta0": "Book Debug",
      "svc.s1t": "Remote FAT Coaching & Spec Review",
      "svc.s1p": "From ¥1,500",
      "svc.s1d": "Up to 15 hours / 5 business days: line-by-line Fab SECS/GEM spec alignment, VID/CEID/ALID dictionary check, live SML packet diagnosis, and remote support through protocol FAT sign-off.",
      "svc.cta": "Book Technical Review",
      "svc.s2t": "Single-Model Turnkey SECS/GEM Integration",
      "svc.s2p": "From ¥5,000",
      "svc.s2d": "Includes Pro Native source + custom Fab CSV dictionary + PLC bridge wiring (S7 / ADS / Modbus) + 20/28-step Pre-FAT pass + remote support through Fab protocol FAT. 30/40/30 milestone billing.",
      "svc.cta2": "Discuss Tool Scope",
      "trust.t1": "Verify First with Free Trial",
      "trust.t2": "Electronic Tax Invoice & Reimbursement Ready",
      "trust.t3": "Formal Bilingual Commercial License",
      "trust.t4": "Escrow Checkout · 30/40/30 Turnkey Milestones",

      "ful.kicker": "PAYMENT & FULFILLMENT",
      "ful.title": "Transparent Payment, Standard Delivery Workflow & Archive Blueprint",
      "ful.sub": "No vague promises—payment channels, invoicing scope, delivery SLA, and the exact files inside your verified archive are spelled out upfront.",
      "pay.c1Tag": "ESCROW · PROTECTED",
      "pay.c1Title": "Xianyu Escrow Checkout (China)",
      "pay.c1Desc": "Preferred for China-based engineers and teams. Commercial source editions (¥599/¥999/¥1,499) and ¥99 remote debugging support escrow checkout—confirm receipt only after extracting and passing unit tests locally.",
      "pay.c1Btn1": "Commercial Editions",
      "pay.c1Btn2": "¥99 Debug",
      "pay.c2Tag": "DIRECT · FAST BUILD",
      "pay.c2Title": "WeChat / Alipay / Email Direct",
      "pay.c2Desc": "Ideal for the ¥249 Core Study edition, upgrade-by-difference orders, urgent same-day delivery, or international email orders (lixuanye777@gmail.com). Confirm edition & Licensee first; archive builds right after settlement.",
      "pay.c2Btn": "Copy Order Template / Contact",
      "pay.c3Tag": "INVOICE & 30/40/30",
      "pay.c3Title": "Tax Invoice & Turnkey Milestones",
      "pay.c3Desc": "Practical reimbursement support: China tax-bureau individual electronic general VAT invoice + formal bilingual Commercial License Agreement (corporate bank settlement negotiable for large turnkey scopes). Turnkey bills 30% / 40% / 30%.",
      "pay.m1": "30% Spec Freeze",
      "pay.m2": "40% 28-Step Pass",
      "pay.m3": "30% FAT Sign-Off",

      "flow.s1t": "Verify Locally with Trial",
      "flow.s1d": "Run the self-contained win-x64 Trial to verify 20/28-step Pre-FAT or Safe Read-Only inspection on your own machine.",
      "flow.s2t": "Confirm Edition & Licensee",
      "flow.s2d": "Send edition, Licensee name (individual/company), delivery email, and invoice needs via email or WeChat (1-click template).",
      "flow.s3t": "Per-Order Archive Build",
      "flow.s3d": "After payment, we run the release script to stamp your unique LicenseId, bilingual license files, and SHA-256 checksum.",
      "flow.s4t": "Dual-Channel Delivery & Test",
      "flow.s4d": "Sent via delivery email + private drive link; verify SHA-256 and dotnet test pass locally, then start 7-day onboarding Q&A.",
      "sla.time": "<strong>Delivery SLA:</strong> Built & delivered within <strong>2 hours</strong> after Licensee confirmation & payment (same-day by <strong>22:00 CST</strong> / within 24h guaranteed)",
      "sla.channel": "<strong>Delivery Channels:</strong> <strong>Email attachment/direct link + time-limited cloud link via WeChat</strong> (dual fallback against corporate mail filters)",

      "pkg.tComm": "Commercial Source Archive (Native / Dual / Secs4Net)",
      "pkg.tCore": "¥249 Core Study Archive (CoreSource)",
      "pkg.footNote": "Physically isolated per-order build—zero dongles, activation servers, or obfuscation",
      "ver.pill": "ACCEPTANCE CHECKLIST",
      "ver.title": "3-Step Package Verification & Support Scope",
      "ver.v1t": "Verify SHA-256 Integrity Digest",
      "ver.v1d": "Run <code>Get-FileHash *.zip -Algorithm SHA256</code> in PowerShell and confirm an exact match against the companion <code>.sha256</code> file.",
      "ver.v2t": "Check Licensee Name & LicenseId",
      "ver.v2d": "Inspect <code>LICENSE.txt</code> and <code>LICENSE.zh-CN.txt</code> at archive root to verify your licensed entity and unique <code>LicenseId</code>.",
      "ver.v3t": "Build & Run Full Automated Tests",
      "ver.v3d": "Run <code>dotnet test -c Release</code> (207/207 commercial · 156/156 core passing) and launch the demo suite before confirming receipt.",
      "ver.w1": "<strong>Support & Updates:</strong> 7-day written onboarding Q&A, lifetime free <code>2.0.x</code> protocol bug fixes, 6 months free <code>2.x</code> feature updates, and full-credit upgrade-by-difference.",
      "ver.w2": "<strong>Digital Goods Notice:</strong> Readable C# source archives are non-refundable once delivered; please validate your runtime with the free Trial before purchasing.",
      "ver.ctaContact": "Open Contact / Copy Order Template",
      "ver.ctaTrial": "Download Free Trial First",

      "faq.kicker": "FREQUENTLY ASKED QUESTIONS",
      "faq.title": "Engineering & Procurement FAQ",
      "faq.sub": "Straightforward answers to the 6 questions equipment engineers and procurement leads ask most before ordering.",
      "faq.q1": "Can legacy Windows 7 / 10 IPCs running only .NET Framework 4.8 use SecsGemKit 2.0 directly?",
      "faq.a1": "Yes. Both Pro (Native) and Flagship (Dual) ship with our pure C# Secs.Hsms engine with zero external SECS DLLs. All 5 core libraries compile natively to net48 and netstandard2.0 and pass 96/96 real .NET Framework 4.8 unit tests (207/207 dual-runtime total) plus Net48QuickStart—no .NET 8/10 runtime installation required on legacy IPCs.",
      "faq.q2": "How does SecsGemKit 2.0 differ from open-source Secs4Net, and which edition should we choose?",
      "faq.a2": "Secs4Net only handles low-level HSMS transport/encoding (and does not support .NET Framework 4.8). It lacks GEM E30/E41 state machines, command gating, CSV dictionaries, disk spooling, recipes, and GEM300 logic. SecsGemKit 2.0 delivers the full equipment protocol stack—choose Standard for modern .NET 8/10 pilots, Pro Native for .NET 4.8 & zero external SECS DLLs, or Dual to benchmark both engines side by side.",
      "faq.q3": "Does it support Siemens S7 and Beckhoff TwinCAT ADS PLC integration?",
      "faq.a3": "Yes. The standalone samples/PlcBridge library provides 3-channel decoupled templates for Siemens S7 (DB100/101 big-endian & S7 STRING cleanup) and Beckhoff TwinCAT 3 ADS (Pack=1 structs), including slow-host isolation, 4-step batch handshakes, 32-bit alarm edge detection, and automatic Offline failover on PLC disconnect. Swap IPlcClient for Mitsubishi MC or Omron FINS.",
      "faq.q4": "What does the commercial license cover? Can we reuse one license across multiple tool models?",
      "faq.a4": "Yes. One commercial source license permits the licensed entity to read, modify, and embed SecsGemKit into its own equipment software across multiple tool models shipped to end customers with zero per-tool runtime fees. Reselling, redistributing, or open-sourcing SecsGemKit as a standalone SDK/source package is prohibited.",
      "faq.q5": "Can you support corporate procurement, invoicing, and formal license agreements?",
      "faq.a5": "Yes. Each commercial package is generated with a unique LicenseId, SHA-256 checksum, and formal bilingual Commercial Source Integration License (LICENSE.txt / LICENSE.zh-CN.txt), with China tax-bureau individual electronic general VAT invoice & reimbursement receipt support (corporate settlement negotiable for large turnkey scopes). We encourage running the free Trial first.",
      "faq.q6": "How is the package delivered and what post-purchase support is included?",
      "faq.a6": "Built and delivered within 2 hours after Licensee confirmation & payment (same-day by 22:00 CST / within 24h guaranteed) via dual delivery (email + time-limited cloud link). Includes full source, dual demos, 207 unit tests, bidirectional secsgem interop & SoakRunner tools, bilingual license & SHA-256 digest, 7-day written onboarding Q&A, lifetime free 2.0.x bug fixes, and 6 months of free 2.x feature updates.",

      "cta.title": "Run 20/28-Step Full Pre-FAT Locally in 15 Seconds",
      "cta.sub": "Zero registration, zero .NET install needed—grab the self-contained win-x64 Trial now or contact the author to review your runtime & Fab spec.",
      "cta.btn1": "Download Free Trial",
      "cta.btn2": "Contact / Purchase",
      "foot.oa": "WeChat OA: 半导体自动化笔记",
      "foot.fulfillment": "Delivery & Payment",
      "foot.home": "Author Home & Resume",
      "foot.repo": "GitHub Repo",
      "foot.contact": "Sales & Technical Contact",

      "lb.prev": "Previous",
      "lb.next": "Next",
      "cm.title": "Acquire SecsGemKit 2.0 / Technical Consultation",
      "cm.sub": "Evaluate locally with the free Trial first, then copy the order template below to confirm Licensee, edition, and delivery email.",
      "cm.tplLbl": "ORDER TEMPLATE · STANDARD INQUIRY / LICENSE INFO",
      "cm.copyTpl": "Copy Template",
      "cm.wechatLbl": "WECHAT · DIRECT MESSAGE",
      "cm.emailLbl": "EMAIL · DELIVERY / INVOICE / SPEC REVIEW (PREFERRED EN)",
      "cm.emailHintZh": "海外联络备用邮箱：lixuanye777@gmail.com",
      "cm.emailHintEn": "China / Backup email: 1224846840@qq.com (reply within 2h / same day)",
      "cm.xianyuLbl": "XIANYU · ESCROW CHECKOUT (CN)",
      "cm.oaLbl": "WECHAT OFFICIAL ACCOUNT · TECHNICAL UPDATES",
      "cm.oaHint": "Search in WeChat & reply FAT for the self-contained 28-step Pre-FAT bundle and troubleshooting guides",
      "cm.copy": "Copy",
      "cm.xianyuBtn": "Open Xianyu Escrow",
      "cm.xianyuBtnSvc0": "Xianyu ¥99 Debug",
      "cm.ghHint": "Download the self-contained win-x64 Trial (GitHub / CN mirrors) or open technical protocol issues",
      "cm.trialBtn": "Get Trial",
      "cm.baiduBtn": "Baidu (drxc)",
      "cm.note": "Delivery & Compliance Notice: Per-order archives ship within 2 hours after Licensee confirmation & payment (same-day by 22:00 CST / within 24h guaranteed) via email + private cloud link, with signed bilingual License, unique LicenseId, and SHA-256 digest. Source archives are non-refundable once delivered—please validate with the free Trial first.",
      "cm.wechatEmptyVal": "Please reach out via Email below first",
      "cm.wechatEmptyHint": "Share your WeChat ID or tool requirements via email for fast direct follow-up",
      "cm.xianyuReady": "Self-service China escrow checkout for commercial source editions—confirm receipt after running tests locally",
      "cm.xianyuSvc0Ready": "Direct ¥99 Xianyu escrow checkout for one focused ≤30-min SML/HSMS troubleshooting session",
      "cm.xianyuCoreWait": "For the ¥249 Core Study edition, message WeChat ouoKami_Sama or email first to confirm personal study license & payment link",
      "cm.xianyuSvcWait": "Please share your Fab Spec or tool requirements via Email or WeChat first for scope, quote & 30/40/30 milestone plan",
      "cm.xianyuEmpty": "Direct listing link not configured yet—contact via WeChat or Email for checkout link",
      "toast.copied": "Copied to clipboard",
      "toast.copyFail": "Copy failed—please copy manually",
      "ctx.prefix": "Selected Inquiry: ",
      "ctx.pcore": "Core Source Study Edition (¥249 Early Bird / Personal Study · Full Credit on Upgrade)",
      "ctx.p1": "Standard Source · Secs4Net (¥599 Intro / .NET 8–10)",
      "ctx.p2": "Pro Source · Pure Native (¥999 Early Bird / .NET 4.8–10)",
      "ctx.p3": "Dual-Engine Flagship · Dual (¥1,499 / Native + Secs4Net)",
      "ctx.svc0": "Single-Issue Remote SML Troubleshooting (¥99 / session · ≤30 min)",
      "ctx.svc1": "Remote FAT Coaching / Spec Review / Troubleshooting (From ¥1,500)",
      "ctx.svc2": "Single-Model Turnkey SECS/GEM Integration (From ¥5,000 · 30/40/30 Milestones)",
    },
  };

  /* ==================== 5 Curated Verified Screenshots ==================== */
  var SHOTS = [
    {
      src: "assets/demo-fat28-spec.png",
      badge: "28-STEP · 8-SHEET",
      zhTitle: "双端实拍：28 步全量 GEM+GEM300 预检 + 真机安全只读 + 8 表 Spec Excel",
      zhDesc: "免装 win-x64 双击即跑，自动发现第三方机台字典，非本机 IP 自动启「真机安全只读」护栏，严格三态判定（PASS/FAIL/N/A 不虚报），一键导出 HTML 与 8 工作表 Excel (.xlsx 含厂方 Spec 比对缺口表)。",
      enTitle: "Side-by-Side Live Capture: 28-Step Full GEM+GEM300 Pre-FAT + Safe Read-Only + 8-Sheet Spec Excel",
      enDesc: "Double-click start-demo.bat to auto-discover any 3rd-party tool, auto-enable Safe Read-Only on remote IPs, report strict PASS/FAIL/N/A coverage, and export HTML + native 8-sheet Spec Gap Excel (.xlsx).",
    },
    {
      src: "assets/host-8step.png",
      badge: "S1–S16 · SML",
      zhTitle: "主机测试端（HostSimulator）自动验收与 SML 报文追踪",
      zhDesc: "顶部三态独立指示灯实时回读设备控制态（S1F3），最新版支持 GUI + CLI (--headless-fat) 20/28 步全量预检、真机安全只读护栏、厂方 Spec 清单比对与 HTML / 8 表 Excel (.xlsx) 双格式吐档。",
      enTitle: "HostSimulator — Auto-Adapting Pre-FAT & Spec Extractor",
      enDesc: "Independent 3-layer indicators read back control state via S1F3 while logging raw SML; latest build adds GUI + CLI (--headless-fat) 20/28-step Pre-FAT, Safe Read-Only guard, Fab Spec comparison, and HTML / 8-sheet Excel (.xlsx) export.",
    },
    {
      src: "assets/eqp-states.png",
      badge: "E30 5-STATE",
      zhTitle: "设备模拟端（EquipmentDemo）三态独立监控总览",
      zhDesc: "独立展示 HSMS 链路、GEM 通信（含 WaitCra / WaitDelay）与 E30 五态控制模型（含 HostOffline / AttemptOnline），支持收发统计与 CSV 字典热重载。",
      enTitle: "EquipmentDemo — Independent 3-Layer State & Telemetry Console",
      enDesc: "Displays HSMS Connection, GEM Comm SubState, and E30 5-State Control independently alongside message counters and live CSV hot-reload.",
    },
    {
      src: "assets/eqp-gating.png",
      badge: "HCACK=2 GATE",
      zhTitle: "状态门控实拍：Offline / Local 自动拒令与 Remote 放行",
      zhDesc: "设备处于 HostOffline 或 OnlineLocal 时，SDK 自动拦截 S2F41/S2F49/S2F21 业务远程命令返回 HCACK=2 并携带原因，切回 OnlineRemote 后立即放行。",
      enTitle: "State-Driven Command Gating — Offline/Local Rejection & Remote Accept",
      enDesc: "Automatically intercepts S2F41/S2F49/S2F21 commands with HCACK=2 while in HostOffline or OnlineLocal, resuming execution immediately in OnlineRemote.",
    },
    {
      src: "assets/plc-bridge.png",
      badge: "S7 · ADS",
      zhTitle: "产线 PLC 桥接实拍：西门子 S7（DB100/101）与倍福 TwinCAT ADS",
      zhDesc: "独立类库 samples/PlcBridge 实现采集/上报/写命令三线程解耦、四步握手防漏脉冲（CEID 11/12）与 32 路报警位图边沿检测，勾选模拟开关即可零硬件实测。",
      enTitle: "Production PLC Bridge — Siemens S7 (DB100/101) & Beckhoff TwinCAT ADS",
      enDesc: "Decoupled 3-channel polling/reporting/command pipeline with 4-step batch handshake (CEID 11/12), 32-bit alarm edge detection, and built-in simulator mode.",
    },
  ];

  /* ==================== 15-Line C# Code Samples ==================== */
  var CODE_SAMPLES = {
    net48: {
      tfm: "Target: net48 / netstandard2.0 (0 External SECS DLLs)",
      rawZh: [
        "// 15 行完成 .NET Framework 4.8 零第三方 SECS 依赖设备接入",
        "using Secs.Equipment;",
        "using Secs.Gem;",
        "",
        "await using var eqp = new SecsEquipment();",
        "eqp.Configure(new SecsGemOptions {",
        "    Transport = HsmsTransport.Native,  // 纯自研引擎，原生支持 net48~net10",
        "    IpAddress = \"0.0.0.0\", Port = 5000, IsActive = false, DeviceId = 0,",
        "    MdlN = \"ASHER_300\", SoftRev = \"2.0.0\", RejectRemoteCommandsInLocal = true",
        "});",
        "eqp.LoadCsv(Path.Combine(AppContext.BaseDirectory, \"config\", \"ModelA\"));",
        "eqp.ControlStateChanged   += (_, e) => eqp.VariableSet(103, e.Current.ToString());",
        "eqp.RemoteCommandRejected += (_, e) => Log($\"拒令 {e.CommandName}: {e.Reason}\");",
        "eqp.RemoteCommandReceived += (_, c) => c.Hcack = c.CommandName == \"START\" ? Hcack.Ok : Hcack.InvalidCommand;",
        "eqp.SetControlMode(ControlState.OnlineRemote); eqp.CommEnable();",
      ].join("\n"),
      rawEn: [
        "// 15-line .NET Framework 4.8 equipment setup (zero external SECS DLLs)",
        "using Secs.Equipment;",
        "using Secs.Gem;",
        "",
        "await using var eqp = new SecsEquipment();",
        "eqp.Configure(new SecsGemOptions {",
        "    Transport = HsmsTransport.Native,  // Pure native engine: net48 ~ net10",
        "    IpAddress = \"0.0.0.0\", Port = 5000, IsActive = false, DeviceId = 0,",
        "    MdlN = \"ASHER_300\", SoftRev = \"2.0.0\", RejectRemoteCommandsInLocal = true",
        "});",
        "eqp.LoadCsv(Path.Combine(AppContext.BaseDirectory, \"config\", \"ModelA\"));",
        "eqp.ControlStateChanged   += (_, e) => eqp.VariableSet(103, e.Current.ToString());",
        "eqp.RemoteCommandRejected += (_, e) => Log($\"Rejected {e.CommandName}: {e.Reason}\");",
        "eqp.RemoteCommandReceived += (_, c) => c.Hcack = c.CommandName == \"START\" ? Hcack.Ok : Hcack.InvalidCommand;",
        "eqp.SetControlMode(ControlState.OnlineRemote); eqp.CommEnable();",
      ].join("\n"),
    },
    net10: {
      tfm: "Target: net8.0 / net10.0 (Microsoft.Extensions.Hosting)",
      rawZh: [
        "// 15 行完成 .NET 10 Generic Host + DI + 落盘 Spool 托管接入",
        "using Microsoft.Extensions.Hosting;",
        "using Secs.Equipment; using Secs.Equipment.Hosting; using Secs.Gem;",
        "",
        "var builder = Host.CreateApplicationBuilder(args);",
        "builder.Services.AddSecsEquipment(opt => {",
        "    opt.Transport = HsmsTransport.Native; // Dual 版可切 HsmsTransport.Secs4Net",
        "    opt.IpAddress = \"0.0.0.0\"; opt.Port = 5000; opt.DeviceId = 0;",
        "    opt.SpoolStore = new FileSpoolStore(\"spool/events.jsonl\"); // 断电落盘不丢包",
        "}, csvDirectory: \"config/ModelA\", configureEquipment: eqp => {",
        "    eqp.SetRecipeDirectory(\"recipes\", extension: \".rcp\");",
        "    new SampleMachineAdapter(eqp).Attach(); // 业务层与协议握手完全解耦",
        "    eqp.SetControlMode(ControlState.OnlineRemote);",
        "});",
        "await builder.Build().RunAsync();",
      ].join("\n"),
      rawEn: [
        "// 15-line .NET 10 Generic Host + DI + persistent disk Spool setup",
        "using Microsoft.Extensions.Hosting;",
        "using Secs.Equipment; using Secs.Equipment.Hosting; using Secs.Gem;",
        "",
        "var builder = Host.CreateApplicationBuilder(args);",
        "builder.Services.AddSecsEquipment(opt => {",
        "    opt.Transport = HsmsTransport.Native; // Or HsmsTransport.Secs4Net in Dual",
        "    opt.IpAddress = \"0.0.0.0\"; opt.Port = 5000; opt.DeviceId = 0;",
        "    opt.SpoolStore = new FileSpoolStore(\"spool/events.jsonl\"); // fsync Spool",
        "}, csvDirectory: \"config/ModelA\", configureEquipment: eqp => {",
        "    eqp.SetRecipeDirectory(\"recipes\", extension: \".rcp\");",
        "    new SampleMachineAdapter(eqp).Attach(); // Clean 3-layer separation",
        "    eqp.SetControlMode(ControlState.OnlineRemote);",
        "});",
        "await builder.Build().RunAsync();",
      ].join("\n"),
    },
  };

  /* ==================== Delivered Archive Trees ==================== */
  var PKG_TREES = {
    commercial: {
      badge: "207 TESTS · FULL GEM300",
      cmd: "dotnet test -c Release",
      zh: [
        "SecsGemKit-Native-2.0.0-SGK-PRO-001.zip           # 按单实时构建商业源码发行包",
        "SecsGemKit-Native-2.0.0-SGK-PRO-001.zip.sha256    # 防篡改 SHA-256 校验摘要",
        "└── SecsGemKit-Native-2.0.0-SGK-PRO-001/",
        "    ├── LICENSE.zh-CN.txt · LICENSE.txt           # 含买家抬头 (Licensee) 与专属 LicenseId",
        "    ├── README.md · CHANGELOG.md · DEPENDENCIES.md",
        "    ├── SecsGem.sln · Directory.Build.props · start-demo.bat",
        "    ├── src/                                      # 5 大核心库全量明文 C# 源码 (net48~net10)",
        "    │   ├── Secs.Hsms/                            # 100% 自研零依赖 E5/E37 引擎",
        "    │   ├── Secs.Gem/                             # E30 五态 / E41 / 文件 Spool / Recipe",
        "    │   ├── Secs.Gem300/                          # 全量表驱动 E39 / E87 / E40 / E94 / E90",
        "    │   ├── Secs.Equipment/                       # 极简三层业务接入与 CSV 热重载",
        "    │   └── Secs.Equipment.Hosting/               # Generic Host DI 托管扩展",
        "    ├── samples/                                  # EquipmentDemo + HostSimulator(28步/8表Excel) + PlcBridge + Net48QuickStart",
        "    ├── tests/                                    # 207/207 双运行时单测 (net48 96 + net10 111)",
        "    ├── tools/                                    # Python secsgem 双向互通脚本 + SoakRunner 压测",
        "    ├── config/                                   # 通用 CSV 字典模板 (VID/CEID/ALID)",
        "    └── docs/                                     # 中文开发手册、验收手册、能力声明与 SF 矩阵",
      ].join("\n"),
      en: [
        "SecsGemKit-Native-2.0.0-SGK-PRO-001.zip           # Per-order commercial source archive",
        "SecsGemKit-Native-2.0.0-SGK-PRO-001.zip.sha256    # Tamper-evident SHA-256 digest",
        "└── SecsGemKit-Native-2.0.0-SGK-PRO-001/",
        "    ├── LICENSE.txt · LICENSE.zh-CN.txt           # Stamped with Licensee & unique LicenseId",
        "    ├── README.md · CHANGELOG.md · DEPENDENCIES.md",
        "    ├── SecsGem.sln · Directory.Build.props · start-demo.bat",
        "    ├── src/                                      # 5 core readable C# libraries (net48~net10)",
        "    │   ├── Secs.Hsms/                            # Pure zero-dependency E5/E37 engine",
        "    │   ├── Secs.Gem/                             # E30 5-state / E41 / FileSpool / Recipe",
        "    │   ├── Secs.Gem300/                          # Table-driven E39 / E87 / E40 / E94 / E90",
        "    │   ├── Secs.Equipment/                       # 3-layer adapter & CSV hot-reload",
        "    │   └── Secs.Equipment.Hosting/               # Generic Host DI extensions",
        "    ├── samples/                                  # EquipmentDemo + HostSimulator(28-step/8-sheet) + PlcBridge + Net48QuickStart",
        "    ├── tests/                                    # 207/207 dual-runtime unit tests (net48 96 + net10 111)",
        "    ├── tools/                                    # Bidirectional Python secsgem interop + SoakRunner",
        "    ├── config/                                   # Reusable CSV dictionary templates",
        "    └── docs/                                     # Integration/FAT manuals, GEM compliance & S/F matrix",
      ].join("\n"),
    },
    core: {
      badge: "156 TESTS · ¥249 STUDY",
      cmd: "dotnet test SecsGemKit.CoreEdition.sln -c Release",
      zh: [
        "SecsGemKit-CoreSource-2.0.0.zip                   # ¥249 个人核心协议栈源码精讲包 (183 KB)",
        "SecsGemKit-CoreSource-2.0.0.zip.sha256            # 防篡改 SHA-256 校验摘要",
        "└── SecsGemKit-CoreSource-2.0.0/",
        "    ├── LICENSE-PERSONAL-STUDY.zh-CN.txt          # 个人学习许可（升级商业版全额抵扣 ¥249）",
        "    ├── README.txt · Directory.Build.props · .editorconfig",
        "    ├── SecsGemKit.CoreEdition.sln                # 一键打开编译与全量测试解决方案",
        "    ├── src/                                      # 零第三方 SECS 依赖核心三层源码 (net48~net10)",
        "    │   ├── Secs.Hsms/                            # 完整 E5 15种格式编解码 + E37 状态机",
        "    │   ├── Secs.Gem/                             # E30 五态 / E41 / 动态事件 / 文件 Spool",
        "    │   └── Secs.Equipment/                       # 三层解耦接入层与事件/指令回调",
        "    ├── samples/                                  # CoreQuickStart + Net48QuickStart 示例",
        "    ├── templates/                                # 基础 CSV 字典配置模板",
        "    ├── tests/                                    # 156/156 双运行时核心单测 (net48 78 + net10 78)",
        "    └── docs/CORE_EDITION_GUIDE.md                # 《核心源码模块导读与架构拆解手册》",
      ].join("\n"),
      en: [
        "SecsGemKit-CoreSource-2.0.0.zip                   # ¥249 Personal Core Source Study Archive (183 KB)",
        "SecsGemKit-CoreSource-2.0.0.zip.sha256            # Tamper-evident SHA-256 digest",
        "└── SecsGemKit-CoreSource-2.0.0/",
        "    ├── LICENSE-PERSONAL-STUDY.zh-CN.txt          # Personal study license (¥249 credited on upgrade)",
        "    ├── README.txt · Directory.Build.props · .editorconfig",
        "    ├── SecsGemKit.CoreEdition.sln                # Clean solution for build & unit tests",
        "    ├── src/                                      # Zero-dependency 3-layer core source (net48~net10)",
        "    │   ├── Secs.Hsms/                            # Full E5 15-format codec + E37 state machine",
        "    │   ├── Secs.Gem/                             # E30 5-state / E41 / Dynamic Events / FileSpool",
        "    │   └── Secs.Equipment/                       # Clean 3-layer equipment adapter",
        "    ├── samples/                                  # CoreQuickStart + Net48QuickStart samples",
        "    ├── templates/                                # Starter CSV dictionary templates",
        "    ├── tests/                                    # 156/156 dual-runtime core tests (net48 78 + net10 78)",
        "    └── docs/CORE_EDITION_GUIDE.md                # Module Walkthrough & Architecture Guide",
      ].join("\n"),
    },
  };

  /* ==================== State & DOM Refs ==================== */
  var state = {
    lang: "zh",
    shotIdx: 0,
    codeTab: "net48",
    pkgTab: "commercial",
    contactContext: null,
  };

  var langBtn = document.getElementById("lang-btn");
  var demoImg = document.getElementById("demo-img");
  var demoStage = document.getElementById("demo-stage");
  var demoCapTitle = document.getElementById("demo-cap-title");
  var demoCapBadge = document.getElementById("demo-cap-badge");
  var demoCapDesc = document.getElementById("demo-cap-desc");
  var shotBtns = Array.from(document.querySelectorAll("[data-shot]"));

  var codeDisplay = document.getElementById("code-display");
  var codeTfm = document.getElementById("code-tfm");
  var codeBtns = Array.from(document.querySelectorAll("[data-code]"));
  var copyCodeBtn = document.getElementById("copy-code-btn");

  var pkgTree = document.getElementById("pkg-tree");
  var pkgBadge = document.getElementById("pkg-badge");
  var pkgVerifyCmd = document.getElementById("pkg-verify-cmd");
  var pkgBtns = Array.from(document.querySelectorAll("[data-pkg]"));

  var lightbox = document.getElementById("lightbox");
  var lbTitle = document.getElementById("lb-title");
  var lbImg = document.getElementById("lb-img");
  var lbDesc = document.getElementById("lb-desc");
  var lbClose = document.getElementById("lb-close");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");

  var contactModal = document.getElementById("contact-modal");
  var cmClose = document.getElementById("cm-close");
  var cmContext = document.getElementById("cm-context");
  var cmTplText = document.getElementById("cm-tpl-text");
  var cmCopyTpl = document.getElementById("cm-copy-tpl");
  var cmWechatVal = document.getElementById("cm-wechat-val");
  var cmWechatHint = document.getElementById("cm-wechat-hint");
  var cmCopyWechat = document.getElementById("cm-copy-wechat");
  var cmEmailVal = document.getElementById("cm-email-val");
  var cmEmailHint = document.getElementById("cm-email-hint");
  var cmCopyEmail = document.getElementById("cm-copy-email");
  var cmMailto = document.getElementById("cm-mailto");
  var cmXianyuHint = document.getElementById("cm-xianyu-hint");
  var cmXianyuLink = document.getElementById("cm-xianyu-link");
  var cmXianyuBtnTxt = document.getElementById("cm-xianyu-btn-txt");
  var cmOaRow = document.getElementById("cm-oa-row");
  var cmOaVal = document.getElementById("cm-oa-val");
  var cmCopyOa = document.getElementById("cm-copy-oa");

  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  /* ==================== Utilities ==================== */
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2000);
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(t("toast.copied"));
        if (onDone) onDone();
      }).catch(function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      var ok = document.execCommand("copy");
      showToast(ok ? t("toast.copied") : t("toast.copyFail"));
      if (ok && onDone) onDone();
    } catch (_) {
      showToast(t("toast.copyFail"));
    }
    document.body.removeChild(ta);
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlightCSharp(code) {
    return code.split("\n").map(function (line) {
      var trimmed = line.trim();
      if (trimmed.indexOf("//") === 0) {
        return '<span class="tok-c">' + escapeHtml(line) + "</span>";
      }
      var commentIdx = line.indexOf(" //");
      var mainPart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
      var commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

      var safe = escapeHtml(mainPart);
      // Strings first via placeholder tokens so keywords inside strings stay intact
      var strs = [];
      safe = safe.replace(/(\$?"[^"]*")/g, function (m) {
        strs.push('<span class="tok-s">' + m + "</span>");
        return "\u0000S" + (strs.length - 1) + "\u0000";
      });
      safe = safe.replace(/\b(using|await|var|new|false|true)\b/g, '<span class="tok-k">$1</span>');
      safe = safe.replace(/\b(SecsEquipment|SecsGemOptions|HsmsTransport|ControlState|Hcack|FileSpoolStore|Host|Path|AppContext|SampleMachineAdapter)\b/g, '<span class="tok-t">$1</span>');
      safe = safe.replace(/\b(\d+)\b/g, '<span class="tok-n">$1</span>');
      safe = safe.replace(/\u0000S(\d+)\u0000/g, function (_, i) {
        return strs[Number(i)];
      });

      if (commentPart) {
        safe += '<span class="tok-c">' + escapeHtml(commentPart) + "</span>";
      }
      return safe;
    }).join("\n");
  }

  function highlightTree(raw) {
    return raw.split("\n").map(function (line) {
      var hashIdx = line.indexOf(" #");
      var mainPart = hashIdx >= 0 ? line.slice(0, hashIdx) : line;
      var commentPart = hashIdx >= 0 ? line.slice(hashIdx) : "";
      var safe = escapeHtml(mainPart)
        .replace(/([├└│─]+)/g, '<span class="tok-c">$1</span>')
        .replace(/([A-Za-z0-9._-]+\.(?:zip|sha256|sln|txt|md|bat))/g, '<span class="tok-t">$1</span>')
        .replace(/\b([A-Za-z0-9._-]+\/)/g, '<span class="tok-k">$1</span>');
      if (commentPart) {
        safe += '<span class="tok-c">' + escapeHtml(commentPart) + "</span>";
      }
      return safe;
    }).join("\n");
  }

  function getActiveEmail() {
    if (state.lang === "en") {
      return (CFG.contactEmailEn && CFG.contactEmailEn.trim()) || (CFG.contactEmail && CFG.contactEmail.trim()) || "lixuanye777@gmail.com";
    }
    return (CFG.contactEmail && CFG.contactEmail.trim()) || "1224846840@qq.com";
  }

  function buildOrderTemplate(ctx) {
    var hasSpec = ctx && ctx !== "general" && I18N[state.lang]["ctx." + ctx];
    var selected = hasSpec
      ? t("ctx." + ctx)
      : (state.lang === "en" ? "Pro Source · Pure Native (¥999) / Standard / Core Study" : "专业源码版 · Native（¥999）/ 标准版 / ¥249 核心源码版");
    if (state.lang === "en") {
      return [
        "[SecsGemKit 2.0 Inquiry / Order]",
        "Edition / Service: " + selected,
        "Licensee Name: (Individual name or Company legal name)",
        "Target Runtime: (.NET Framework 4.8 / .NET 8 / .NET 10)",
        "Delivery Email: (for dedicated ZIP + SHA-256)",
        "Payment / Invoice: (Xianyu Escrow / Direct / Need Tax Invoice)",
      ].join("\n");
    }
    return [
      "【SecsGemKit 2.0 咨询 / 下单】",
      "所选规格：" + selected,
      "授权抬头：（个人姓名 或 公司全称）",
      "目标框架：（.NET Framework 4.8 / .NET 8 / .NET 10）",
      "收货邮箱：（用于接收专属 ZIP 与 SHA-256 校验文件）",
      "结算与开票：（闲鱼担保 / 微信直付 / 需自然人代开电子普票）",
    ].join("\n");
  }

  /* ==================== Config Binding ==================== */
  function getMirrors() {
    var m = CFG.trialMirrors || {};
    return {
      quark: m.quarkUrl || CFG.trialDownloadUrl || "https://pan.quark.cn/s/153d0fb62575",
      baidu: m.baiduUrl || "https://pan.baidu.com/s/1Zm4nR782iGLvQEMwBJl1rQ",
      github: m.githubUrl || CFG.trialDownloadUrlEn || "https://github.com/lixuanye123/SecsGemKit/releases/tag/v2.0.0-trial",
    };
  }

  function applyConfigLinks() {
    var mirrors = getMirrors();
    var primaryUrl = state.lang === "en" ? mirrors.github : mirrors.quark;
    document.querySelectorAll('[data-cfg="trialLink"]').forEach(function (el) {
      el.setAttribute("href", primaryUrl);
    });
    document.querySelectorAll('[data-cfg="quarkLink"]').forEach(function (el) {
      el.setAttribute("href", mirrors.quark);
    });
    document.querySelectorAll('[data-cfg="baiduLink"]').forEach(function (el) {
      el.setAttribute("href", mirrors.baidu);
    });
    document.querySelectorAll('[data-cfg="githubTrialLink"]').forEach(function (el) {
      el.setAttribute("href", mirrors.github);
    });
    document.querySelectorAll('[data-cfg="issuesLink"]').forEach(function (el) {
      el.setAttribute("href", CFG.githubIssuesUrl || "https://github.com/lixuanye123/SecsGemKit/issues");
    });
    document.querySelectorAll('[data-cfg="repoLink"]').forEach(function (el) {
      el.setAttribute("href", CFG.githubRepoUrl || "https://github.com/lixuanye123/SecsGemKit");
    });
    document.querySelectorAll('[data-cfg="authorHome"]').forEach(function (el) {
      el.setAttribute("href", CFG.authorHomeUrl || "../index.html");
    });
    document.querySelectorAll('[data-cfg="xianyuMainLink"]').forEach(function (el) {
      var u = CFG.xianyuUrl && CFG.xianyuUrl.trim();
      if (u) el.setAttribute("href", u);
    });
    document.querySelectorAll('[data-cfg="xianyuTroubleshootLink"]').forEach(function (el) {
      var u = CFG.xianyuTroubleshootUrl && CFG.xianyuTroubleshootUrl.trim();
      if (u) el.setAttribute("href", u);
    });
    var activeEmail = getActiveEmail();
    if (cmEmailVal) cmEmailVal.textContent = activeEmail;
    if (cmEmailHint) cmEmailHint.textContent = state.lang === "en" ? t("cm.emailHintEn") : t("cm.emailHintZh");
    if (cmMailto) {
      var subj = encodeURIComponent("SecsGemKit 2.0 Inquiry / Order");
      cmMailto.setAttribute("href", "mailto:" + activeEmail + "?subject=" + subj);
    }
  }

  /* ==================== UTM Attribution & Lightweight Analytics ==================== */
  var attribution = { source: "direct", medium: "", campaign: "", referrer: "" };

  function detectAttribution() {
    var stored = null;
    try {
      var raw = window.sessionStorage.getItem("secsgemkit_attr");
      if (raw) stored = JSON.parse(raw);
    } catch (_) {}

    var fromParam = "";
    var utmSource = "";
    var utmMedium = "";
    var utmCampaign = "";
    try {
      var p = new URLSearchParams(window.location.search);
      fromParam = (p.get("from") || "").trim();
      utmSource = (p.get("utm_source") || "").trim();
      utmMedium = (p.get("utm_medium") || "").trim();
      utmCampaign = (p.get("utm_campaign") || "").trim();
    } catch (_) {}

    var refHost = "";
    try {
      if (document.referrer) refHost = new URL(document.referrer).hostname;
    } catch (_) {}

    if (fromParam || utmSource) {
      attribution = {
        source: (fromParam || utmSource).toLowerCase(),
        medium: utmMedium || (fromParam ? "content" : ""),
        campaign: utmCampaign || "",
        referrer: refHost,
      };
    } else if (stored && stored.source) {
      attribution = stored;
    } else if (refHost && refHost !== window.location.hostname) {
      attribution = { source: refHost, medium: "referral", campaign: "", referrer: refHost };
    }

    try {
      window.sessionStorage.setItem("secsgemkit_attr", JSON.stringify(attribution));
    } catch (_) {}
  }

  function injectScript(src, attrs) {
    var s = document.createElement("script");
    s.defer = true;
    s.src = src;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); });
    }
    document.head.appendChild(s);
  }

  function initAnalytics() {
    detectAttribution();
    var a = CFG.analytics || {};

    if (a.cloudflareBeaconToken && a.cloudflareBeaconToken.trim()) {
      injectScript("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: a.cloudflareBeaconToken.trim() }),
      });
    }

    if (a.clarityProjectId && a.clarityProjectId.trim()) {
      var cid = a.clarityProjectId.trim();
      (function (c, l, a0, r, i, t0, y) {
        c[a0] = c[a0] || function () { (c[a0].q = c[a0].q || []).push(arguments); };
        t0 = l.createElement(r); t0.async = 1; t0.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t0, y);
      })(window, document, "clarity", "script", cid);
      try {
        window.clarity("set", "source", attribution.source);
        if (attribution.campaign) window.clarity("set", "campaign", attribution.campaign);
      } catch (_) {}
    }

    if (a.umamiWebsiteId && a.umamiWebsiteId.trim()) {
      injectScript(a.umamiScriptUrl || "https://cloud.umami.is/script.js", {
        "data-website-id": a.umamiWebsiteId.trim(),
      });
    }

    if (a.goatcounterCode && a.goatcounterCode.trim()) {
      injectScript("https://gc.zgo.at/count.js", {
        "data-goatcounter": "https://" + a.goatcounterCode.trim() + ".goatcounter.com/count",
      });
    }

    if (a.baiduHmId && a.baiduHmId.trim()) {
      window._hmt = window._hmt || [];
      injectScript("https://hm.baidu.com/hm.js?" + a.baiduHmId.trim());
    }
  }

  function trackEvent(eventName, props) {
    var payload = Object.assign({ source: attribution.source, lang: state.lang }, props || {});
    try {
      if (typeof window.clarity === "function") {
        window.clarity("event", eventName + ":" + (payload.detail || payload.source));
      }
      if (window.umami && typeof window.umami.track === "function") {
        window.umami.track(eventName, payload);
      }
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: "event/" + eventName + "/" + (payload.detail || payload.source), event: true });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, payload);
      }
      if (Array.isArray(window._hmt)) {
        window._hmt.push(["_trackEvent", "secsgemkit", eventName, payload.detail || payload.source]);
      }
      var debugOn = window.location.search.indexOf("debug_track=1") !== -1;
      if (debugOn && window.console && console.info) {
        console.info("[SecsGemKit Track]", eventName, payload);
      }
    } catch (_) {}
  }

  window.SECSGEMKIT_TRACK = trackEvent;

  function refreshContactDynamic() {
    var hasWechat = Boolean(CFG.wechatId && CFG.wechatId.trim());
    var slaText = state.lang === "en" ? (CFG.deliverySlaEn || "") : (CFG.deliverySlaCn || "");
    if (cmWechatVal) {
      cmWechatVal.textContent = hasWechat ? CFG.wechatId.trim() : t("cm.wechatEmptyVal");
    }
    if (cmWechatHint) {
      if (hasWechat) {
        var remark = state.lang === "en" ? (CFG.wechatRemarkEn || "") : (CFG.wechatRemarkCn || "");
        cmWechatHint.textContent = slaText ? (remark + " · " + slaText) : remark;
      } else {
        cmWechatHint.textContent = t("cm.wechatEmptyHint");
      }
    }
    if (cmCopyWechat) cmCopyWechat.hidden = !hasWechat;

    // Smart context-aware Xianyu checkout routing (never misdirect ¥249 or custom services)
    var ctx = state.contactContext || "general";
    var xianyuTarget = "";
    var xianyuHintKey = "cm.xianyuEmpty";
    var xianyuBtnKey = "cm.xianyuBtn";
    if (ctx === "svc0") {
      xianyuTarget = (CFG.xianyuTroubleshootUrl && CFG.xianyuTroubleshootUrl.trim()) || "";
      xianyuHintKey = xianyuTarget ? "cm.xianyuSvc0Ready" : "cm.xianyuEmpty";
      xianyuBtnKey = "cm.xianyuBtnSvc0";
    } else if (ctx === "pcore") {
      xianyuTarget = (CFG.xianyuCoreUrl && CFG.xianyuCoreUrl.trim()) || "";
      xianyuHintKey = xianyuTarget ? "cm.xianyuReady" : "cm.xianyuCoreWait";
    } else if (ctx === "svc1" || ctx === "svc2") {
      xianyuTarget = "";
      xianyuHintKey = "cm.xianyuSvcWait";
    } else {
      xianyuTarget = (CFG.xianyuUrl && CFG.xianyuUrl.trim()) || "";
      xianyuHintKey = xianyuTarget ? "cm.xianyuReady" : "cm.xianyuEmpty";
    }

    var hasXianyu = Boolean(xianyuTarget);
    if (cmXianyuHint) cmXianyuHint.textContent = t(xianyuHintKey);
    if (cmXianyuBtnTxt) cmXianyuBtnTxt.textContent = t(xianyuBtnKey);
    if (cmXianyuLink) {
      cmXianyuLink.hidden = !hasXianyu;
      if (hasXianyu) cmXianyuLink.setAttribute("href", xianyuTarget);
    }

    var activeEmail = getActiveEmail();
    if (cmEmailVal) cmEmailVal.textContent = activeEmail;
    if (cmEmailHint) cmEmailHint.textContent = state.lang === "en" ? t("cm.emailHintEn") : t("cm.emailHintZh");
    if (cmMailto) {
      var tpl = buildOrderTemplate(ctx);
      var mailSubj = encodeURIComponent(ctx !== "general" && I18N[state.lang]["ctx." + ctx]
        ? ("SecsGemKit 2.0 - " + t("ctx." + ctx))
        : "SecsGemKit 2.0 Inquiry / Order");
      cmMailto.setAttribute("href", "mailto:" + activeEmail + "?subject=" + mailSubj + "&body=" + encodeURIComponent(tpl));
    }

    var oaName = (CFG.wechatOfficialAccount && CFG.wechatOfficialAccount.trim()) || "";
    if (cmOaRow) cmOaRow.hidden = !oaName;
    if (cmOaVal && oaName) cmOaVal.textContent = oaName;

    if (cmTplText) cmTplText.textContent = buildOrderTemplate(ctx);

    if (cmContext) {
      if (ctx && ctx !== "general") {
        cmContext.hidden = false;
        cmContext.textContent = t("ctx.prefix") + t("ctx." + ctx);
      } else {
        cmContext.hidden = true;
      }
    }
  }

  /* ==================== Shot & Code Renderers ==================== */
  function renderShot(idx) {
    state.shotIdx = (idx + SHOTS.length) % SHOTS.length;
    var s = SHOTS[state.shotIdx];
    var title = state.lang === "en" ? s.enTitle : s.zhTitle;
    var desc = state.lang === "en" ? s.enDesc : s.zhDesc;
    if (demoImg) {
      demoImg.src = s.src;
      demoImg.alt = title;
    }
    if (demoCapTitle) demoCapTitle.textContent = title;
    if (demoCapBadge) demoCapBadge.textContent = s.badge;
    if (demoCapDesc) demoCapDesc.textContent = desc;
    shotBtns.forEach(function (b, i) {
      var active = i === state.shotIdx;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    if (lightbox && !lightbox.hidden) {
      if (lbImg) { lbImg.src = s.src; lbImg.alt = title; }
      if (lbTitle) lbTitle.textContent = title + " (" + (state.shotIdx + 1) + "/" + SHOTS.length + ")";
      if (lbDesc) lbDesc.textContent = desc;
    }
  }

  function renderCode(tabKey) {
    state.codeTab = tabKey in CODE_SAMPLES ? tabKey : "net48";
    var sample = CODE_SAMPLES[state.codeTab];
    var raw = state.lang === "en" ? sample.rawEn : sample.rawZh;
    if (codeDisplay) codeDisplay.innerHTML = highlightCSharp(raw);
    if (codeTfm) codeTfm.textContent = sample.tfm;
    codeBtns.forEach(function (b) {
      var active = b.getAttribute("data-code") === state.codeTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  function renderPkgTree(tabKey) {
    state.pkgTab = tabKey in PKG_TREES ? tabKey : "commercial";
    var item = PKG_TREES[state.pkgTab];
    var raw = state.lang === "en" ? item.en : item.zh;
    if (pkgTree) pkgTree.innerHTML = highlightTree(raw);
    if (pkgBadge) pkgBadge.textContent = item.badge;
    if (pkgVerifyCmd) pkgVerifyCmd.textContent = item.cmd;
    pkgBtns.forEach(function (b) {
      var active = b.getAttribute("data-pkg") === state.pkgTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  /* ==================== Language Switcher ==================== */
  function setLanguage(lang, syncUrl) {
    state.lang = lang === "en" ? "en" : "zh";
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    document.title = t("metaTitle");
    if (langBtn) langBtn.setAttribute("data-lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    if (demoStage) {
      demoStage.setAttribute("aria-label", state.lang === "en" ? "Click to open full-resolution screenshot" : "点击放大查看高清截图");
    }
    renderShot(state.shotIdx);
    renderCode(state.codeTab);
    renderPkgTree(state.pkgTab);
    applyConfigLinks();
    refreshContactDynamic();

    if (syncUrl) {
      try {
        var url = new URL(window.location.href);
        if (state.lang === "en") url.searchParams.set("lang", "en");
        else url.searchParams.delete("lang");
        window.history.replaceState({}, "", url.toString());
      } catch (_) {
        // Safe ignore under restricted file:// contexts
      }
    }
  }

  /* ==================== Modals ==================== */
  function openLightbox() {
    if (!lightbox) return;
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    if (demoStage) {
      demoStage.setAttribute("aria-label", state.lang === "en" ? "Click to open full-resolution screenshot" : "点击放大查看高清截图");
    }
    renderShot(state.shotIdx);
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (!contactModal || contactModal.hidden) document.body.classList.remove("modal-open");
  }

  function openContact(ctx) {
    if (!contactModal) return;
    state.contactContext = ctx || "general";
    refreshContactDynamic();
    contactModal.hidden = false;
    document.body.classList.add("modal-open");
    if (cmClose) cmClose.focus();
  }

  function closeContact() {
    if (!contactModal) return;
    contactModal.hidden = true;
    if (!lightbox || lightbox.hidden) document.body.classList.remove("modal-open");
  }

  /* ==================== Event Bindings ==================== */
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var nextLang = state.lang === "zh" ? "en" : "zh";
      setLanguage(nextLang, true);
      trackEvent("lang_switch", { detail: nextLang });
    });
  }

  document.querySelectorAll("[data-track-mirror]").forEach(function (el) {
    el.addEventListener("click", function () {
      var mirror = el.getAttribute("data-track-mirror") || "primary";
      trackEvent("trial_download_click", { detail: mirror });
    });
  });

  if (cmXianyuLink) {
    cmXianyuLink.addEventListener("click", function () {
      trackEvent("xianyu_click", { detail: state.contactContext || "general" });
    });
  }

  document.querySelectorAll("[data-track-xianyu]").forEach(function (el) {
    el.addEventListener("click", function () {
      trackEvent("xianyu_click", { detail: el.getAttribute("data-track-xianyu") || "direct" });
    });
  });

  pkgBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderPkgTree(btn.getAttribute("data-pkg"));
    });
  });

  shotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderShot(Number(btn.getAttribute("data-shot")));
    });
  });

  if (demoStage) {
    demoStage.addEventListener("click", openLightbox);
    demoStage.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { renderShot(state.shotIdx - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { renderShot(state.shotIdx + 1); });
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  codeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderCode(btn.getAttribute("data-code"));
    });
  });

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", function () {
      var sample = CODE_SAMPLES[state.codeTab];
      var raw = state.lang === "en" ? sample.rawEn : sample.rawZh;
      copyText(raw, function () {
        trackEvent("code_copy", { detail: state.codeTab });
        copyCodeBtn.classList.add("copied");
        var lbl = copyCodeBtn.querySelector("span");
        if (lbl) lbl.textContent = t("code.copied");
        setTimeout(function () {
          copyCodeBtn.classList.remove("copied");
          if (lbl) lbl.textContent = t("code.copy");
        }, 1600);
      });
    });
  }

  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      if (!item) return;
      var willOpen = !item.classList.contains("open");
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.querySelectorAll("[data-open-contact]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var ctx = btn.getAttribute("data-open-contact") || "general";
      openContact(ctx);
      trackEvent("contact_modal_open", { detail: ctx });
    });
  });

  if (cmClose) cmClose.addEventListener("click", closeContact);
  if (contactModal) {
    contactModal.addEventListener("click", function (e) {
      if (e.target === contactModal) closeContact();
    });
  }

  if (cmCopyWechat) {
    cmCopyWechat.addEventListener("click", function () {
      if (CFG.wechatId) {
        copyText(CFG.wechatId.trim());
        trackEvent("wechat_copy", { detail: state.contactContext || "general" });
      }
    });
  }

  if (cmCopyEmail) {
    cmCopyEmail.addEventListener("click", function () {
      copyText(getActiveEmail());
      trackEvent("email_copy", { detail: state.contactContext || "general" });
    });
  }

  if (cmCopyOa) {
    cmCopyOa.addEventListener("click", function () {
      var oaName = (CFG.wechatOfficialAccount && CFG.wechatOfficialAccount.trim()) || "半导体自动化笔记";
      copyText(oaName);
      trackEvent("oa_copy", { detail: state.contactContext || "general" });
    });
  }

  if (cmCopyTpl) {
    cmCopyTpl.addEventListener("click", function () {
      var text = buildOrderTemplate(state.contactContext || "general");
      copyText(text, function () {
        trackEvent("order_template_copy", { detail: state.contactContext || "general" });
        cmCopyTpl.classList.add("copied");
        var lbl = cmCopyTpl.querySelector("span");
        if (lbl) lbl.textContent = t("code.copied");
        setTimeout(function () {
          cmCopyTpl.classList.remove("copied");
          if (lbl) lbl.textContent = t("cm.copyTpl");
        }, 1600);
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (contactModal && !contactModal.hidden) closeContact();
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowLeft") renderShot(state.shotIdx - 1);
      else if (e.key === "ArrowRight") renderShot(state.shotIdx + 1);
    }
  });

  /* ==================== Boot ==================== */
  initAnalytics();
  var initLang = "zh";
  try {
    var params = new URLSearchParams(window.location.search);
    if ((params.get("lang") || "").toLowerCase() === "en") initLang = "en";
  } catch (_) {}
  setLanguage(initLang, false);
  trackEvent("page_view", { detail: attribution.source });
})();
