/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 发布占位屏：底栏「发布」入口。
 * 未登录先引导登录（US-01），登录后进入发布表单（US-03，AIL-107 交付），本屏不做设计。
 */
WireframeVue.defineScreen('publish-placeholder', () => ({
  template: /*html*/ `
    <WfDiscoverShell>
      <WfColumn
        id="publish-placeholder-page"
        class="publish-placeholder-page"
        :gap="16"
        :style="{ padding: '24px' }"
      >
        <WfHeading
          id="publish-placeholder-title"
          class="publish-placeholder-page__title"
          :level="1"
        >
          发布钓点
        </WfHeading>
        <WfText class="publish-placeholder-page__note" as="p">
          占位屏：发布表单线框由 US-03（AIL-107）交付。未登录用户点击「发布」会先引导登录，成功后回到发布流程。
        </WfText>
        <WfButton
          id="publish-placeholder-back"
          class="publish-placeholder-page__back"
          to="discover"
        >
          返回发现列表
        </WfButton>
      </WfColumn>
    </WfDiscoverShell>
  `,
}))
