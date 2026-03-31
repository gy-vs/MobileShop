<template>
  <div class="empty">
    <div class="empty-illustration">
      <div class="illustration-circle">
        <i :class="['bi', icon]"></i>
      </div>
      <div class="illustration-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
    <p class="empty-text">{{ text }}</p>
    <p v-if="subText" class="empty-subtext">{{ subText }}</p>
    <button v-if="buttonText" class="empty-button" @click="$emit('click')">
      {{ buttonText }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'Empty',
  props: {
    icon: {
      type: String,
      default: 'bi-inbox'
    },
    text: {
      type: String,
      default: '暂无数据'
    },
    subText: {
      type: String,
      default: ''
    },
    buttonText: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss" scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: $space-xxxl $space-xl;
  min-height: 280px;
}

.empty-illustration {
  position: relative;
  margin-bottom: $space-xl;
}

.illustration-circle {
  width: 100px;
  height: 100px;
  background: linear-gradient(145deg, $color-gray-100 0%, $color-gray-50 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 
    inset 0 -4px 8px rgba(0, 0, 0, 0.04),
    0 4px 12px rgba(0, 0, 0, 0.06);
  
  i {
    font-size: 40px;
    color: $color-gray-300;
    opacity: 0.9;
  }
}

.illustration-dots {
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  
  span {
    width: 6px;
    height: 6px;
    background-color: $color-gray-200;
    border-radius: 50%;
    
    &:nth-child(1) { opacity: 0.4; }
    &:nth-child(2) { opacity: 0.6; }
    &:nth-child(3) { opacity: 0.4; }
  }
}

.empty-text {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $color-gray-600;
  margin-bottom: $space-xs;
  text-align: center;
}

.empty-subtext {
  font-size: $font-size-sm;
  color: $color-gray-400;
  margin-bottom: $space-lg;
  text-align: center;
}

.empty-button {
  padding: 10px 24px;
  background: $gradient-primary;
  color: $color-white;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  border: none;
  border-radius: $radius-full;
  cursor: pointer;
  transition: all $transition-fast;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  
  &:active {
    transform: scale(0.96);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }
}
</style>
