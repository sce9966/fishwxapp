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
      description: '默认首页；点发布进入拦截，个人区有登录入口',
      entry: true,
      links: ['profile-guest', 'publish-guard'],
      edgeCases: ['访客可浏览，无需登录'],
    },
    {
      id: 'profile-guest',
      title: '我的（未登录）',
      description: '个人区未登录态；我的发布等入口跳转登录页',
      links: ['discover-guest', 'publish-guard', 'login-phone'],
      edgeCases: ['我的发布等写相关功能需登录'],
    },
    {
      id: 'publish-guard',
      title: '发布拦截（未登录）',
      description: '未登录点发布：表单可见但不可用，弹层引导登录',
      links: ['login-phone', 'discover-guest'],
      edgeCases: ['拦截弹层可关闭，关闭后表单仍不可提交'],
    },
    {
      id: 'login-phone',
      title: '登录（手机号 + 验证码）',
      description: '手机号与验证码同页：获取验证码后展开验证码区；空/错/加载/重发态',
      links: ['discover-guest', 'publish-return', 'profile-loggedin'],
      edgeCases: ['空手机号', '格式错误', '未勾选协议', '验证码错误', '重发倒计时', '提交加载中'],
    },
    {
      id: 'publish-return',
      title: '发布（登录回流）',
      description: '登录成功后回到发布流程，已填内容保留，可继续提交',
      links: ['discover-guest', 'profile-loggedin'],
      edgeCases: ['回流 Toast 提示'],
    },
    {
      id: 'profile-loggedin',
      title: '我的（已登录）',
      description: '昵称 + 账号掩码 + 底部整行退出登录；退出后写操作不可用',
      links: ['discover-guest', 'publish-return', 'login-phone'],
      edgeCases: ['退出二次确认', '退出后写操作不可用'],
    },
  ],
  })
})(window.WireframeVue)
