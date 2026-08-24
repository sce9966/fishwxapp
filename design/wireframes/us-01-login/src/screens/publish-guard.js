/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('publish-guard', () => ({
  template: /*html*/ `
    <WfColumn
      id="publish-guard-page"
      class="publish-guard__page"
      :gap="20"
      align-items="center"
      justify-content="center"
      :style="{ padding: '48px 24px', minHeight: '100%', boxSizing: 'border-box' }"
    >
      <WfColumn id="publish-guard-modal" class="publish-guard__prompt" :gap="16" align-items="center">
        <WfAvatar class="publish-guard__icon" :size="72" label="未登录状态占位"></WfAvatar>
        <WfHeading id="publish-guard-prompt-title" class="publish-guard__prompt-title" :level="2">需要登录</WfHeading>
        <WfText class="publish-guard__prompt-text">
          登录成功后会自动回到发布流程，已填内容不会丢失。
        </WfText>
        <WfColumn id="publish-guard-prompt-actions" class="publish-guard__prompt-actions" :gap="10" align-items="stretch" :style="{ width: '100%', maxWidth: '280px' }">
          <WfButton id="publish-guard-go-login" class="publish-guard__go-login" variant="primary" to="login-phone">去登录</WfButton>
          <WfButton id="publish-guard-browse" class="publish-guard__browse" to="discover-guest">先逛逛</WfButton>
        </WfColumn>
      </WfColumn>
    </WfColumn>
  `,
}))
