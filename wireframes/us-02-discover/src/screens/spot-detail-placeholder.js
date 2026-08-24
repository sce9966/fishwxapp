/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 钓点详情占位屏：仅用于验证「列表卡片 → 详情」页面流。
 * 详情线框（图集、外链导航、海报分享等）由 AIL-103 / US-04 交付，本屏不做设计。
 */
WireframeVue.defineScreen('spot-detail-placeholder', () => ({
  template: /*html*/ `
    <WfColumn
      id="spot-detail-placeholder-page"
      class="spot-detail-placeholder-page"
      :gap="16"
      :style="{ padding: '24px' }"
    >
      <WfHeading
        id="spot-detail-placeholder-title"
        class="spot-detail-placeholder-page__title"
        :level="1"
      >
        钓点详情
      </WfHeading>
      <WfText class="spot-detail-placeholder-page__note" as="p">
        占位屏：详情线框由 US-04（AIL-103）交付。访客与登录用户均可查看详情。
      </WfText>
      <WfButton
        id="spot-detail-placeholder-back"
        class="spot-detail-placeholder-page__back"
        to="discover"
      >
        返回发现列表
      </WfButton>
    </WfColumn>
  `,
}))
