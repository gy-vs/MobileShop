<template>
  <div class="navbar">
    <div class="navbar-left" @click="handleBack">
      <i v-if="showBack" class="bi bi-chevron-left"></i>
      <slot name="left"></slot>
    </div>
    <div class="navbar-title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div class="navbar-right">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NavBar',
  props: {
    title: {
      type: String,
      default: ''
    },
    showBack: {
      type: Boolean,
      default: true
    }
  },
  methods: {
    handleBack() {
      if (this.showBack) {
        if (window.history.length > 1) {
          this.$router.back()
        } else {
          this.$router.push('/')
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: $navbar-height;
  background-color: $color-white;
  border-bottom: 1px solid $color-gray-border;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 $space-base;
  z-index: 100;
}

.navbar-left {
  width: 60px;
  display: flex;
  align-items: center;
  
  i {
    font-size: 20px;
    color: $color-black;
    cursor: pointer;
    // 增加触摸区域
    padding: $space-md;
    margin: -#{$space-md};
    
    &:active {
      opacity: 0.7;
    }
  }
}

.navbar-title {
  flex: 1;
  text-align: center;
  font-size: $font-size-lg;
  font-weight: 600;
  color: $color-black;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.navbar-right {
  width: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  
  i {
    font-size: 20px;
    color: $color-black;
    margin-left: $space-sm;
    cursor: pointer;
    // 增加触摸区域
    padding: $space-md;
    
    &:active {
      opacity: 0.7;
    }
  }
}
</style>
