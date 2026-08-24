/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('publish-guard', () => ({
  setup() {
    const tabs = [
      { label: '发现', to: 'discover-guest' },
      { label: '发布', to: 'publish-guard' },
      { label: '我的', to: 'profile-guest' },
    ]
    return { tabs }
  },
  template: /*html*/ `
    <WfMobileShell class="publish-guard__shell" :tabs="tabs" active-id="publish-guard">
      <WfColumn id="publish-guard-page" class="publish-guard__page" :gap="16" :style="{ padding: '24px 16px' }">
        <WfColumn id="publish-guard-hero" class="publish-guard__hero" :gap="8" align-items="center">
          <WfAvatar class="publish-guard__icon" :size="64" label="未登录发布占位"></WfAvatar>
          <WfHeading id="publish-guard-title" class="publish-guard__title" :level="1">登录后才能发布</WfHeading>
          <WfText id="publish-guard-subtitle" class="publish-guard__subtitle">
            发布钓点需要标识发布者。未登录时点击底部「发布」会统一进入本页；登录成功后回到发布表单。
          </WfText>
        </WfColumn>
        <WfCard id="publish-guard-modal" class="publish-guard__prompt">
          <WfColumn :gap="8">
            <WfHeading id="publish-guard-prompt-title" class="publish-guard__prompt-title" :level="2">需要登录</WfHeading>
            <WfText class="publish-guard__prompt-text">登录成功后会自动回到发布流程，已填内容不会丢失。</WfText>
            <WfRow id="publish-guard-prompt-actions" class="publish-guard__prompt-actions" :gap="8">
              <WfButton id="publish-guard-browse" to="discover-guest">先逛逛</WfButton>
              <WfButton id="publish-guard-go-login" variant="primary" to="login-phone">去登录</WfButton>
            </WfRow>
          </WfColumn>
        </WfCard>
        <WfText id="publish-guard-note" class="publish-guard__note">
          本页为未登录态公共页：发现 / 我的等任意入口点「发布」均跳转到此；已登录用户进入的是独立的发布表单页。
        </WfText>
      </WfColumn>
    </WfMobileShell>
  `,
}))
