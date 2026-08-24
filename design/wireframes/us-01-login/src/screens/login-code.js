/**
 * @wireframe-skill multi-screen-wireframe@2.1.0
 * 创建基于 v2.1.0
 * 修改基于 v2.1.0
 */
WireframeVue.defineScreen('login-code', ({ computed, onUnmounted, ref }) => ({
  setup() {
    const code = ref('')
    const codeError = ref('')
    const submitting = ref(false)
    const loginSuccess = ref(false)
    const countdown = ref(0)
    const resendToast = ref(false)
    let countdownTimer = null
    let submitTimer = null
    let toastTimer = null

    const resendLabel = computed(() => (countdown.value > 0 ? `重新发送（${countdown.value}s）` : '重新发送'))

    /**
     * 重发验证码：进入 60s 倒计时并提示已发送
     */
    function resend() {
      if (countdown.value > 0) return
      countdown.value = 60
      resendToast.value = true
      countdownTimer = setInterval(() => {
        countdown.value -= 1
        if (countdown.value <= 0) {
          clearInterval(countdownTimer)
          countdownTimer = null
        }
      }, 1000)
      toastTimer = setTimeout(() => {
        resendToast.value = false
      }, 2000)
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

    return { code, codeError, submitting, loginSuccess, resendLabel, resendToast, resend, submit }
  },
  template: /*html*/ `
    <WfColumn id="login-code-page" class="login-code__page" :gap="16" :style="{ padding: '24px 16px' }">
      <WfButton id="login-code-back" class="login-code__back" to="login-phone">更换手机号</WfButton>
      <WfColumn id="login-code-heading" class="login-code__heading" :gap="4">
        <WfHeading id="login-code-title" class="login-code__title" :level="1">输入验证码</WfHeading>
        <WfText class="login-code__sent-to">验证码已发送至 138****5678</WfText>
      </WfColumn>
      <WfFormField
        id="login-code-code-field"
        class="login-code__code-field"
        label="短信验证码"
        for="login-code-code"
        :error="codeError"
      >
        <WfTextInput
          id="login-code-code"
          v-model="code"
          class="login-code__code"
          type="tel"
          maxlength="6"
          placeholder="请输入 6 位验证码"
        ></WfTextInput>
      </WfFormField>
      <WfRow id="login-code-resend-row" class="login-code__resend-row" justify-content="flex-end">
        <WfButton id="login-code-resend" class="login-code__resend" :disabled="false" @click="resend">
          {{ resendLabel }}
        </WfButton>
      </WfRow>
      <WfButton id="login-code-submit" class="login-code__submit" variant="primary" @click="submit">
        登录
      </WfButton>
      <WfText id="login-code-demo-hint" class="login-code__demo-hint">
        演示：输入 123456 模拟登录成功；其他 6 位码模拟错误态；点「重新发送」演示倒计时。
      </WfText>
      <WfColumn v-if="loginSuccess" id="login-code-success" class="login-code__success" :gap="8">
        <WfHeading class="login-code__success-title" :level="2">登录成功</WfHeading>
        <WfText class="login-code__success-text">按来源回流：从发布拦截进入的回到发布流程；从个人区进入的进入个人区。</WfText>
        <WfButton id="login-code-return-publish" class="login-code__return-publish" variant="primary" to="publish-return">
          回到发布（回流演示）
        </WfButton>
        <WfButton id="login-code-return-profile" class="login-code__return-profile" to="profile-loggedin">
          进入个人区
        </WfButton>
      </WfColumn>
      <WfLoadingOverlay :open="submitting" label="登录中"></WfLoadingOverlay>
      <WfToast :open="resendToast" label="验证码已重新发送"></WfToast>
    </WfColumn>
  `,
}))
