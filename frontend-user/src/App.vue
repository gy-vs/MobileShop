<template>
  <div id="app">
    <transition :name="transitionName">
      <router-view class="router-view" />
    </transition>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      transitionName: 'slide-left'
    }
  },
  watch: {
    $route(to, from) {
      // 根据路由层级决定动画方向
      const toDepth = to.meta.depth || 0
      const fromDepth = from.meta.depth || 0
      this.transitionName = toDepth > fromDepth ? 'slide-left' : 'slide-right'
    }
  }
}
</script>

<style lang="scss">
#app {
  width: 100%;
  min-height: 100vh;
  background-color: $color-gray-bg;
}

.router-view {
  width: 100%;
  min-height: 100vh;
}

// 页面切换动画
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.25s ease-out;
  position: absolute;
  width: 100%;
}

.slide-left-enter {
  transform: translateX(100%);
}
.slide-left-leave-to {
  transform: translateX(-30%);
}

.slide-right-enter {
  transform: translateX(-30%);
}
.slide-right-leave-to {
  transform: translateX(100%);
}
</style>
