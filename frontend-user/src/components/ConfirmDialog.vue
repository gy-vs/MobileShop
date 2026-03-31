<template>
  <b-modal
    v-model="visible"
    hide-header
    hide-footer
    centered
    modal-class="modal-confirm"
    body-class="confirm-dialog-body"
    @hidden="handleCancel"
  >
    <div class="confirm-dialog">
      <!-- 图标（可选） -->
      <div v-if="icon" class="confirm-icon" :class="iconClass">
        <i :class="icon"></i>
      </div>
      
      <!-- 标题 -->
      <div v-if="title" class="confirm-title">{{ title }}</div>
      
      <!-- 内容 -->
      <div class="confirm-message">{{ message }}</div>
      
      <!-- 操作按钮 -->
      <div class="confirm-actions">
        <button 
          v-if="showCancel" 
          class="btn btn-cancel" 
          @click="handleCancel"
        >
          {{ cancelText }}
        </button>
        <button 
          class="btn" 
          :class="confirmBtnClass" 
          @click="handleConfirm"
        >
          {{ confirmText }}
        </button>
      </div>
    </div>
  </b-modal>
</template>

<script>
export default {
  name: 'ConfirmDialog',
  props: {
    value: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    message: {
      type: String,
      default: '确定执行此操作吗？'
    },
    icon: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: 'default', // default, danger, warning
      validator: v => ['default', 'danger', 'warning'].includes(v)
    },
    confirmText: {
      type: String,
      default: '确定'
    },
    cancelText: {
      type: String,
      default: '取消'
    },
    showCancel: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    visible: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    iconClass() {
      const map = {
        default: 'icon-default',
        danger: 'icon-danger',
        warning: 'icon-warning'
      }
      return map[this.type]
    },
    confirmBtnClass() {
      const map = {
        default: 'btn-confirm',
        danger: 'btn-danger',
        warning: 'btn-confirm'
      }
      return map[this.type]
    }
  },
  methods: {
    handleConfirm() {
      this.$emit('confirm')
      this.visible = false
    },
    handleCancel() {
      this.$emit('cancel')
      this.visible = false
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .confirm-dialog-body {
  padding: 0 !important;
}

.confirm-dialog {
  padding: $space-lg $space-base $space-base;
  text-align: center;
}

.confirm-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto $space-md;
  
  i {
    font-size: 24px;
  }
  
  &.icon-default {
    background-color: $color-gray-bg;
    i { color: $color-gray-dark; }
  }
  
  &.icon-danger {
    background-color: rgba($color-danger, 0.1);
    i { color: $color-danger; }
  }
  
  &.icon-warning {
    background-color: rgba(#faad14, 0.1);
    i { color: #faad14; }
  }
}

.confirm-title {
  font-size: $font-size-base;
  font-weight: 600;
  color: $color-black;
  margin-bottom: $space-sm;
}

.confirm-message {
  font-size: $font-size-sm;
  color: $color-gray;
  margin-bottom: $space-lg;
  line-height: 1.5;
}

.confirm-actions {
  display: flex;
  gap: $space-md;
  
  .btn {
    flex: 1;
    height: 40px;
    font-size: $font-size-sm;
    border-radius: $radius-sm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .btn-cancel {
    background-color: $color-gray-bg;
    color: $color-gray-dark;
    border: none;
    
    &:active {
      background-color: $color-gray-border;
    }
  }
  
  .btn-confirm {
    background-color: $color-black;
    color: $color-white;
    border: none;
    
    &:active {
      background-color: $color-gray-dark;
    }
  }
  
  .btn-danger {
    background-color: $color-danger;
    color: $color-white;
    border: none;
    
    &:active {
      opacity: 0.9;
    }
  }
}
</style>
