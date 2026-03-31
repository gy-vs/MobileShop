<template>
  <div class="cart-page">
    <!-- 导航栏 -->
    <div class="cart-header">
      <span class="header-title">购物车</span>
      <span v-if="cartItems.length > 0" class="header-edit" @click="toggleEdit">
        {{ isEditing ? '完成' : '编辑' }}
      </span>
    </div>
    
    <!-- 购物车内容 -->
    <div class="cart-content">
      <div v-if="cartItems.length > 0" class="cart-list">
        <div
          v-for="item in cartItems"
          :key="item.id + item.spec"
          class="cart-item"
        >
          <!-- 选择框 -->
          <div class="item-checkbox" @click="toggleItemSelected(item)">
            <i :class="['bi', item.selected ? 'bi-check-circle-fill' : 'bi-circle']"></i>
          </div>
          
          <!-- 商品图片 -->
          <img :src="item.image" class="item-image" @click="goToDetail(item.id)" />
          
          <!-- 商品信息 -->
          <div class="item-info">
            <div class="item-name text-ellipsis-2" @click="goToDetail(item.id)">
              {{ item.name }}
            </div>
            <div class="item-spec">{{ item.spec }}</div>
            <div class="item-bottom">
              <span class="item-price price">{{ item.price.toFixed(2) }}</span>
              
              <!-- 数量选择器 -->
              <div class="quantity-control">
                <button @click="decreaseQuantity(item)">
                  <i class="bi bi-dash"></i>
                </button>
                <span>{{ item.quantity }}</span>
                <button @click="increaseQuantity(item)">
                  <i class="bi bi-plus"></i>
                </button>
              </div>
            </div>
          </div>
          
          <!-- 删除按钮（编辑模式） -->
          <div v-if="isEditing" class="item-delete" @click="removeItem(item)">
            <i class="bi bi-trash"></i>
          </div>
        </div>
      </div>
      
      <!-- 空购物车 -->
      <div v-else class="cart-empty">
        <Empty
          icon="bi-cart"
          text="购物车是空的"
          button-text="去逛逛"
          @click="$router.push('/')"
        />
      </div>
    </div>
    
    <!-- 底部结算栏 -->
    <div v-if="cartItems.length > 0" class="cart-footer safe-area-bottom">
      <div class="footer-left">
        <div class="select-all" @click="handleSelectAll">
          <i :class="['bi', isAllSelected ? 'bi-check-circle-fill' : 'bi-circle']"></i>
          <span>全选</span>
        </div>
      </div>
      
      <div class="footer-right">
        <div class="total-info">
          <span class="total-label">合计：</span>
          <span class="total-price">
            <small>¥</small>{{ selectedTotal.toFixed(2) }}
          </span>
        </div>
        
        <button
          v-if="!isEditing"
          class="btn-checkout"
          :disabled="selectedCount === 0"
          @click="handleCheckout"
        >
          去结算({{ selectedCount }})
        </button>
        
        <button
          v-else
          class="btn-delete"
          :disabled="selectedCount === 0"
          @click="handleDeleteSelected"
        >
          删除({{ selectedCount }})
        </button>
      </div>
    </div>
    
    <!-- TabBar -->
    <TabBar />
    
    <!-- 删除确认对话框 -->
    <ConfirmDialog
      v-model="showDeleteConfirm"
      title="删除商品"
      :message="deleteConfirmMessage"
      type="danger"
      icon="bi bi-trash"
      confirm-text="删除"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script>
import TabBar from '@/components/TabBar.vue'
import Empty from '@/components/Empty.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Cart',
  components: {
    TabBar,
    Empty,
    ConfirmDialog
  },
  data() {
    return {
      isEditing: false,
      showDeleteConfirm: false,
      deleteType: '', // single 或 batch
      pendingDeleteItem: null
    }
  },
  computed: {
    ...mapGetters('cart', [
      'cartItems',
      'selectedTotal',
      'isAllSelected',
      'selectedCount'
    ]),
    
    deleteConfirmMessage() {
      if (this.deleteType === 'single' && this.pendingDeleteItem) {
        return `确定要删除"${this.pendingDeleteItem.name}"吗？`
      }
      return `确定要删除选中的${this.selectedCount}件商品吗？`
    }
  },
  methods: {
    ...mapActions('cart', [
      'updateQuantity',
      'toggleSelected',
      'toggleAll',
      'removeFromCart'
    ]),
    
    toggleEdit() {
      this.isEditing = !this.isEditing
    },
    
    goToDetail(id) {
      this.$router.push(`/product/${id}`)
    },
    
    toggleItemSelected(item) {
      this.toggleSelected({ id: item.id, spec: item.spec })
    },
    
    handleSelectAll() {
      this.toggleAll(!this.isAllSelected)
    },
    
    increaseQuantity(item) {
      this.updateQuantity({
        id: item.id,
        spec: item.spec,
        quantity: item.quantity + 1
      })
    },
    
    decreaseQuantity(item) {
      if (item.quantity <= 1) {
        this.removeItem(item)
        return
      }
      this.updateQuantity({
        id: item.id,
        spec: item.spec,
        quantity: item.quantity - 1
      })
    },
    
    removeItem(item) {
      this.deleteType = 'single'
      this.pendingDeleteItem = item
      this.showDeleteConfirm = true
    },
    
    handleDeleteSelected() {
      if (this.selectedCount === 0) return
      this.deleteType = 'batch'
      this.showDeleteConfirm = true
    },
    
    confirmDelete() {
      if (this.deleteType === 'single' && this.pendingDeleteItem) {
        this.removeFromCart({ 
          id: this.pendingDeleteItem.id, 
          spec: this.pendingDeleteItem.spec 
        })
        this.showToast('已删除', 'success')
        this.pendingDeleteItem = null
      } else if (this.deleteType === 'batch') {
        const selectedItems = this.cartItems.filter(item => item.selected)
        selectedItems.forEach(item => {
          this.removeFromCart({ id: item.id, spec: item.spec })
        })
        this.showToast(`已删除${selectedItems.length}件商品`, 'success')
        this.isEditing = false
      }
    },
    
    handleCheckout() {
      if (this.selectedCount === 0) {
        this.showToast('请选择要结算的商品', 'warning')
        return
      }
      
      // 跳转到结算页面
      this.$router.push('/checkout')
    },
    
    showToast(message, variant = 'success') {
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
.cart-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: #{$tabbar-height + 70px};
}

// 头部
.cart-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: $navbar-height;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: $blur-md;
  -webkit-backdrop-filter: $blur-md;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 $space-base;
  z-index: 100;
}

