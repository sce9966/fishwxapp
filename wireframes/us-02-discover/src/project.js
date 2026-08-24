(function defineProject({ defineProject }) {
  defineProject({
  format: 'vue-global',
  formatVersion: 2,
  id: 'diaodian-us-02-discover',
  name: '钓点 PWA · US-02 发现列表线框',
  viewports: {
    mobile: { width: 375, height: 812 },
  },
  defaultViewport: 'mobile',
  components: [
    { name: 'WfDiscoverShell', source: 'src/layouts/discover-shell.js' },
  ],
  screens: [
    {
      id: 'discover',
      title: '发现列表（默认首页）',
      description: '启动默认首页，路由 / 或 /discover；按发布时间倒序展示已发布钓点，访客可浏览',
      entry: true,
      links: ['spot-detail-placeholder', 'publish-placeholder', 'profile-placeholder'],
      edgeCases: ['长列表滚动', '访客未登录可浏览'],
    },
    {
      id: 'discover-empty',
      title: '发现 · 空状态',
      description: '全国范围尚无已发布钓点；引导已登录用户去发布，未登录先引导登录',
      links: ['discover', 'publish-placeholder', 'profile-placeholder'],
      edgeCases: ['冷启动无数据'],
    },
    {
      id: 'discover-loading',
      title: '发现 · 加载态',
      description: '首屏/刷新加载中的骨架屏，底栏保持可操作',
      links: ['discover', 'publish-placeholder', 'profile-placeholder'],
      edgeCases: ['慢网骨架屏'],
    },
    {
      id: 'discover-error',
      title: '发现 · 失败可重试',
      description: '列表加载失败，提供重试；重试中有反馈，禁止无提示白屏',
      links: ['discover', 'publish-placeholder', 'profile-placeholder'],
      edgeCases: ['网络失败重试'],
    },
    {
      id: 'spot-detail-placeholder',
      title: '钓点详情（占位 · US-04 交付）',
      description: '点击列表卡片进入详情；详情线框由 AIL-103 / US-04 交付，本屏仅验证页面流',
      links: ['discover'],
      edgeCases: [],
    },
    {
      id: 'publish-placeholder',
      title: '发布（占位 · US-03 交付）',
      description: '底栏「发布」入口；未登录先引导登录（US-01），登录后进入发布表单（US-03）',
      links: ['discover', 'profile-placeholder'],
      edgeCases: [],
    },
    {
      id: 'profile-placeholder',
      title: '我的（占位 · US-01 交付）',
      description: '底栏「我的」入口；登录入口、已登录标识与退出由 AIL-99 / US-01 交付',
      links: ['discover', 'publish-placeholder'],
      edgeCases: [],
    },
  ],
  })
})(window.WireframeVue)
