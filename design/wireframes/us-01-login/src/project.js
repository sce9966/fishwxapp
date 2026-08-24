(function defineProject({ defineProject }) {
  defineProject({
  format: 'vue-global',
  formatVersion: 2,
  id: 'diaodian-us01-login',
  name: '钓点 PWA · US-01 登录线框',
  viewports: {
    mobile: { width: 375, height: 812 },
  },
  defaultViewport: 'mobile',
  screens: [
    {
      id: 'discover-guest',
      title: '发现（未登录）',
      description: '默认首页；底部「发布」统一进入未登录公共页',
      entry: true,
      links: ['profile-guest', 'publish-guard'],
      edgeCases: ['访客可浏览，无需登录'],
    },
    {
      id: 'profile-guest',
      title: '我的（未登录）',
      description: '个人区未登录态；「发布」Tab 跳未登录公共页，我的发布跳登录',
      links: ['discover-guest', 'publish-guard', 'login-phone'],
      edgeCases: ['我的发布等写相关功能需登录'],
    },
    {
      id: 'publish-guard',
      title: '发布（未登录公共页）',
      description: '未登录态发布公共页：任意未登录入口点「发布」均进入此页，引导登录',
      links: ['login-phone', 'discover-guest', 'profile-guest'],
      edgeCases: ['统一未登录拦截入口'],
    },
    {
      id: 'login-phone',
      title: '登录（微信快捷登录）',
      description: '微信快捷登录一键授权；未勾选协议提示与登录加载态',
      links: ['discover-guest', 'publish-return', 'profile-loggedin'],
      edgeCases: ['未勾选协议', '登录加载中'],
    },
    {
      id: 'publish-return',
      title: '发布（已登录）',
      description: '已登录发布表单；登录回流后可填写并提交',
      links: ['discover-guest', 'profile-loggedin'],
      edgeCases: ['回流 Toast 提示'],
    },
    {
      id: 'profile-loggedin',
      title: '我的（已登录）',
      description: '已登录个人区；退出后「发布」Tab 改跳未登录公共页',
      links: ['discover-guest', 'publish-return', 'login-phone', 'publish-guard'],
      edgeCases: ['退出二次确认', '退出后写操作不可用', '退出后发布跳未登录公共页'],
    },
  ],
  })
})(window.WireframeVue)