.header-title {
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $color-gray-900;
}

.header-edit {
  position: absolute;
  right: $space-base;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  color: $color-gray-600;
  padding: $space-sm $space-md;
  border-radius: $radius-full;
  transition: all $transition-fast;
  
  &:active {
    background-color: $color-gray-100;
  }
}

// 内容区
.cart-content {
  padding-top: $navbar-height;
  padding-bottom: 70px;
}

.cart-list {
  padding: $space-base;
}

.cart-item {
  display: flex;
  align-items: flex-start;
  background-color: $color-white;
  border-radius: $radius-lg;
  padding: $space-base;
  margin-bottom: $space-md;
  box-shadow: $shadow-sm;
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.99);
  }
}

.item-checkbox {
  padding-top: 32px;
  padding-right: $space-md;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  
  i {
    font-size: 24px;
    color: $color-gray-300;
    transition: all $transition-fast;
    
    &.bi-check-circle-fill {
      color: $color-gray-900;
    }
  }
}

.item-image {
  width: 100px;
  height: 100px;
  border-radius: $radius-md;
  object-fit: cover;
  flex-shrink: 0;
  background: $color-gray-100;
}

.item-info {
  flex: 1;
  margin-left: $space-md;
  min-height: 100px;
  display: flex;
  flex-direction: column;
}

.item-name {
  font-size: $font-size-sm;
  font-weight: $font-weight-normal;
  color: $color-gray-800;
  line-height: 1.5;
  margin-bottom: $space-xs;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-spec {
  display: inline-block;
  font-size: $font-size-xs;
  color: $color-gray-500;
  background-color: $color-gray-100;
  padding: 2px 8px;
  border-radius: $radius-sm;
  margin-bottom: auto;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: $space-md;
}

.item-price {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  color: $color-danger;
  
  &::before {
    content: '¥';
    font-size: $font-size-sm;
    font-weight: $font-weight-semibold;
  }
}

.quantity-control {
  display: flex;
  align-items: center;
  background-color: $color-gray-100;
  border-radius: $radius-md;
  overflow: hidden;
  
  button {
    width: 32px;
    height: 32px;
    border: none;
    background-color: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all $transition-fast;
    
    i {
      font-size: 14px;
      color: $color-gray-600;
    }
    
    &:active {
      background-color: $color-gray-200;
    }
  }
  
  > span {
    width: 36px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $color-gray-800;
  }
}

.item-delete {
  padding-left: $space-md;
  padding-top: 32px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  
  i {
    font-size: 20px;
    color: $color-gray-400;
    transition: color $transition-fast;
    
    &:active {
      color: $color-danger;
    }
  }
}

// 空购物车
.cart-empty {
  padding-top: 80px;
}

// 底部结算栏
.cart-footer {
  position: fixed;
  bottom: $tabbar-height;
  left: 0;
  right: 0;
  height: 60px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: $blur-md;
  -webkit-backdrop-filter: $blur-md;
  box-shadow: $shadow-up-md;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 $space-base;
  z-index: 99;
}

.footer-left {
  display: flex;
  align-items: center;
}

.select-all {
  display: flex;
  align-items: center;
  gap: $space-sm;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  padding: $space-sm;
  margin: -#{$space-sm};
  
  i {
    font-size: 24px;
    color: $color-gray-300;
    transition: all $transition-fast;
    
    &.bi-check-circle-fill {
      color: $color-gray-900;
    }
  }
  
  span {
    font-size: $font-size-sm;
    color: $color-gray-600;
  }
}

.footer-right {
  display: flex;
  align-items: center;
  gap: $space-base;
}

.total-info {
  text-align: right;
}

.total-label {
  font-size: $font-size-sm;
  color: $color-gray-500;
}

.total-price {
  font-size: 22px;
  font-weight: $font-weight-bold;
  color: $color-danger;
  
  small {
    font-size: 13px;
    font-weight: $font-weight-semibold;
  }
}

.btn-checkout,
.btn-delete {
  height: 44px;
  padding: 0 24px;
  border-radius: $radius-full;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  border: none;
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.96);
  }
}

.btn-checkout {
  background: $gradient-primary;
  color: $color-white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  
  &:disabled {
    background: $color-gray-300;
    box-shadow: none;
  }
}

.btn-delete {
  background: linear-gradient(135deg, #ff6b6b 0%, $color-danger 100%);
  color: $color-white;
  box-shadow: 0 4px 12px rgba($color-danger, 0.3);
  
  &:disabled {
    background: $color-gray-300;
    box-shadow: none;
  }
}
</style>
