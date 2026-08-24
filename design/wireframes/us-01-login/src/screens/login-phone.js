/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('login-phone', ({ onUnmounted, ref }) => ({
  setup() {
    const agreed = ref(false)
    const agreeError = ref('')
    const submitting = ref(false)
    const loginSuccess = ref(false)
    let submitTimer = null

    /**
     * 微信快捷登录：未勾选协议时提示，否则演示加载后登录成功
     */
    function wechatLogin() {
      if (submitting.value) return
      if (!agreed.value) {
        agreeError.value = '请先阅读并勾选用户协议与隐私政策'
        return
      }
      agreeError.value = ''
      submitting.value = true
      submitTimer = setTimeout(() => {
        submitting.value = false
        loginSuccess.value = true
      }, 900)
    }

    onUnmounted(() => {
      if (submitTimer) clearTimeout(submitTimer)
    })

    return { agreed, agreeError, submitting, loginSuccess, wechatLogin }
  },
  template: /*html*/ `
    <WfColumn id="login-phone-page" class="login-phone__page" :gap="16">
      <WfRow id="login-phone-navbar" class="login-phone__navbar" align-items="center" :gap="8">
        <WfButton id="login-phone-back" class="login-phone__back" to="discover-guest">返回</WfButton>
        <WfHeading id="login-phone-nav-title" class="login-phone__nav-title" :level="2">登录</WfHeading>
      </WfRow>
      <WfColumn id="login-phone-body" class="login-phone__body" :gap="16" :style="{ padding: '8px 16px 24px' }">
        <WfColumn id="login-phone-brand" class="login-phone__brand" :gap="8" align-items="center">
          <WfAvatar class="login-phone__logo" :size="64" label="钓点品牌占位"></WfAvatar>
          <WfHeading id="login-phone-title" class="login-phone__title" :level="1">登录钓点</WfHeading>
          <WfText class="login-phone__slogan">分享钓点，共享钓鱼快乐</WfText>
        </WfColumn>
        <WfButton id="login-phone-wechat" class="login-phone__wechat" variant="primary" @click="wechatLogin">
          微信快捷登录
        </WfButton>
        <WfColumn :gap="4">
          <WfCheckbox id="login-phone-agreement" v-model="agreed" class="login-phone__agreement" label="我已阅读并同意《用户协议》与《隐私政策》"></WfCheckbox>
          <WfText v-if="agreeError" id="login-phone-agree-error" class="login-phone__agree-error" role="alert">{{ agreeError }}</WfText>
        </WfColumn>
        <WfText id="login-phone-note" class="login-phone__note">
          未登录也可浏览发现与详情；登录仅用于发布等写操作。演示：勾选协议后点击登录可见加载态与成功回流。
        </WfText>
        <WfColumn v-if="loginSuccess" id="login-phone-success" class="login-phone__success" :gap="8">
          <WfHeading class="login-phone__success-title" :level="2">登录成功</WfHeading>
          <WfText class="login-phone__success-text">按来源回流：从发布拦截进入的回到发布流程；从个人区进入的进入个人区。</WfText>
          <WfButton id="login-phone-return-publish" class="login-phone__return-publish" variant="primary" to="publish-return">
            回到发布（回流演示）
          </WfButton>
          <WfButton id="login-phone-return-profile" class="login-phone__return-profile" to="profile-loggedin">
            进入个人区
          </WfButton>
        </WfColumn>
      </WfColumn>
      <WfLoadingOverlay :open="submitting" label="登录中"></WfLoadingOverlay>
    </WfColumn>
  `,
}))
