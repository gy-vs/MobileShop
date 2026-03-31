<template>
  <div class="loading" :class="{ 'loading-fullscreen': fullscreen }">
    <div class="loading-spinner"></div>
    <p v-if="text" class="loading-text">{{ text }}</p>
  </div>
</template>

<script>
export default {
  name: 'Loading',
  props: {
    text: {
      type: String,
      default: ''
    },
    fullscreen: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style lang="scss" scoped>
.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: $space-xl;
  
  &.loading-fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.9);
    z-index: 1000;
  }
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 2px solid $color-gray-border;
  border-top-color: $color-black;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loading-text {
  margin-top: $space-md;
  font-size: $font-size-sm;
  color: $color-gray;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
