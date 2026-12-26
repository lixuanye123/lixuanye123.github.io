/**
 * EqpKit 全站统一企业配置、真实可达联系方式与价格数据源（单一数据源）
 * 说明：
 * - 所有联系方式（微信 / 邮箱 / 公众号 / 下载源 / 担保链接）均为当前真实可打通渠道；
 * - 企业主体与备案号保留标准示例模板，后续办妥主体/备案或开通企业邮箱后改此文件一处即全站生效。
 */
window.EQPKIT_ENTERPRISE = {
  identity: {
    brand: "EQPKIT",
    isSampleIdentity: true,
    companyNameZh: "苏州易控智联工业软件有限公司（示例主体）",
    companyNameEn: "EqpKit Industrial Software Co., Ltd. (Sample Entity)",
    icpZh: "苏ICP备2026088412号-1（示例备案号）",
    psbZh: "苏公网安备 32059002005812号（示例）",

    /* ── 真实可打通商务与技术联系渠道 ── */
    salesEmail: "1224846840@qq.com",
    salesEmailEn: "lixuanye777@gmail.com",
    wechatId: "ouoKami_Sama",
    officialAccount: "半导体自动化笔记",
    xianyuLinks: {
      secsgemkit: "https://www.goofish.com/item?id=1101725495853",
      debug: "https://www.goofish.com/item?id=1105889223519",
      custom: "https://www.goofish.com/item?id=1110031465398"
    },

    slaZh: "工作日 2 小时内技术响应 · 商业订单 2 小时内签发交付 · 支持正规增值税电子普票",
    slaEn: "2-Hour Engineering Response · 2-Hour License Fulfillment · Official VAT E-Invoice",
    /* 可选：填入飞书多维表格 Webhook / 企业微信机器人即可自动静默收集留资 */
    leadWebhookUrl: ""
  },

  services: {
    debug: {
      id: "service:debug",
      kickerZh: "原厂专家技术支持",
      kickerEn: "Apple-Style Specialist Support",
      nameZh: "工业通信与 SECS 紧急远程排障",
      nameEn: "Urgent PLC & SECS/GEM Remote Diagnostics",
      priceZh: "¥99 / ¥299 按次",
      priceEn: "From ¥99 / Session",
      slaZh: "15 分钟内响应 · 远程直连定位根因并交付修复补丁",
      slaEn: "15-min triage · Root-cause fix & patch delivery",
      stepsZh: ["01 现场抓包复现", "02 定位协议/粘包根因", "03 交付修复补丁"],
      stepsEn: ["01 Capture & Repro", "02 Root-Cause Trace", "03 Verified Fix"],
      chipsZh: ["TCP 粘包/断线重连", "S9Fx / HCACK 拒码", "上位机轮询卡死", "字节序浮点乱码", "紧急加急处理"],
      chipsEn: ["TCP Framing/Drop", "SECS S9Fx/HCACK Reject", "HMI Polling Freeze", "Endianness Decode", "Urgent"]
    },
    fat: {
      id: "service:fat",
      kickerZh: "晶圆厂验收专项陪跑",
      kickerEn: "Fab FAT Acceptance Escort",
      nameZh: "晶圆厂 SECS/GEM 验收专项陪跑",
      nameEn: "Fab SECS/GEM FAT Acceptance Escort",
      priceZh: "¥1,500 起 / 机型",
      priceEn: "From ¥1,500 / Tool Model",
      slaZh: "逐项对标厂方 Spec · 远程跟进至协议层 FAT 签核通过",
      slaEn: "Line-by-line EAP Spec Gap review through FAT sign-off",
      stepsZh: ["01 厂方 Spec 差距评估", "02 VID/CEID 点表与 SML 联调", "03 陪跑至 FAT 签核"],
      stepsEn: ["01 EAP Spec Gap Audit", "02 VID/CEID & SML Debug", "03 Sign-off Escort"],
      chipsZh: ["12 寸晶圆厂 EAP", "8 寸/封测厂验收", "需要 Spec Gap 报告", "GEM300 E87/E40/E94", "Win7 .NET 4.8 环境"],
      chipsEn: ["300mm Fab EAP", "OSAT Acceptance", "Spec Gap Report", "GEM300 E87/E40/E94", "Win7 .NET 4.8"]
    },
    custom: {
      id: "service:custom",
      kickerZh: "交钥匙工程定制",
      kickerEn: "Turnkey Engineering Delivery",
      nameZh: "设备上位机与产线联网交钥匙定制",
      nameEn: "Turnkey Equipment HMI & Line Integration",
      priceZh: "30% / 40% / 30% 里程碑",
      priceEn: "30 / 40 / 30 Milestones",
      slaZh: "基于 EqpKit 成熟底座快速交付 · 分阶段节点透明验收",
      slaEn: "Built on battle-tested EqpKit core · Transparent milestone gates",
      stepsZh: ["01 架构与原型确认 (30%)", "02 联调与压测验收 (40%)", "03 源码文档交付 (30%)"],
      stepsEn: ["01 Spec & Prototype (30%)", "02 Site Validation (40%)", "03 Source Handover (30%)"],
      chipsZh: ["西门子 S7-1200/1500", "倍福 TwinCAT ADS", "三菱 / 欧姆龙 PLC", "WPF/WinForms 上位机", "需开具增值税发票"],
      chipsEn: ["Siemens S7", "Beckhoff ADS", "Mitsubishi / Omron", "WPF/WinForms HMI", "VAT E-Invoice"]
    }
  },

  quickChipsProductZh: ["Win7 .NET 4.8 老工控机", ".NET 8 / 10 新机台", "多机型复用出货", "需要商业授权合同", "需要增值税电子普票", "希望安排 15 分钟远程演示"],
  quickChipsProductEn: ["Win7 .NET 4.8 IPC", ".NET 8 / 10 New Tool", "Multi-Model Reuse", "Commercial License PDF", "VAT E-Invoice", "15-Min Live Demo"],

  proofMetrics: [
    { valZh: "120+ 台", valEn: "120+ Tools", lblZh: "产线机台稳定在线运行（示例数据）", lblEn: "Production tools online (Sample)" },
    { valZh: "18 家", valEn: "18 OEMs", lblZh: "半导体与自动化设备商采用（示例数据）", lblEn: "Equipment OEMs & integrators (Sample)" },
    { valZh: "405+ 项", valEn: "405+ Tests", lblZh: "双运行时自动化回归测试（实测可核验）", lblEn: "Verified dual-runtime automated tests" },
    { valZh: "< 3 周", valEn: "< 3 Weeks", lblZh: "平均从接入到晶圆厂 FAT 签核（示例数据）", lblEn: "Avg. integration to Fab FAT sign-off (Sample)" }
  ],

  catalog: {
    secsgemkit: {
      key: "secsgemkit",
      name: "SecsGemKit 2.0",
      url: "../secsgemkit/",
      taglineZh: "半导体设备标准 SECS/GEM 通信源码包",
      taglineEn: "Semiconductor Equipment SECS/GEM Source SDK",
      startPriceZh: "¥599 起",
      startPriceEn: "From ¥599",
      xianyuKey: "secsgemkit",
      download: {
        pkgName: "SecsGemKit-Trial-2.0.0-win-x64.zip",
        size: "95.8 MB（免装自包含版）/ 4.2 MB（轻量框架包）",
        envZh: "Windows 7 / 10 / 11 x64（免安装 .NET 运行时，解压即跑 28 步自动预检与 8 表 Excel 导出）",
        envEn: "Windows 7 / 10 / 11 x64 (Self-contained, zero .NET install required)",
        cdnUrl: "", // 后续绑定 COS 自定义域名后填入 https://download.eqpkit.cn/... 即可启用域名直下
        quarkUrl: "https://pan.quark.cn/s/153d0fb62575",
        baiduUrl: "https://pan.baidu.com/s/1Zm4nR782iGLvQEMwBJl1rQ",
        baiduCode: "drxc",
        githubUrl: "https://github.com/lixuanye123/SecsGemKit/releases/tag/v2.0.0-trial",
        verifyCmd: "Get-FileHash SecsGemKit-Trial-2.0.0*.zip -Algorithm SHA256"
      },
      tiers: [
        { id: "secs-trial", nameZh: "免费评估版 (Trial)", nameEn: "Free Evaluation (Trial)", price: 0, unitZh: "免费评估", unitEn: "Free Trial", rec: false },
        { id: "secs-study", nameZh: "个人学习版 (Core)", nameEn: "Personal Study (Core)", price: 249, unitZh: "个人非商用", unitEn: "Non-Commercial", rec: false },
        { id: "secs-std", nameZh: "标准源码版 (.NET 8/10)", nameEn: "Standard Source (.NET 8/10)", price: 599, unitZh: "商业买断", unitEn: "Commercial Buyout", rec: false },
        { id: "secs-pro", nameZh: "专业全兼容源码版 (.NET 4.8~10)", nameEn: "Pro Native Source (.NET 4.8–10)", price: 999, unitZh: "主力推荐 · 买断", unitEn: "Recommended · Buyout", rec: true },
        { id: "secs-dual", nameZh: "双引擎旗舰源码版 (Dual)", nameEn: "Dual-Engine Flagship Source", price: 1499, unitZh: "全量买断", unitEn: "Flagship Buyout", rec: false }
      ]
    },

    plc2gem: {
      key: "plc2gem",
      name: "Plc2Gem v1.0",
      url: "../plc2gem/",
      taglineZh: "老旧机台免改代码外挂式 SECS/GEM 软网关",
      taglineEn: "No-Code External PLC-to-SECS/GEM Soft Gateway",
      startPriceZh: "¥3,800 起",
      startPriceEn: "From ¥3,800",
      xianyuKey: "",
      download: {
        pkgName: "Plc2Gem-Eval-1.0.0-win-x64.zip",
        size: "77.4 MB（免装自包含运行包 + 4 套 7 页 Excel 模板）",
        envZh: "Windows 10 / 11 x64（免装 Office 与 .NET，内置西门子 S7 真实 TCP 仿真从站与 Mode A 0 字节写锁）",
        envEn: "Windows 10 / 11 x64 (Zero Office or .NET install; built-in S7 TCP simulator)",
        cdnUrl: "",
        quarkUrl: "",
        baiduUrl: "",
        baiduCode: "",
        githubUrl: "",
        verifyCmd: "Plc2Gem.Service.exe --config .\\templates\\plc2gem-s7-readonly.xlsx --validate"
      },
      tiers: [
        { id: "p2g-eval", nameZh: "本机仿真评估版", nameEn: "Local Simulation Eval", price: 0, unitZh: "免费评估", unitEn: "Free Eval", rec: false },
        { id: "p2g-single", nameZh: "单机永久授权版", nameEn: "Single-Machine Perpetual", price: 3800, unitZh: "1 台设备买断", unitEn: "1-Tool Perpetual", rec: false },
        { id: "p2g-box", nameZh: "软硬一体工控盒版", nameEn: "Turnkey Fanless IPC Box", price: 6800, unitZh: "主力推荐 · 含硬件", unitEn: "Recommended · Turnkey", rec: true },
        { id: "p2g-pack5", nameZh: "5 机台批量集成套包", nameEn: "5-Machine Integrator Pack", price: 12800, unitZh: "折合 ¥2,560/台", unitEn: "5-Tool Pack", rec: false }
      ]
    },

    plcbridgepro: {
      key: "plcbridgepro",
      name: "PlcBridgePro v2.0",
      url: "../plcbridgepro/",
      taglineZh: "多品牌 PLC 通信底座与抗断网 MES 平台",
      taglineEn: "5-Protocol Native PLC & Offline-Safe MES Platform",
      startPriceZh: "¥1,800 起",
      startPriceEn: "From ¥1,800",
      xianyuKey: "",
      download: {
        pkgName: "PlcBridgeKit-Companion-1.0.0-win-x64.zip",
        size: "41.75 MB（同源三通道架构免费配套仿真与解码验证包）",
        envZh: "Windows 7 / 10 / 11 x64（立项前可先使用同源免费配套工具实测半包粘包、闪断重连与四字节序解码）",
        envEn: "Windows 7 / 10 / 11 x64 (Verify framing & 4-endianness codec before deploying Pro)",
        cdnUrl: "",
        quarkUrl: "",
        baiduUrl: "",
        baiduCode: "",
        githubUrl: "",
        verifyCmd: "PlcBridge.FreeTool.exe --self-test"
      },
      tiers: [
        { id: "pro-study", nameZh: "个人学习版", nameEn: "Personal Study", price: 399, unitZh: "个人非商用", unitEn: "Non-Commercial", rec: false },
        { id: "pro-single", nameZh: "单机运行授权版", nameEn: "Single-Machine Runtime", price: 1800, unitZh: "单台产线部署", unitEn: "1-Machine Runtime", rec: false },
        { id: "pro-sdk", nameZh: "企业研发不限台数版 (SDK)", nameEn: "Enterprise Unlimited SDK", price: 9800, unitZh: "主力推荐 · 不限台数", unitEn: "Recommended · Unlimited", rec: true },
        { id: "pro-src", nameZh: "全量源码买断旗舰版", nameEn: "Full Source Buyout Flagship", price: 25800, unitZh: "全源码买断", unitEn: "Full Source Buyout", rec: false }
      ]
    },

    plcbridgekit: {
      key: "plcbridgekit",
      name: "PlcBridgeKit v1.0",
      url: "../plcbridgekit/",
      taglineZh: "便携式 PLC 通信故障注入与四字节序解码工具",
      taglineEn: "Free Portable PLC Fault Simulator & 4-Endian Decoder",
      startPriceZh: "¥0 永久免费",
      startPriceEn: "¥0 Free Forever",
      xianyuKey: "",
      download: {
        pkgName: "PlcBridgeKit-1.0.0-win-x64.zip",
        size: "41.75 MB（单文件免安装便携绿色包）",
        envZh: "Windows 7 / 10 / 11 x64（永久免费 · 零广告 · 关注公众号「半导体自动化笔记」回复 PLC 或加微信即刻发包）",
        envEn: "Windows 7 / 10 / 11 x64 (100% free forever, zero ads, instant delivery via WeChat or Email)",
        cdnUrl: "",
        quarkUrl: "",
        baiduUrl: "",
        baiduCode: "",
        githubUrl: "",
        verifyCmd: "PlcBridge.FreeTool.exe --self-test"
      },
      tiers: [
        { id: "kit-free", nameZh: "社区便携绿色版", nameEn: "Community Portable Edition", price: 0, unitZh: "永久免费", unitEn: "Free Forever", rec: true }
      ]
    }
  }
};
