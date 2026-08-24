/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 我的占位屏：底栏「我的」入口。
 * 登录入口、已登录标识（昵称/账号掩码）与退出由 AIL-99 / US-01 交付，本屏不做设计。
 */
WireframeVue.defineScreen('profile-placeholder', () => ({
  template: /*html*/ `
    <WfDiscoverShell>
      <WfColumn
        id="profile-placeholder-page"
        class="profile-placeholder-page"
        :gap="16"
        :style="{ padding: '24px' }"
      >
        <WfHeading
          id="profile-placeholder-title"
          class="profile-placeholder-page__title"
          :level="1"
        >
          我的
        </WfHeading>
        <WfText class="profile-placeholder-page__note" as="p">
          占位屏：登录入口、已登录标识与退出由 US-01（AIL-99）交付。
        </WfText>
        <WfButton
          id="profile-placeholder-back"
          class="profile-placeholder-page__back"
          to="discover"
        >
          返回发现列表
        </WfButton>
      </WfColumn>
    </WfDiscoverShell>
  `,
}))
