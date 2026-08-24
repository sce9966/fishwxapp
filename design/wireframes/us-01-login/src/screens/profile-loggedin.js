/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('profile-loggedin', ({ computed, onUnmounted, ref }) => ({
  setup() {
    const logoutConfirm = ref(false)
    const exited = ref(false)
    const exitToast = ref(false)
    let toastTimer = null

    const tabs = computed(() => [
      { label: '发现', to: 'discover-guest' },
      { label: '发布', to: exited.value ? 'publish-guard' : 'publish-return' },
      { label: '我的', to: 'profile-loggedin' },
    ])

    /**
     * 确认退出：切换为已退出视图，写操作入口不可用，发布 Tab 改跳未登录公共页
     */
    function confirmLogout() {
      logoutConfirm.value = false
      exited.value = true
      exitToast.value = true
      toastTimer = setTimeout(() => {
        exitToast.value = false
      }, 2000)
    }

    onUnmounted(() => {
      if (toastTimer) clearTimeout(toastTimer)
    })

    return { tabs, logoutConfirm, exited, exitToast, confirmLogout }
  },
  template: /*html*/ `
    <WfMobileShell class="profile-loggedin__shell" :tabs="tabs" active-id="profile-loggedin">
      <WfColumn id="profile-loggedin-page" class="profile-loggedin__page" :gap="12" :style="{ padding: '16px' }">
        <WfCard v-if="!exited" id="profile-loggedin-identity" class="profile-loggedin__identity">
          <WfRow :gap="12" align-items="center">
            <WfAvatar class="profile-loggedin__avatar" :size="56" label="已登录头像占位"></WfAvatar>
            <WfColumn :gap="4">
              <WfRow :gap="8" align-items="center">
                <WfHeading class="profile-loggedin__nickname" :level="2">钓友_8302</WfHeading>
                <WfBadge>已登录</WfBadge>
              </WfRow>
              <WfText class="profile-loggedin__masked">账号：138****5678</WfText>
            </WfColumn>
          </WfRow>
        </WfCard>
        <WfCard v-else id="profile-loggedin-exited" class="profile-loggedin__exited">
          <WfColumn :gap="8">
            <WfHeading class="profile-loggedin__exited-title" :level="2">已退出登录</WfHeading>
            <WfText class="profile-loggedin__exited-text">退出后发布、我的发布等写操作不可用。再点底部「发布」将进入未登录公共页。</WfText>
            <WfRow :gap="8">
              <WfButton id="profile-loggedin-relogin" class="profile-loggedin__relogin" variant="primary" to="login-phone">重新登录</WfButton>
              <WfButton id="profile-loggedin-back-discover" class="profile-loggedin__back-discover" to="discover-guest">回到发现</WfButton>
            </WfRow>
          </WfColumn>
        </WfCard>
        <WfCell
          id="profile-loggedin-my-spots"
          class="profile-loggedin__my-spots"
          title="我的发布"
          subtitle="查看与管理我发布的钓点"
          value="12"
        ></WfCell>
        <WfCell
          id="profile-loggedin-about"
          class="profile-loggedin__about"
          title="关于钓点"
          subtitle="分享钓点，共享钓鱼快乐"
        ></WfCell>
        <WfBox id="profile-loggedin-logout-bar" class="profile-loggedin__logout-bar">
          <WfButton
            v-if="!exited"
            id="profile-loggedin-logout"
            class="profile-loggedin__logout"
            @click="logoutConfirm = true"
          >
            退出登录
          </WfButton>
        </WfBox>
        <WfConfirmDialog
          id="profile-loggedin-logout-dialog"
          :open="logoutConfirm"
          title="退出登录"
          message="退出后发布等写操作将不可用，确定退出吗？"
          confirm-label="退出"
          cancel-label="取消"
          @confirm="confirmLogout"
          @cancel="logoutConfirm = false"
        ></WfConfirmDialog>
        <WfToast :open="exitToast" label="已退出登录"></WfToast>
      </WfColumn>
    </WfMobileShell>
  `,
}))
