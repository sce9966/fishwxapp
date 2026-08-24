/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('profile-guest', () => ({
  setup() {
    const tabs = [
      { label: '发现', to: 'discover-guest' },
      { label: '发布', to: 'publish-guard' },
      { label: '我的', to: 'profile-guest' },
    ]
    return { tabs }
  },
  template: /*html*/ `
    <WfMobileShell class="profile-guest__shell" :tabs="tabs" active-id="profile-guest">
      <WfColumn id="profile-guest-page" class="profile-guest__page" :gap="12" :style="{ padding: '16px' }">
        <WfCard id="profile-guest-identity" class="profile-guest__identity">
          <WfRow :gap="12" align-items="center">
            <WfAvatar class="profile-guest__avatar" :size="56" label="未登录头像占位"></WfAvatar>
            <WfColumn :gap="4">
              <WfHeading class="profile-guest__status" :level="2">未登录</WfHeading>
              <WfText class="profile-guest__hint">登录后可发布钓点、管理我的发布</WfText>
            </WfColumn>
          </WfRow>
          <WfButton id="profile-guest-login" class="profile-guest__login" variant="primary" to="login-phone">
            手机号登录
          </WfButton>
        </WfCard>
        <WfCell
          id="profile-guest-my-spots"
          class="profile-guest__my-spots"
          title="我的发布"
          subtitle="登录后查看"
          to="login-phone"
        >
          <WfBadge>需登录</WfBadge>
        </WfCell>
        <WfCell
          id="profile-guest-about"
          class="profile-guest__about"
          title="关于钓点"
          subtitle="分享钓点，共享钓鱼快乐"
        ></WfCell>
        <WfText id="profile-guest-note" class="profile-guest__note">
          访客可浏览发现与详情；发布、我的发布等写相关功能需登录
        </WfText>
      </WfColumn>
    </WfMobileShell>
  `,
}))
