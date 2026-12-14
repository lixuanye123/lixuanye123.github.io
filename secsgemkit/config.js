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

  // [1] 免费评估版 Trial（30 分钟完整体验包）下载地址
  // 国内 GitHub 常被阻断，主按钮改为夸克网盘直链（无提取码）；
  // 备用：百度 https://pan.baidu.com/s/1Zm4nR782iGLvQEMwBJl1rQ 提取码 drxc ｜ GitHub https://github.com/lixuanye123/SecsGemKit/releases/tag/v2.0.0-trial
  trialDownloadUrl: "https://pan.quark.cn/s/153d0fb62575",

  // [2] 商务与技术咨询微信号（留空时弹窗自动提示优先通过邮箱联系，严禁填手机号）
  wechatId: "ouoKami_Sama",

  // [3] 闲鱼直拍链接（填写后将在定价区与联系弹窗展示直达入口；留空时保持弹窗引导）
  xianyuUrl: "https://www.goofish.com/item?id=1101725495853",

  // [4] GitHub 公开仓库 / Issues 技术答疑入口
  githubIssuesUrl: "https://github.com/lixuanye123/SecsGemKit/issues",

  /* ==================== 基础公开信息（已默认配置） ==================== */
  productName: "SecsGemKit",
  version: "2.0.0",
  contactEmail: "1224846840@qq.com",
  githubRepoUrl: "https://github.com/lixuanye123/SecsGemKit",
  authorHomeUrl: "../index.html",
  canonicalUrl: "https://lixuanye123.github.io/secsgemkit/",
  wechatRemarkCn: "添加请备注：SecsGemKit + 机型/框架（如 net48 / net8）",
  wechatRemarkEn: "Please include note: SecsGemKit + target framework (net48 / net8 / net10)",
};
