/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 发现 · 加载态：首屏或下拉刷新时的骨架屏。
 * 骨架块模拟卡片结构（封面 + 名称 + 摘要），底栏保持可操作。
 */
WireframeVue.defineScreen('discover-loading', ({ ref }) => ({
  setup() {
    const skeletons = ref([
      { id: 'skeleton-1' },
      { id: 'skeleton-2' },
      { id: 'skeleton-3' },
    ])
    return { skeletons }
  },
  template: /*html*/ `
    <WfDiscoverShell active-tab="discover">
      <WfColumn
        id="discover-loading-page"
        class="discover-loading-page"
        :gap="12"
        :style="{ padding: '16px' }"
      >
        <WfPageHeader
          id="discover-loading-header"
          class="discover-loading-page__header"
          title="钓点"
          title-id="discover-loading-title"
          subtitle="发现钓点 · 分享钓鱼快乐"
          subtitle-id="discover-loading-subtitle"
        ></WfPageHeader>

        <WfColumn id="discover-loading-list" class="discover-loading-page__list" :gap="12">
          <WfCard
            v-for="item in skeletons"
            :key="item.id"
            :data-wf-key="item.id"
            class="discover-loading-page__card"
          >
            <WfColumn :gap="8">
              <WfImagePlaceholder
                class="discover-loading-page__card-cover"
                height="140"
                border-radius="8"
              ></WfImagePlaceholder>
              <div class="discover-loading-page__bar discover-loading-page__bar--title"></div>
              <div class="discover-loading-page__bar discover-loading-page__bar--line"></div>
              <div class="discover-loading-page__bar discover-loading-page__bar--short"></div>
            </WfColumn>
          </WfCard>
        </WfColumn>

        <WfText class="discover-loading-page__hint" as="p">
          正在加载钓点列表…
        </WfText>
      </WfColumn>
    </WfDiscoverShell>
  `,
}))
