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
      <WfColumn id="publish-guard-page" class="publish-guard__page" :gap="12" :style="{ padding: '16px' }">
        <WfPageHeader
          id="publish-guard-header"
          class="publish-guard__header"
          title="发布钓点"
          title-id="publish-guard-title"
          subtitle="登录后即可发布"
          subtitle-id="publish-guard-subtitle"
        ></WfPageHeader>
        <WfCard id="publish-guard-modal" class="publish-guard__prompt">
          <WfColumn :gap="8">
            <WfHeading id="publish-guard-prompt-title" class="publish-guard__prompt-title" :level="2">登录后才能发布</WfHeading>
            <WfText class="publish-guard__prompt-text">发布钓点需要标识发布者。登录成功后会自动回到本页，已填内容不会丢失。</WfText>
            <WfRow id="publish-guard-prompt-actions" class="publish-guard__prompt-actions" :gap="8">
              <WfButton id="publish-guard-browse" to="discover-guest">先逛逛</WfButton>
              <WfButton id="publish-guard-go-login" variant="primary" to="login-phone">去登录</WfButton>
            </WfRow>
          </WfColumn>
        </WfCard>
        <WfColumn id="publish-guard-form" class="publish-guard__form is-disabled" :gap="12" aria-disabled="true">
          <WfFormField label="名称" for="publish-guard-name">
            <WfTextInput id="publish-guard-name" placeholder="例如：青龙湖东岸浅滩" disabled></WfTextInput>
          </WfFormField>
          <WfFormField label="描述" for="publish-guard-desc">
            <WfTextArea id="publish-guard-desc" placeholder="鱼情、水深、停车等信息" disabled></WfTextArea>
          </WfFormField>
          <WfFormField label="图片（至少 1 张）">
            <WfRow :gap="8">
              <WfImagePlaceholder :width="72" :height="72" :border-radius="8"></WfImagePlaceholder>
              <WfImagePlaceholder :width="72" :height="72" :border-radius="8"></WfImagePlaceholder>
            </WfRow>
          </WfFormField>
          <WfCell title="位置" subtitle="地图选点或用当前位置（用于外链导航）">
            <WfBadge>未选择</WfBadge>
          </WfCell>
          <WfButton id="publish-guard-submit" class="publish-guard__submit" variant="primary" disabled>
            提交发布
          </WfButton>
        </WfColumn>
      </WfColumn>
    </WfMobileShell>
  `,
}))
