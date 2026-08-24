/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('discover-guest', ({ ref }) => ({
  setup() {
    const tabs = [
      { label: '发现', to: 'discover-guest' },
      { label: '发布', to: 'publish-guard' },
      { label: '我的', to: 'profile-guest' },
    ]
    const spots = ref([
      { id: 'spot-001', name: '青龙湖东岸浅滩', address: '青龙湖公园东门内 200 米', meta: '鲫鱼 · 2 小时前' },
      { id: 'spot-002', name: '运河老桥下游洄湾', address: '运河西路老桥南侧', meta: '鲤鱼 · 5 小时前' },
      { id: 'spot-003', name: '白鹭湿地北汊', address: '湿地保护区外围可钓区', meta: '草鱼 · 昨天' },
      { id: 'spot-004', name: '山脚水库大坝左岸', address: '环库公路 3 公里碑处', meta: '翘嘴 · 昨天' },
    ])
    return { tabs, spots }
  },
  template: /*html*/ `
    <WfMobileShell class="discover-guest__shell" :tabs="tabs" active-id="discover-guest">
      <WfColumn id="discover-guest-page" class="discover-guest__page" :gap="12" :style="{ padding: '16px' }">
        <WfRow id="discover-guest-topbar" class="discover-guest__topbar" align-items="center" justify-content="space-between">
          <WfHeading id="discover-guest-brand" class="discover-guest__brand" :level="1">钓点</WfHeading>
          <WfButton id="discover-guest-login" class="discover-guest__login" to="login-phone">登录</WfButton>
        </WfRow>
        <WfText id="discover-guest-slogan" class="discover-guest__slogan">分享钓点，共享钓鱼快乐</WfText>
        <WfCard
          v-for="spot in spots"
          :key="spot.id"
          :data-wf-key="spot.id"
          class="discover-guest__spot"
        >
          <WfColumn :gap="8">
            <WfImagePlaceholder class="discover-guest__spot-cover" :height="120" :border-radius="8"></WfImagePlaceholder>
            <WfHeading class="discover-guest__spot-name" :level="3">{{ spot.name }}</WfHeading>
            <WfText class="discover-guest__spot-address">{{ spot.address }}</WfText>
            <WfText class="discover-guest__spot-meta">{{ spot.meta }}</WfText>
          </WfColumn>
        </WfCard>
        <WfText id="discover-guest-guest-hint" class="discover-guest__guest-hint">
          当前为访客模式，可浏览钓点；登录后即可发布
        </WfText>
        <WfButton id="discover-guest-publish" class="discover-guest__publish" variant="primary" to="publish-guard">
          发布钓点
        </WfButton>
      </WfColumn>
    </WfMobileShell>
  `,
}))
