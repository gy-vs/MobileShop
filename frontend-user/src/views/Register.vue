<template>
  <div class="register-page">
    <!-- 品牌区域 -->
    <div class="register-header">
      <h1 class="logo">MobileShop</h1>
      <p class="slogan">创建账号，开启品质购物之旅</p>
    </div>
    
    <!-- 表单区域 -->
    <div class="register-form">
      <b-form @submit.prevent="handleRegister">
        <!-- 手机号 -->
        <b-form-group>
          <b-input-group>
            <b-input-group-prepend is-text>
              <i class="bi bi-phone"></i>
            </b-input-group-prepend>
            <b-form-input
              v-model="form.username"
              type="tel"
              placeholder="请输入手机号"
              required
            ></b-form-input>
          </b-input-group>
        </b-form-group>
        
        <!-- 密码 -->
        <b-form-group>
          <b-input-group>
            <b-input-group-prepend is-text>
              <i class="bi bi-lock"></i>
            </b-input-group-prepend>
            <b-form-input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="请输入密码（6-20位）"
              required
            ></b-form-input>
            <b-input-group-append is-text @click="showPassword = !showPassword">
              <i :class="['bi', showPassword ? 'bi-eye' : 'bi-eye-slash']"></i>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
        
        <!-- 确认密码 -->
        <b-form-group>
          <b-input-group>
            <b-input-group-prepend is-text>
              <i class="bi bi-shield-lock"></i>
            </b-input-group-prepend>
            <b-form-input
              v-model="form.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="请再次输入密码"
              required
            ></b-form-input>
            <b-input-group-append is-text @click="showConfirmPassword = !showConfirmPassword">
              <i :class="['bi', showConfirmPassword ? 'bi-eye' : 'bi-eye-slash']"></i>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
        
        <!-- 用户协议 -->
        <div class="agreement">
          <b-form-checkbox v-model="agreed">
            我已阅读并同意
            <a href="javascript:;" @click.stop="showAgreement('user')">《用户协议》</a>
            和
            <a href="javascript:;" @click.stop="showAgreement('privacy')">《隐私政策》</a>
          </b-form-checkbox>
        </div>
        
        <!-- 注册按钮 -->
        <b-button
          type="submit"
          variant="primary"
          block
          :disabled="loading || !agreed"
          class="register-btn"
        >
          <b-spinner v-if="loading" small></b-spinner>
          <span v-else>注 册</span>
        </b-button>
      </b-form>
      
      <!-- 登录链接 -->
      <div class="register-footer">
        <span>已有账号？</span>
        <router-link to="/login">立即登录</router-link>
      </div>
    </div>
    
    <!-- 协议弹窗 -->
    <div v-if="agreementModal.show" class="agreement-modal-mask" @click="closeAgreementModal">
      <div class="agreement-modal" @click.stop>
        <div class="agreement-modal-header">
          <span class="agreement-modal-title">{{ agreementModal.title }}</span>
          <i class="bi bi-x-lg" @click="closeAgreementModal"></i>
        </div>
        <div class="agreement-modal-body">
          <div v-html="agreementModal.content"></div>
        </div>
        <div class="agreement-modal-footer">
          <button class="btn-confirm" @click="closeAgreementModal">我知道了</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'Register',
  data() {
    return {
      form: {
        username: '',
        password: '',
        confirmPassword: ''
      },
      showPassword: false,
      showConfirmPassword: false,
      agreed: false,
      loading: false,
      agreementModal: {
        show: false,
        title: '',
        content: ''
      }
    }
  },
  methods: {
    ...mapActions('user', ['register']),
    
    async handleRegister() {
      // 验证
      if (!this.form.username || !this.form.password) {
        this.showToast('请填写完整信息', 'danger')
        return
      }
      
      if (this.form.password.length < 6) {
        this.showToast('密码长度不能少于6位', 'danger')
        return
      }
      
      if (this.form.password !== this.form.confirmPassword) {
        this.showToast('两次输入的密码不一致', 'danger')
        return
      }
      
      if (!this.agreed) {
        this.showToast('请同意用户协议', 'danger')
        return
      }
      
      this.loading = true
      
      try {
        await this.register({
          username: this.form.username,
          password: this.form.password
        })
        this.showToast('注册成功', 'success')
        
        setTimeout(() => {
          this.$router.replace('/login')
        }, 1000)
      } catch (error) {
        this.showToast(error.message || '注册失败', 'danger')
      } finally {
        this.loading = false
      }
    },
    
    showToast(message, variant) {
      this.$bvToast.toast(message, {
        variant: variant,
        solid: true,
        autoHideDelay: 2000,
        toaster: 'b-toaster-top-center',
        noCloseButton: true
      })
    },
    
    showAgreement(type) {
      if (type === 'user') {
        this.agreementModal.title = '用户协议'
        this.agreementModal.content = `
          <h4>MobileShop 用户服务协议</h4>
          <p><strong>生效日期：2024年1月1日</strong></p>
          
          <h5>一、服务条款的确认</h5>
          <p>欢迎使用 MobileShop 电商平台服务。在使用本平台服务之前，请您仔细阅读本协议的全部内容。您使用本平台服务即表示您同意接受本协议的全部条款。</p>
          
          <h5>二、服务内容</h5>
          <p>MobileShop 平台为用户提供在线购物、订单管理、支付结算等电子商务服务。我们将不断完善服务内容，为您提供更好的购物体验。</p>
          
          <h5>三、用户账号</h5>
          <p>1. 用户应妥善保管账号信息，因账号保管不善造成的损失由用户自行承担。</p>
          <p>2. 用户不得将账号转让、出借给他人使用。</p>
          <p>3. 用户应保证注册信息的真实性和准确性。</p>
          
          <h5>四、用户行为规范</h5>
          <p>1. 遵守国家法律法规，不得从事违法违规活动。</p>
          <p>2. 不得利用平台发布虚假信息或进行欺诈行为。</p>
          <p>3. 尊重其他用户和商家的合法权益。</p>
          
          <h5>五、知识产权</h5>
          <p>本平台的所有内容，包括但不限于文字、图片、音频、视频、软件等，均受知识产权法律保护，未经授权不得使用。</p>
          
          <h5>六、免责声明</h5>
          <p>对于因不可抗力或平台无法控制的原因造成的服务中断或数据丢失，本平台不承担责任。</p>
          
          <h5>七、协议修改</h5>
          <p>本平台有权根据需要修改本协议，修改后的协议将在平台公布后生效。</p>
        `
      } else {
        this.agreementModal.title = '隐私政策'
        this.agreementModal.content = `
          <h4>MobileShop 隐私政策</h4>
          <p><strong>生效日期：2024年1月1日</strong></p>
          
          <h5>一、信息收集</h5>
          <p>我们收集的信息类型包括：</p>
          <p>1. <strong>账户信息</strong>：注册时提供的手机号、密码等。</p>
          <p>2. <strong>订单信息</strong>：收货地址、联系人、联系电话等。</p>
          <p>3. <strong>设备信息</strong>：设备型号、操作系统版本等。</p>
          <p>4. <strong>使用信息</strong>：浏览记录、搜索记录、购买记录等。</p>
          
          <h5>二、信息使用</h5>
          <p>我们使用收集的信息用于：</p>
          <p>1. 提供、维护和改进我们的服务。</p>
          <p>2. 处理您的订单和提供客户服务。</p>
          <p>3. 向您发送服务通知和营销信息（经您同意）。</p>
          <p>4. 保障账户和交易安全。</p>
          
          <h5>三、信息保护</h5>
          <p>我们采取以下措施保护您的信息：</p>
          <p>1. 使用加密技术保护数据传输。</p>
          <p>2. 严格限制有权访问用户信息的人员范围。</p>
          <p>3. 定期进行安全评估和漏洞修复。</p>
          
          <h5>四、信息共享</h5>
          <p>除以下情况外，我们不会向第三方共享您的个人信息：</p>
          <p>1. 经您明确同意。</p>
          <p>2. 法律法规要求。</p>
          <p>3. 为完成交易必须共享给物流公司等服务提供商。</p>
          
          <h5>五、您的权利</h5>
          <p>您有权：</p>
          <p>1. 访问和更正您的个人信息。</p>
          <p>2. 删除您的账户和相关信息。</p>
          <p>3. 撤回授权同意。</p>
          
          <h5>六、联系我们</h5>
          <p>如有任何隐私相关问题，请联系我们的客服。</p>
        `
      }
      this.agreementModal.show = true
    },
    
    closeAgreementModal() {
      this.agreementModal.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background-color: $color-white;
  padding: $space-xl;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.register-header {
  text-align: center;
  margin-bottom: 32px;
}

.logo {
  font-size: 28px;
  font-weight: 700;
  color: $color-black;
  margin-bottom: $space-sm;
}

.slogan {
  font-size: $font-size-sm;
  color: $color-gray;
}

.register-form {
  // 修复 form-group 间距
  ::v-deep .form-group {
    margin-bottom: $space-base;
  }
  
  // 修复 input-group 边框连续性
  ::v-deep .input-group {
    border: 1px solid $color-gray-border;
    border-radius: $radius-sm;
    overflow: hidden;
    background-color: $color-white;
    
    &:focus-within {
      border-color: $color-black;
    }
  }
  
  ::v-deep .input-group-text {
    background-color: $color-white;
    border: none !important;
    padding: 12px 14px;
    
    i {
      color: $color-gray;
      width: 20px;
      text-align: center;
      font-size: 18px;
    }
  }
  
  ::v-deep .form-control {
    border: none !important;
    box-shadow: none !important;
    padding: 12px 14px !important;
    padding-left: 0 !important;
    height: auto;
    min-height: 44px;
    font-size: $font-size-base !important;
    
    &:focus {
      border: none !important;
      box-shadow: none !important;
    }
    
    &::placeholder {
      color: $color-gray-light;
      font-size: $font-size-sm;
    }
  }
  
  ::v-deep .input-group-append .input-group-text {
    cursor: pointer;
    
    &:hover {
      background-color: $color-gray-bg;
    }
  }
}

.agreement {
  margin-top: $space-xs;
  margin-bottom: $space-sm;
  font-size: $font-size-xs;
  color: $color-gray;
  
  a {
    color: $color-black;
    font-weight: 500;
  }
  
  ::v-deep .custom-control {
    min-height: 20px;
    padding-left: 24px;
  }
  
  ::v-deep .custom-control-label {
    font-size: $font-size-xs;
    line-height: 20px;
    
    &::before,
    &::after {
      width: 16px !important;
      height: 16px !important;
      top: 2px !important;
      left: -24px !important;
    }
  }
}

.register-btn {
  height: 48px;
  font-size: $font-size-base;
  font-weight: 500;
  margin-top: $space-md;
}

.register-footer {
  text-align: center;
  margin-top: $space-xl;
  font-size: $font-size-sm;
  color: $color-gray;
  
  a {
    color: $color-black;
    font-weight: 500;
    margin-left: $space-xs;
  }
}

// 协议弹窗
.agreement-modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $space-base;
}

.agreement-modal {
  width: 100%;
  max-width: 400px;
  max-height: 80vh;
  background-color: $color-white;
  border-radius: $radius-lg;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.agreement-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $space-base $space-lg;
  border-bottom: 1px solid $color-gray-border;
  flex-shrink: 0;
  
  .agreement-modal-title {
    font-size: $font-size-lg;
    font-weight: 600;
    color: $color-black;
  }
  
  .bi-x-lg {
    font-size: 18px;
    color: $color-gray;
    cursor: pointer;
    padding: $space-xs;
    margin: -#{$space-xs};
    
    &:hover {
      color: $color-black;
    }
  }
}

.agreement-modal-body {
  flex: 1;
  overflow-y: auto;
  padding: $space-lg;
  font-size: $font-size-sm;
  color: $color-gray-dark;
  line-height: 1.8;
  
  h4 {
    font-size: $font-size-base;
    font-weight: 600;
    color: $color-black;
    margin-bottom: $space-sm;
    text-align: center;
  }
  
  h5 {
    font-size: $font-size-sm;
    font-weight: 600;
    color: $color-black;
    margin-top: $space-base;
    margin-bottom: $space-xs;
  }
  
  p {
    margin-bottom: $space-xs;
  }
  
  strong {
    color: $color-black;
  }
}

.agreement-modal-footer {
  padding: $space-base $space-lg;
  border-top: 1px solid $color-gray-border;
  flex-shrink: 0;
  
  .btn-confirm {
    width: 100%;
    height: 44px;
    background-color: $color-black;
    color: $color-white;
    border: none;
    border-radius: $radius-sm;
    font-size: $font-size-base;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    
    &:active {
      transform: scale(0.98);
      opacity: 0.9;
    }
  }
}
</style>
