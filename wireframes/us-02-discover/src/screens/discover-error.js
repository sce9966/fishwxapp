/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */

/**
 * 发现 · 失败可重试：列表加载失败时展示原因与重试按钮。
 * 点击重试给出加载反馈（禁止无提示白屏）；演示中重试后提示已重新请求。
 */
WireframeVue.defineScreen('discover-error', ({ ref, onUnmounted }) => ({
  setup() {
    const retrying = ref(false)
    const retried = ref(false)
    let toastTimer = null

    /**
     * 触发重试：展示加载遮罩，结束后给出结果反馈。
     */
    function retry() {
      retrying.value = true
      retried.value = false
      toastTimer = setTimeout(() => {
        retrying.value = false
        retried.value = true
      }, 1200)
    }

    onUnmounted(() => {
      if (toastTimer) clearTimeout(toastTimer)
    })

    return { retrying, retried, retry }
  },
  template: /*html*/ `
    <WfDiscoverShell active-tab="discover">
      <WfColumn
        id="discover-error-page"
        class="discover-error-page"
        :gap="16"
        :style="{ padding: '16px' }"
      >
        <WfPageHeader
          id="discover-error-header"
          class="discover-error-page__header"
          title="钓点"
          title-id="discover-error-title"
          subtitle="发现钓点 · 分享钓鱼快乐"
          subtitle-id="discover-error-subtitle"
        ></WfPageHeader>

        <WfColumn
          id="discover-error-body"
          class="discover-error-page__body"
          :gap="12"
          align-items="center"
        >
          <WfHeading class="discover-error-page__title" :level="2">
            加载失败
          </WfHeading>
          <WfText class="discover-error-page__reason" as="p">
            网络似乎不太稳定，钓点列表没能加载出来
          </WfText>
          <WfButton
            id="discover-error-retry"
            class="discover-error-page__retry"
            variant="primary"
            @click="retry"
          >
            重新加载
          </WfButton>
        </WfColumn>

        <WfLoadingOverlay :open="retrying" label="正在重新加载"></WfLoadingOverlay>
        <WfToast :open="retried" label="已重新请求，恢复后自动展示列表"></WfToast>
      </WfColumn>
    </WfDiscoverShell>
  `,
}))
