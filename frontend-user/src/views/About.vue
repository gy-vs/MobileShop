<template>
  <div class="about-page">
    <!-- 导航栏 -->
    <NavBar title="关于我们" :show-back="true" />
    
    <div class="about-content">
      <!-- Logo 区域 -->
      <div class="brand-section">
        <div class="brand-logo">
          <i class="bi bi-shop"></i>
        </div>
        <div class="brand-name">MobileShop</div>
        <div class="brand-slogan">精选好物 · 品质生活</div>
        <div class="brand-version">Version 1.0.0</div>
      </div>
      
      <!-- 介绍区域 -->
      <div class="intro-section">
        <div class="intro-card">
          <div class="intro-title">
            <i class="bi bi-info-circle"></i>
            <span>关于 MobileShop</span>
          </div>
          <div class="intro-content">
            <p>MobileShop 是一款专注于为用户提供优质购物体验的移动电商平台。我们精心挑选来自全球的优质商品，致力于为每一位用户带来高品质、高性价比的购物选择。</p>
            <p>我们的使命是让购物变得更简单、更愉快，让每一位用户都能找到心仪的商品。</p>
          </div>
        </div>
        
        <div class="intro-card">
          <div class="intro-title">
            <i class="bi bi-star"></i>
            <span>我们的特色</span>
          </div>
          <div class="feature-list">
            <div class="feature-item">
              <div class="feature-icon">
                <i class="bi bi-shield-check"></i>
              </div>
              <div class="feature-info">
                <div class="feature-name">正品保障</div>
                <div class="feature-desc">100%正品，假一赔十</div>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">
                <i class="bi bi-truck"></i>
              </div>
              <div class="feature-info">
                <div class="feature-name">极速配送</div>
                <div class="feature-desc">全国包邮，次日达</div>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">
                <i class="bi bi-arrow-repeat"></i>
              </div>
              <div class="feature-info">
                <div class="feature-name">无忧退换</div>
                <div class="feature-desc">7天无理由退换货</div>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">
                <i class="bi bi-headset"></i>
              </div>
              <div class="feature-info">
                <div class="feature-name">贴心服务</div>
                <div class="feature-desc">7x24小时在线客服</div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="intro-card">
          <div class="intro-title">
            <i class="bi bi-telephone"></i>
            <span>联系我们</span>
          </div>
          <div class="contact-list">
            <div class="contact-item" @click="handleCall">
              <span class="contact-label">客服热线</span>
              <span class="contact-value">400-888-8888</span>
              <i class="bi bi-chevron-right"></i>
            </div>
            <div class="contact-item" @click="handleEmail">
              <span class="contact-label">商务邮箱</span>
              <span class="contact-value">contact@mobileshop.com</span>
              <i class="bi bi-chevron-right"></i>
            </div>
            <div class="contact-item">
              <span class="contact-label">工作时间</span>
              <span class="contact-value">周一至周日 9:00-21:00</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 底部声明 -->
      <div class="footer-section">
        <p>Copyright © 2024 MobileShop</p>
        <p>All Rights Reserved</p>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'

export default {
  name: 'About',
  components: {
    NavBar
  },
  methods: {
    handleCall() {
      this.showToast('客服热线: 400-888-8888')
    },
    
    handleEmail() {
      this.showToast('商务邮箱: contact@mobileshop.com')
    },
    
    showToast(message) {
      this.$bvToast.toast(message, {
        variant: 'info',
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
.about-page {
  min-height: 100vh;
  background-color: $color-gray-50;
}

.about-content {
  padding: $space-base;
  padding-top: #{$navbar-height + $space-base};
  padding-bottom: $space-xxl;
}

// 品牌区域
.brand-section {
  text-align: center;
  padding: $space-xxl $space-base;
  background-color: $color-white;
  border-radius: $radius-lg;
  margin-bottom: $space-base;
  box-shadow: $shadow-sm;
}

.brand-logo {
  width: 80px;
  height: 80px;
  background: $gradient-primary;
  border-radius: $radius-xl;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto $space-lg;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  
  i {
    font-size: 40px;
    color: $color-white;
  }
}

.brand-name {
  font-size: $font-size-xxl;
  font-weight: $font-weight-bold;
  color: $color-gray-900;
  margin-bottom: $space-sm;
}

.brand-slogan {
  font-size: $font-size-sm;
  color: $color-gray-500;
  margin-bottom: $space-md;
}

.brand-version {
  font-size: $font-size-xs;
  color: $color-gray-400;
}

// 介绍区域
.intro-section {
  display: flex;
  flex-direction: column;
  gap: $space-base;
}

.intro-card {
  background-color: $color-white;
  border-radius: $radius-lg;
  padding: $space-lg;
  box-shadow: $shadow-sm;
}

.intro-title {
  display: flex;
  align-items: center;
  gap: $space-sm;
  margin-bottom: $space-base;
  padding-bottom: $space-md;
  border-bottom: 1px solid $color-gray-100;
  
  i {
    font-size: 20px;
    color: $color-gray-700;
  }
  
  span {
    font-size: $font-size-base;
    font-weight: $font-weight-semibold;
    color: $color-gray-900;
  }
}

.intro-content {
  p {
    font-size: $font-size-sm;
    color: $color-gray-600;
    line-height: 1.8;
    margin-bottom: $space-md;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}

// 特色列表
.feature-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $space-base;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: $space-md;
}

.feature-icon {
  width: 44px;
  height: 44px;
  background-color: $color-gray-100;
  border-radius: $radius-md;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  i {
    font-size: 20px;
    color: $color-gray-700;
  }
}

.feature-info {
  flex: 1;
  min-width: 0;
}

.feature-name {
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  color: $color-gray-900;
  margin-bottom: 2px;
}

.feature-desc {
  font-size: $font-size-xs;
  color: $color-gray-500;
}

// 联系列表
.contact-list {
  display: flex;
  flex-direction: column;
}

.contact-item {
  display: flex;
  align-items: center;
  padding: $space-md 0;
  border-bottom: 1px solid $color-gray-100;
  
  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  
  &:first-child {
    padding-top: 0;
  }
}

.contact-label {
  font-size: $font-size-sm;
  color: $color-gray-600;
  width: 80px;
  flex-shrink: 0;
}

.contact-value {
  flex: 1;
  font-size: $font-size-sm;
  color: $color-gray-900;
}

.contact-item .bi-chevron-right {
  font-size: 14px;
  color: $color-gray-400;
}

// 底部声明
.footer-section {
  text-align: center;
  padding: $space-xxl 0 $space-base;
  
  p {
    font-size: $font-size-xs;
    color: $color-gray-400;
    margin-bottom: $space-xs;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>
