<template>
  <div class="login-page">
    <div class="login-header">
      <h1 class="logo">MobileShop</h1>
      <p class="slogan">精选好物 品质生活</p>
    </div>
    
    <div class="login-form">
      <b-form @submit.prevent="handleLogin">
        <b-form-group>
          <b-input-group>
            <b-input-group-prepend is-text>
              <i class="bi bi-phone"></i>
            </b-input-group-prepend>
            <b-form-input
              v-model="form.username"
              type="text"
              placeholder="请输入手机号"
              required
            ></b-form-input>
          </b-input-group>
        </b-form-group>
        
        <b-form-group>
          <b-input-group>
            <b-input-group-prepend is-text>
              <i class="bi bi-lock"></i>
            </b-input-group-prepend>
            <b-form-input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="请输入密码"
              required
            ></b-form-input>
            <b-input-group-append is-text @click="showPassword = !showPassword">
              <i :class="['bi', showPassword ? 'bi-eye' : 'bi-eye-slash']"></i>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
        
        <b-button
          type="submit"
          variant="primary"
          block
          :disabled="loading"
          class="login-btn"
        >
          <b-spinner v-if="loading" small></b-spinner>
          <span v-else>登 录</span>
        </b-button>
      </b-form>
      
      <div class="login-footer">
        <span>还没有账号？</span>
        <router-link to="/register">立即注册</router-link>
      </div>
    </div>
    
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'Login',
  data() {
    return {
      form: {
        username: '',
        password: ''
      },
      showPassword: false,
      loading: false
    }
  },
  methods: {
    ...mapActions('user', ['login']),
    
    async handleLogin() {
      if (!this.form.username || !this.form.password) {
        this.showToast('请填写完整信息', 'danger')
        return
      }
      
      this.loading = true
      
      try {
        await this.login(this.form)
        this.showToast('登录成功', 'success')
        
        // 跳转到之前的页面或首页
        const redirect = this.$route.query.redirect || '/'
        setTimeout(() => {
          this.$router.replace(redirect)
        }, 500)
      } catch (error) {
        this.showToast(error.message || '登录失败', 'danger')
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
    }
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background-color: $color-white;
  padding: $space-xl;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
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

.login-form {
  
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
    padding: 12px 14px; // 增加padding确保高度
    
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
    min-height: 44px; // 移动端最小触摸高度
    font-size: $font-size-base !important; // 16px - 输入框推荐字号
    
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

.login-btn {
  height: 48px; // 主要登录按钮稍大
  font-size: $font-size-base; // 16px
  font-weight: 500;
  margin-top: $space-lg;
}

.login-footer {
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
</style>
