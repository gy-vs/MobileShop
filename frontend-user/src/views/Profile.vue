<template>
  <div class="profile-page">
    <!-- 用户信息卡片 -->
    <div class="user-card">
      <div class="user-info" @click="handleUserClick">
        <div class="user-avatar">
          <i v-if="!isLoggedIn" class="bi bi-person"></i>
          <span v-else class="avatar-text">{{ avatarText }}</span>
        </div>
        <div class="user-detail">
          <div class="user-name">{{ isLoggedIn ? nickname : '点击登录' }}</div>
          <div class="user-desc">{{ isLoggedIn ? '欢迎来到 MobileShop' : '登录享受更多优惠' }}</div>
        </div>
      </div>
    </div>
    
    <!-- 功能菜单 -->
    <div class="menu-section">
      <div class="menu-item" @click="handleMenuClick('/orders')">
        <i class="bi bi-bag"></i>
        <span>我的订单</span>
        <i class="bi bi-chevron-right"></i>
      </div>
      <div class="menu-item" @click="handleMenuClick('/favorites')">
        <i class="bi bi-heart"></i>
        <span>我的收藏</span>
        <i class="bi bi-chevron-right"></i>
      </div>
      <div class="menu-item" @click="handleMenuClick('/address')">
        <i class="bi bi-geo-alt"></i>
        <span>收货地址</span>
        <i class="bi bi-chevron-right"></i>
      </div>
      <div class="menu-item" @click="handleMenuClick('/about')">
        <i class="bi bi-info-circle"></i>
        <span>关于我们</span>
        <i class="bi bi-chevron-right"></i>
      </div>
    </div>
    
    <!-- 退出登录 -->
    <div v-if="isLoggedIn" class="logout-section">
      <button class="btn-logout" @click="showLogoutConfirm = true">退出登录</button>
    </div>
    
    <!-- TabBar -->
    <TabBar />
    
    <!-- 退出确认对话框 -->
    <ConfirmDialog
      v-model="showLogoutConfirm"
      title="退出登录"
      message="确定要退出当前账号吗？"
      icon="bi bi-box-arrow-right"
      confirm-text="退出"
      @confirm="confirmLogout"
    />
  </div>
</template>

<script>
import TabBar from '@/components/TabBar.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Profile',
  components: {
    TabBar,
    ConfirmDialog
  },
  data() {
    return {
      showLogoutConfirm: false
    }
  },
  computed: {
    ...mapGetters('user', ['isLoggedIn', 'nickname', 'userInfo']),
    
    avatarText() {
      return this.nickname ? this.nickname.charAt(0).toUpperCase() : 'U'
    }
  },
  methods: {
    ...mapActions('user', ['logout']),
    
    handleUserClick() {
      if (!this.isLoggedIn) {
        this.$router.push('/login')
      }
    },
    
    handleMenuClick(path) {
      // 关于我们页面不需要登录
      if (path === '/about') {
        this.$router.push(path)
        return
      }
      
      if (!this.isLoggedIn) {
        this.$router.push('/login')
        return
      }
      this.$router.push(path)
    },
    
    confirmLogout() {
      this.logout()
      this.showToast('已退出登录', 'success')
    },
    
    showToast(message, variant = 'warning') {
      this.$bvToast.toast(message, {
        variant: variant,
        solid: true,
        autoHideDelay: 1500,
        toaster: 'b-toaster-top-center',
        noCloseButton: true
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.profile-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: #{$tabbar-height + 20px};
}

// 用户卡片
.user-card {
  background: $gradient-primary;
  padding: $space-xxl $space-base $space-xl;
  margin-bottom: $space-base;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: $color-white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: $shadow-md;
  
  i {
    font-size: 30px;
    color: $color-gray-400;
  }
  
  .avatar-text {
    font-size: 26px;
    font-weight: $font-weight-bold;
    color: $color-gray-900;
  }
}

.user-detail {
  flex: 1;
  margin-left: $space-base;
}

.user-name {
  font-size: $font-size-xl;
  font-weight: $font-weight-semibold;
  color: $color-white;
  margin-bottom: $space-xs;
}

.user-desc {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.7);
}

// 功能菜单
.menu-section {
  background-color: $color-white;
  margin: 0 $space-base $space-base;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: $space-base $space-lg;
  border-bottom: 1px solid $color-gray-100;
  transition: all $transition-fast;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:active {
    background-color: $color-gray-50;
  }
  
  i:first-child {
    font-size: 22px;
    color: $color-gray-700;
    width: 28px;
  }
  
  span {
    flex: 1;
    font-size: $font-size-base;
    color: $color-gray-800;
    margin-left: $space-md;
  }
  
  .bi-chevron-right {
    font-size: 14px;
    color: $color-gray-400;
  }
}

// 退出登录
.logout-section {
  padding: $space-xl $space-base;
}

.btn-logout {
  width: 100%;
  height: 48px;
  background-color: $color-white;
  border: 1px solid $color-gray-200;
  border-radius: $radius-lg;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $color-danger;
  box-shadow: $shadow-sm;
  transition: all $transition-fast;
  
  &:active {
    background-color: $color-gray-50;
    transform: scale(0.98);
  }
}
</style>
