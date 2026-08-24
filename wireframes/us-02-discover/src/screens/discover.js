/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 发现列表（默认首页，路由 / 或 /discover）。
 * 按发布时间倒序展示已发布钓点；下架/删除内容不出现；访客无需登录可浏览。
 */
WireframeVue.defineScreen('discover', ({ ref }) => ({
  setup() {
    const spots = ref([
      {
        id: 'spot-001',
        name: '青龙湖东岸浅滩',
        summary: '近岸水草带，早晚口好，鲫鱼、鲤鱼为主，停车方便。',
        locationText: '青龙湖公园东门内 300 米',
        publishedAt: '2 小时前',
        tags: ['湖泊', '鲫鱼'],
      },
      {
        id: 'spot-002',
        name: '运河老桥湾',
        summary: '桥墩背流缓水区，夜钓黄颡不错，注意避让游船。',
        locationText: '运河西路老桥北侧',
        publishedAt: '昨天 21:08',
        tags: ['河流', '夜钓'],
      },
      {
        id: 'spot-003',
        name: '白沙水库北汊',
        summary: '库汊深水区，适合打重窝守大物，需步行 10 分钟下坝。',
        locationText: '白沙水库北坝头',
        publishedAt: '3 天前',
        tags: ['水库'],
      },
      {
        id: 'spot-004',
        name: '城南野塘',
        summary: '免费野塘，密度一般但几乎没人抢位，适合练手。',
        locationText: '城南环线外废弃砖厂旁',
        publishedAt: '上周',
        tags: ['野塘', '免费'],
      },
      {
        id: 'spot-005',
        name: '镜湖栈道口',
        summary: '栈道边浅滩，白条、小鲫多，适合亲子体验。',
        locationText: '镜湖公园西栈道入口',
        publishedAt: '上周',
        tags: ['湖泊', '亲子'],
      },
    ])
    return { spots }
  },
  template: /*html*/ `
    <WfDiscoverShell>
      <WfColumn
        id="discover-page"
        class="discover-page"
        :gap="12"
        :style="{ padding: '16px' }"
      >
        <WfPageHeader
          id="discover-header"
          class="discover-page__header"
          title="钓点"
          title-id="discover-title"
          subtitle="发现钓点 · 分享钓鱼快乐"
          subtitle-id="discover-subtitle"
        ></WfPageHeader>

        <WfText class="discover-page__guest-hint" as="p">
          游客模式：无需登录即可浏览；发布需登录（见「我的」）
        </WfText>

        <WfColumn id="discover-list" class="discover-page__list" :gap="12">
          <WfCard
            v-for="spot in spots"
            :key="spot.id"
            :data-wf-key="spot.id"
            class="discover-page__card"
            to="spot-detail-placeholder"
          >
            <WfColumn :gap="8">
              <WfImagePlaceholder
                class="discover-page__card-cover"
                height="140"
                border-radius="8"
              ></WfImagePlaceholder>
              <WfRow justify-content="space-between" align-items="center">
                <WfHeading class="discover-page__card-name" :level="3">
                  {{ spot.name }}
                </WfHeading>
                <WfText class="discover-page__card-time" as="span">
                  {{ spot.publishedAt }}
                </WfText>
              </WfRow>
              <WfText class="discover-page__card-summary" as="p">
                {{ spot.summary }}
              </WfText>
              <WfText class="discover-page__card-address" as="p">
                {{ spot.locationText }}
              </WfText>
              <WfRow class="discover-page__card-tags" :gap="8">
                <WfBadge
                  v-for="tag in spot.tags"
                  :key="tag"
                  :data-wf-key="tag"
                  class="discover-page__card-tag"
                >
                  {{ tag }}
                </WfBadge>
              </WfRow>
            </WfColumn>
          </WfCard>
        </WfColumn>
      </WfColumn>
    </WfDiscoverShell>
  `,
}))
