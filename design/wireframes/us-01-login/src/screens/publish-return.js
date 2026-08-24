/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('publish-return', ({ onMounted, onUnmounted, ref }) => ({
  setup() {
    const tabs = [
      { label: '发现', to: 'discover-guest' },
      { label: '发布', to: 'publish-return' },
      { label: '我的', to: 'profile-loggedin' },
    ]
    const welcomeToast = ref(false)
    const name = ref('青龙湖东岸浅滩')
    const description = ref('东岸浅滩水深约 1.5 米，清晨鲫鱼口好，公园东门有停车场。')
    const submitting = ref(false)
    const doneToast = ref(false)
    let welcomeTimer = null
    let submitTimer = null
    let doneTimer = null

    /**
     * 模拟提交发布：加载后提示成功
     */
    function submit() {
      if (submitting.value) return
      submitting.value = true
      submitTimer = setTimeout(() => {
        submitting.value = false
        doneToast.value = true
        doneTimer = setTimeout(() => {
          doneToast.value = false
        }, 2000)
      }, 900)
    }

    onMounted(() => {
      welcomeToast.value = true
      welcomeTimer = setTimeout(() => {
        welcomeToast.value = false
      }, 2500)
    })

    onUnmounted(() => {
      if (welcomeTimer) clearTimeout(welcomeTimer)
      if (submitTimer) clearTimeout(submitTimer)
      if (doneTimer) clearTimeout(doneTimer)
    })

    return { tabs, welcomeToast, name, description, submitting, doneToast, submit }
  },
  template: /*html*/ `
    <WfMobileShell class="publish-return__shell" :tabs="tabs" active-id="publish-return">
      <WfColumn id="publish-return-page" class="publish-return__page" :gap="12" :style="{ padding: '16px' }">
        <WfPageHeader
          id="publish-return-header"
          class="publish-return__header"
          title="发布钓点"
          title-id="publish-return-title"
          subtitle="登录成功，已回到发布流程，已填内容保留"
          subtitle-id="publish-return-subtitle"
        ></WfPageHeader>
        <WfFormField label="名称" for="publish-return-name">
          <WfTextInput id="publish-return-name" v-model="name" placeholder="例如：青龙湖东岸浅滩"></WfTextInput>
        </WfFormField>
        <WfFormField label="描述" for="publish-return-desc" hint="不少于 10 字">
          <WfTextArea id="publish-return-desc" v-model="description" placeholder="鱼情、水深、停车等信息"></WfTextArea>
        </WfFormField>
        <WfFormField label="图片（至少 1 张）">
          <WfRow :gap="8">
            <WfImagePlaceholder :width="72" :height="72" :border-radius="8"></WfImagePlaceholder>
            <WfImagePlaceholder :width="72" :height="72" :border-radius="8"></WfImagePlaceholder>
            <WfImagePlaceholder :width="72" :height="72" :border-radius="8"></WfImagePlaceholder>
          </WfRow>
        </WfFormField>
        <WfCell id="publish-return-location" class="publish-return__location" title="位置" subtitle="已选：青龙湖公园东门内 200 米">
          <WfBadge>已选点</WfBadge>
        </WfCell>
        <WfButton id="publish-return-submit" class="publish-return__submit" variant="primary" @click="submit">
          提交发布
        </WfButton>
        <WfCell
          id="publish-return-expire-demo"
          class="publish-return__expire-demo"
          title="模拟会话过期"
          subtitle="演示提交时会话失效的拦截提示"
          to="session-expired"
        ></WfCell>
        <WfLoadingOverlay :open="submitting" label="发布中"></WfLoadingOverlay>
        <WfToast :open="welcomeToast" label="登录成功，已回到发布"></WfToast>
        <WfToast :open="doneToast" label="已发布（演示）"></WfToast>
      </WfColumn>
    </WfMobileShell>
  `,
}))
