/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 发现 · 空状态：全国范围尚无已发布钓点。
 * 引导已登录用户去发布；未登录用户点击「去发布」先进入登录引导（US-01 拦截流程）。
 */
WireframeVue.defineScreen('discover-empty', () => ({
  template: /*html*/ `
    <WfDiscoverShell active-tab="discover">
      <WfColumn
        id="discover-empty-page"
        class="discover-empty-page"
        :gap="16"
        :style="{ padding: '16px' }"
      >
        <WfPageHeader
          id="discover-empty-header"
          class="discover-empty-page__header"
          title="钓点"
          title-id="discover-empty-title"
          subtitle="发现钓点 · 分享钓鱼快乐"
          subtitle-id="discover-empty-subtitle"
        ></WfPageHeader>

        <WfEmptyState
          id="discover-empty-state"
          class="discover-empty-page__state"
          title="还没有钓点"
          description="这里还是一片空白，成为第一个分享好钓点的人吧"
        >
          <template #action>
            <WfButton
              id="discover-empty-publish"
              class="discover-empty-page__publish"
              variant="primary"
              to="publish-placeholder"
            >
              去发布钓点
            </WfButton>
          </template>
        </WfEmptyState>

        <WfText class="discover-empty-page__hint" as="p">
          未登录？点「去发布」会先引导登录，成功后自动回到发布流程
        </WfText>
      </WfColumn>
    </WfDiscoverShell>
  `,
}))
