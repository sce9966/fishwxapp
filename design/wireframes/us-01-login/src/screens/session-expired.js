/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('session-expired', () => ({
  template: /*html*/ `
    <WfColumn id="session-expired-page" class="session-expired__page" :gap="16" :style="{ padding: '24px 16px' }">
      <WfColumn id="session-expired-heading" class="session-expired__heading" :gap="8" align-items="center">
        <WfAvatar class="session-expired__icon" :size="64" label="会话过期图标占位"></WfAvatar>
        <WfHeading id="session-expired-title" class="session-expired__title" :level="1">登录已过期</WfHeading>
        <WfText class="session-expired__description">
          你的登录状态已失效。发布、编辑、删除等写操作暂不可用，浏览发现与详情不受影响。
        </WfText>
      </WfColumn>
      <WfCard id="session-expired-blocked" class="session-expired__blocked">
        <WfColumn :gap="8">
          <WfHeading class="session-expired__blocked-title" :level="3">被拦截的操作</WfHeading>
          <WfText class="session-expired__blocked-text">提交发布「青龙湖东岸浅滩」</WfText>
          <WfButton id="session-expired-disabled-submit" class="session-expired__disabled-submit" variant="primary" disabled>
            提交发布（不可用）
          </WfButton>
          <WfText class="session-expired__blocked-hint">重新登录后将自动回到该操作，已填内容保留</WfText>
        </WfColumn>
      </WfCard>
      <WfButton id="session-expired-relogin" class="session-expired__relogin" variant="primary" to="login-phone">
        重新登录
      </WfButton>
      <WfButton id="session-expired-back" class="session-expired__back" to="discover-guest">
        返回发现
      </WfButton>
    </WfColumn>
  `,
}))
