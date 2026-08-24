/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('login-phone', ({ computed, ref }) => ({
  setup() {
    const phone = ref('')
    const agreed = ref(false)
    const phoneError = computed(() => {
      if (phone.value === '') return ''
      if (!/^1\d{10}$/.test(phone.value)) return '手机号格式不正确，请输入 11 位手机号'
      return ''
    })
    const phoneHint = computed(() => (phone.value === '' ? '空态：请输入 11 位手机号' : ''))
    const agreementError = computed(() => {
      if (phone.value !== '' && phoneError.value === '' && !agreed.value) {
        return '请先阅读并勾选用户协议与隐私政策'
      }
      return ''
    })
    return { phone, agreed, phoneError, phoneHint, agreementError }
  },
  template: /*html*/ `
    <WfColumn id="login-phone-page" class="login-phone__page" :gap="16" :style="{ padding: '24px 16px' }">
      <WfButton id="login-phone-back" class="login-phone__back" to="discover-guest">返回发现</WfButton>
      <WfColumn id="login-phone-brand" class="login-phone__brand" :gap="8" align-items="center">
        <WfAvatar class="login-phone__logo" :size="64" label="钓点品牌占位"></WfAvatar>
        <WfHeading id="login-phone-title" class="login-phone__title" :level="1">登录钓点</WfHeading>
        <WfText class="login-phone__slogan">分享钓点，共享钓鱼快乐</WfText>
      </WfColumn>
      <WfFormField
        id="login-phone-phone-field"
        class="login-phone__phone-field"
        label="手机号"
        for="login-phone-phone"
        :hint="phoneHint"
        :error="phoneError"
      >
        <WfTextInput
          id="login-phone-phone"
          v-model="phone"
          class="login-phone__phone"
          type="tel"
          maxlength="11"
          placeholder="请输入 11 位手机号"
        ></WfTextInput>
      </WfFormField>
      <WfColumn :gap="4">
        <WfCheckbox id="login-phone-agreement" v-model="agreed" class="login-phone__agreement" label="我已阅读并同意《用户协议》与《隐私政策》"></WfCheckbox>
        <WfText v-if="agreementError" class="login-phone__agreement-error" role="alert">{{ agreementError }}</WfText>
      </WfColumn>
      <WfButton id="login-phone-next" class="login-phone__next" variant="primary" to="login-code">
        获取验证码
      </WfButton>
      <WfText id="login-phone-note" class="login-phone__note">
        未登录也可浏览发现与详情；登录仅用于发布等写操作。演示：输入非法手机号可见错误态。
      </WfText>
    </WfColumn>
  `,
}))
