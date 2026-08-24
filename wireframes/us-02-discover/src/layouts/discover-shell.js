/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 全局底部导航外壳：发现 / 发布 / 我的。
 * 信息架构与 US-01（AIL-93）、US-03（AIL-95）对齐，全应用唯一一套底栏；
 * 「发现」为默认首页（entry），选中态由当前 screen id 决定。
 * computed / useScreenId 必须从 defineComponent 的 factory 参数取得，不可从 WireframeVue 顶层解构。
 */
(function defineDiscoverShell({ defineComponent }) {
  defineComponent('WfDiscoverShell', ({ useScreenId, computed }) => ({
    props: {
      /**
       * 强制选中的 Tab（传 tab 的 to 值）。
       * 状态屏（空/加载/失败）属于「发现」页，应传 active-tab="discover"；
       * 缺省时按当前 screen id 匹配。
       */
      activeTab: { type: String, default: '' },
    },
    setup(props) {
      const screenId = useScreenId()
      return {
        activeId: computed(() => props.activeTab || screenId),
        tabs: [
          { label: '发现', to: 'discover' },
          { label: '发布', to: 'publish-placeholder' },
          { label: '我的', to: 'profile-placeholder' },
        ],
      }
    },
    template: /*html*/ `
      <WfMobileShell :tabs="tabs" :active-id="activeId">
        <slot></slot>
      </WfMobileShell>
    `,
  }))
})(window.WireframeVue)
