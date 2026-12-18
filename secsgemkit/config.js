/**
 * SecsGemKit 2.0.0 商业落地页全局配置（无构建依赖，修改后刷新即可生效）
 * -------------------------------------------------------------------------
 * 上线前仅需手动替换下方「核心待填 4 项」：
 *   1. trialDownloadUrl  —— GitHub Release 免费评估版（Trial 30 分钟体验包）下载直链
 *   2. wechatId          —— 商务 / 技术对接微信号（禁止填写个人手机号，弹窗支持一键复制）
 *   3. xianyuUrl         —— 闲鱼商品直达链接（国内个人/小团队自助下单；留空则自动引导至联系弹窗）
 *   4. githubIssuesUrl   —— GitHub 公开仓库 / Issues 技术反馈与更新日志地址
 */
window.SECSGEMKIT_CONFIG = {
  /* ==================== 核心待填 4 项（1 分钟替换） ==================== */

  // [1] 免费评估版 Trial（30 分钟完整体验包：免装 win-x64 95.77MB + 轻量 4.19MB，2026-12-16 全量GEM300 28步预检+真机安全只读+8表Spec比对Excel版）多镜像下载
  // 中文访客默认走国内夸克直链（避免 GitHub 在国内偶发 ERR_CONNECTION_CLOSED），英文访客自动走 GitHub Releases
  trialDownloadUrl: "https://pan.quark.cn/s/153d0fb62575",
  trialDownloadUrlEn: "https://github.com/lixuanye123/SecsGemKit/releases/tag/v2.0.0-trial",
  trialMirrors: {
    quarkUrl: "https://pan.quark.cn/s/153d0fb62575",
    baiduUrl: "https://pan.baidu.com/s/1Zm4nR782iGLvQEMwBJl1rQ",
    baiduCode: "drxc",
    githubUrl: "https://github.com/lixuanye123/SecsGemKit/releases/tag/v2.0.0-trial",
  },

  // [2] 商务与技术咨询微信号 & 微信公众号（严禁填手机号）
  wechatId: "ouoKami_Sama",
  wechatOfficialAccount: "半导体自动化笔记",

  // [3] 闲鱼担保交易直达链接（按具体商品分流，留空则自动提示微信/邮件对接，绝不误跳其他档位）
  xianyuUrl: "https://www.goofish.com/item?id=1101725495853",           // 商业源码全量版（标准/专业/旗舰）
  xianyuCoreUrl: "",                                                  // ¥249 个人核心源码精讲版（上架后填入）
  xianyuTroubleshootUrl: "https://www.goofish.com/item?id=1105889223519", // ¥99 单点远程联调排错

  // [4] GitHub 公开仓库 / Issues 技术答疑入口
  githubIssuesUrl: "https://github.com/lixuanye123/SecsGemKit/issues",

  /* ==================== 访问与转化埋点配置（按需填 1 项即生效） ==================== */
  // 页面已内置 ?from=csdn/cnblogs/zhihu/wechat/devto 归因与按钮点击埋点；
  // 在下方任意填入 1 个免费统计平台 ID 即可自动注入脚本并回传 Trial 下载 / 微信复制 / 闲鱼点击事件：
  analytics: {
    clarityProjectId: "zsqbba0ifo",  // Microsoft Clarity（已开通项目 SecsGemKit，国内直连、含热力图与点击埋点）
    cloudflareBeaconToken: "",  // 可选：Cloudflare Web Analytics（免费、免 Cookie）
    umamiWebsiteId: "",         // 可选：Umami Cloud Website ID
    umamiScriptUrl: "https://cloud.umami.is/script.js",
    goatcounterCode: "",        // 可选：GoatCounter 子域名（不含 .goatcounter.com）
    baiduHmId: "",              // 可选：百度统计 hm.js 后的 32 位 ID
  },

  /* ==================== 基础公开信息与交付口径（已确认） ==================== */
  productName: "SecsGemKit",
  version: "2.0.0",
  contactEmail: "1224846840@qq.com",          // 中文访客默认商务 / 收货 / 开票邮箱
  contactEmailEn: "lixuanye777@gmail.com",    // 英文访客（?lang=en）默认商务与海外采购邮箱
  githubRepoUrl: "https://github.com/lixuanye123/SecsGemKit",
  authorHomeUrl: "../index.html",
  canonicalUrl: "https://lixuanye123.github.io/secsgemkit/",
  wechatRemarkCn: "添加请备注：SecsGemKit + 机型/框架（如 net48 / net8）",
  wechatRemarkEn: "Please include note: SecsGemKit + target framework (net48 / net8 / net10)",
  deliverySlaCn: "确认抬头并付款后 2 小时内发货（工作日白天最晚当晚 22:00 前 / 24h 内必达）",
  deliverySlaEn: "Delivered within 2 hours after licensee confirmation & payment (same-day by 22:00 CST / within 24h guaranteed)",
};
