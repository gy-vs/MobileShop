<template>
  <div class="tabbar safe-area-bottom">
    <div class="tabbar-inner">
      <div
        v-for="item in tabs"
        :key="item.path"
        class="tabbar-item"
        :class="{ active: currentPath === item.path }"
        @click="handleTabClick(item)"
      >
        <div class="tabbar-icon-wrapper">
          <i :class="['bi', currentPath === item.path ? item.activeIcon : item.icon]"></i>
          <span v-if="item.badge && item.badge > 0" class="tabbar-badge">
            {{ item.badge > 99 ? '99+' : item.badge }}
          </span>
        </div>
        <span class="tabbar-text">{{ item.text }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'TabBar',
  computed: {
    ...mapGetters('cart', ['cartCount']),
    currentPath() {
      return this.$route.path
    },
    tabs() {
      return [
        { path: '/', text: '首页', icon: 'bi-house', activeIcon: 'bi-house-fill' },
        { path: '/category', text: '分类', icon: 'bi-grid-3x3-gap', activeIcon: 'bi-grid-3x3-gap-fill' },
        { path: '/cart', text: '购物车', icon: 'bi-bag', activeIcon: 'bi-bag-fill', badge: this.cartCount },
        { path: '/profile', text: '我的', icon: 'bi-person', activeIcon: 'bi-person-fill' }
      ]
    }
  },
  methods: {
    handleTabClick(item) {
      if (this.$route.path !== item.path) {
        this.$router.push(item.path)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: $blur-md;
  -webkit-backdrop-filter: $blur-md;
  box-shadow: $shadow-up-md;
}

.tabbar-inner {
  height: $tabbar-height;
  display: flex;
  align-items: center;
  justify-content: space-around;
  max-width: 500px;
  margin: 0 auto;
}

.tabbar-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  color: $color-gray-400;
  transition: all $transition-fast;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  
  &.active {
    color: $color-primary;
    
    .tabbar-icon-wrapper i {
      transform: scale(1.1);
    }
    
    .tabbar-text {
      font-weight: $font-weight-medium;
    }
  }
  
  &:active {
    transform: scale(0.92);
  }
}

.tabbar-icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-bottom: 2px;
  
  i {
    font-size: 22px;
    transition: transform $transition-fast;
  }
}

.tabbar-text {
  font-size: $font-size-xs;
  letter-spacing: 0.2px;
  transition: font-weight $transition-fast;
}

.tabbar-badge {
  position: absolute;
  top: -4px;
  right: -10px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: linear-gradient(135deg, #ff6b6b 0%, $color-danger 100%);
  color: $color-white;
  font-size: 10px;
  font-weight: $font-weight-semibold;
  border-radius: $radius-full;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba($color-danger, 0.4);
}
</style>
