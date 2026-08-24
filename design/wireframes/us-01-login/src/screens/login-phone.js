/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('login-phone', ({ computed, onUnmounted, ref }) => ({
  setup() {
    const phone = ref('')
    const agreed = ref(false)
    const code = ref('')
    const codeSent = ref(false)
    const codeError = ref('')
    const submitting = ref(false)
    const loginSuccess = ref(false)
    const countdown = ref(0)
    const codeToast = ref(false)
    let countdownTimer = null
    let submitTimer = null
    let toastTimer = null

    const phoneError = computed(() => {
      if (phone.value === '') return ''
      if (!/^1\d{10}$/.test(phone.value)) return '手机号格式不正确，请输入 11 位手机号'
      return ''
    })
    const phoneHint = computed(() => (phone.value === '' ? '空态：请输入 11 位手机号' : ''))
    const resendLabel = computed(() => (countdown.value > 0 ? `重新发送（${countdown.value}s）` : '重新发送'))

    /**
     * 启动 60s 重发倒计时并提示验证码已发送
     */
    function startCountdown() {
      countdown.value = 60
      codeToast.value = true
      countdownTimer = setInterval(() => {
        countdown.value -= 1
        if (countdown.value <= 0) {
          clearInterval(countdownTimer)
          countdownTimer = null
        }
      }, 1000)
      toastTimer = setTimeout(() => {
        codeToast.value = false
      }, 2000)
    }

    /**
     * 获取验证码：校验手机号与协议后展开验证码区
     */
    function sendCode() {
      if (phone.value === '' || phoneError.value !== '') {
        codeError.value = ''
        return
      }
      if (!agreed.value) return
      codeSent.value = true
      if (countdown.value === 0) startCountdown()
    }

    /**
     * 重发验证码：倒计时进行中不可重复发送
     */
    function resend() {
      if (countdown.value > 0) return
      startCountdown()
    }

    /**
     * 提交登录：演示加载态、错误态与成功回流（演示正确码 123456）
     */
    function submit() {
      if (submitting.value) return
      if (code.value.length !== 6) {
        codeError.value = '请输入 6 位短信验证码'
        return
      }
      codeError.value = ''
      submitting.value = true
      submitTimer = setTimeout(() => {
        submitting.value = false
        if (code.value === '123456') {
          loginSuccess.value = true
        } else {
          codeError.value = '验证码错误或已过期，请重新输入（演示正确码：123456）'
        }
      }, 900)
    }

    onUnmounted(() => {
      if (countdownTimer) clearInterval(countdownTimer)
      if (submitTimer) clearTimeout(submitTimer)
      if (toastTimer) clearTimeout(toastTimer)
    })

    return {
      phone, agreed, code, codeSent, codeError, submitting, loginSuccess,
      phoneError, phoneHint, resendLabel, codeToast,
      sendCode, resend, submit,
    }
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
        </WfColumn>
        <WfButton id="login-phone-send-code" class="login-phone__send-code" variant="primary" @click="sendCode">
          获取验证码
        </WfButton>
        <WfColumn v-if="codeSent" id="login-phone-code-section" class="login-phone__code-section" :gap="12">
          <WfText id="login-phone-sent-to" class="login-phone__sent-to">验证码已发送至 {{ phone }}</WfText>
          <WfFormField
            id="login-phone-code-field"
            class="login-phone__code-field"
            label="短信验证码"
            for="login-phone-code"
            :error="codeError"
          >
            <WfTextInput
              id="login-phone-code"
              v-model="code"
              class="login-phone__code"
              type="tel"
              maxlength="6"
              placeholder="请输入 6 位验证码"
            ></WfTextInput>
          </WfFormField>
          <WfRow id="login-phone-resend-row" class="login-phone__resend-row" justify-content="flex-end">
            <WfButton id="login-phone-resend" class="login-phone__resend" @click="resend">
              {{ resendLabel }}
            </WfButton>
          </WfRow>
          <WfButton id="login-phone-submit" class="login-phone__submit" variant="primary" @click="submit">
            登录
          </WfButton>
        </WfColumn>
        <WfText id="login-phone-note" class="login-phone__note">
          未登录也可浏览发现与详情；登录仅用于发布等写操作。演示：输入非法手机号可见错误态；输入 123456 模拟登录成功。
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
      <WfToast :open="codeToast" label="验证码已发送"></WfToast>
    </WfColumn>
  `,
}))
