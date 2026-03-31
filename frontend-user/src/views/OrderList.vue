<template>
  <div class="order-list-page">
    <!-- 导航栏 -->
    <NavBar title="我的订单" :show-back="true" />
    
    <!-- 订单列表 -->
    <div class="order-content">
      <div v-if="orders.length > 0" class="order-list">
        <div v-for="order in orders" :key="order.id" class="order-card">
          <!-- 订单头部 -->
          <div class="order-header">
            <span class="order-no">订单号：{{ order.orderNo }}</span>
            <span class="order-status" :class="getStatusClass(order.status)">
              {{ getStatusText(order.status) }}
            </span>
          </div>
          
          <!-- 商品列表 -->
          <div class="order-items">
            <div v-for="item in order.items" :key="item.id + item.spec" class="order-item">
              <img :src="item.image" class="item-image" />
              <div class="item-info">
                <div class="item-name">{{ item.name }}</div>
                <div class="item-spec">{{ item.spec }}</div>
                <div class="item-bottom">
                  <span class="item-price">¥{{ item.price.toFixed(2) }}</span>
                  <span class="item-quantity">x{{ item.quantity }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 订单底部 -->
          <div class="order-footer">
            <div class="order-total">
              共{{ getTotalCount(order) }}件商品，合计：
              <span class="total-price">¥{{ order.totalAmount.toFixed(2) }}</span>
            </div>
            
            <div class="order-actions">
              <!-- 待支付订单 -->
              <template v-if="order.status === 'pending_payment'">
                <button class="btn-outline" @click="handleCancel(order)">取消订单</button>
                <button class="btn-primary" @click="handlePay(order)">立即支付</button>
              </template>
              
              <!-- 已支付订单 -->
              <template v-else-if="order.status === 'paid'">
                <span class="status-tip">等待商家发货</span>
              </template>
              
              <!-- 已发货订单 -->
              <template v-else-if="order.status === 'shipped'">
                <button class="btn-primary" @click="handleConfirm(order)">确认收货</button>
              </template>
              
              <!-- 已完成订单 -->
              <template v-else-if="order.status === 'completed'">
                <span class="status-tip">交易完成</span>
              </template>
              
              <!-- 已取消订单 -->
              <template v-else-if="order.status === 'cancelled'">
                <span class="status-tip">订单已取消</span>
              </template>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 空状态 -->
      <div v-else class="order-empty">
        <Empty
          icon="bi-bag"
          text="暂无订单"
          button-text="去购物"
          @click="$router.push('/')"
        />
      </div>
    </div>
    
    <!-- 取消确认对话框 -->
    <ConfirmDialog
      v-model="showCancelConfirm"
      title="取消订单"
      message="确定要取消该订单吗？"
      type="danger"
      icon="bi bi-x-circle"
      confirm-text="取消订单"
      @confirm="confirmCancel"
    />
    
    <!-- 支付弹窗 -->
    <div v-if="showPayModal" class="pay-modal-mask" @click="showPayModal = false">
      <div class="pay-modal" @click.stop>
        <div class="pay-header">
          <span class="pay-title">确认支付</span>
          <i class="bi bi-x-lg" @click="showPayModal = false"></i>
        </div>
        
        <div class="pay-amount">
          <span class="pay-label">支付金额</span>
          <span class="pay-price">¥{{ currentOrder?.totalAmount.toFixed(2) }}</span>
        </div>
        
        <div class="pay-methods">
          <div
            class="pay-method"
            :class="{ active: payMethod === 'wechat' }"
            @click="payMethod = 'wechat'"
          >
            <i class="bi bi-chat-dots-fill" style="color: #07C160"></i>
            <span>微信支付</span>
            <i :class="['bi', payMethod === 'wechat' ? 'bi-check-circle-fill' : 'bi-circle']"></i>
          </div>
          <div
            class="pay-method"
            :class="{ active: payMethod === 'alipay' }"
            @click="payMethod = 'alipay'"
          >
            <i class="bi bi-alipay" style="color: #1677FF"></i>
            <span>支付宝</span>
            <i :class="['bi', payMethod === 'alipay' ? 'bi-check-circle-fill' : 'bi-circle']"></i>
          </div>
        </div>
        
        <button class="btn-pay" :disabled="paying" @click="confirmPay">
          <Loading v-if="paying" size="small" />
          <span v-else>确认支付</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import Empty from '@/components/Empty.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import Loading from '@/components/Loading.vue'
import { mapGetters, mapActions } from 'vuex'
import { ORDER_STATUS_TEXT } from '@/store/modules/order'

export default {
  name: 'OrderList',
  components: {
    NavBar,
    Empty,
    ConfirmDialog,
    Loading
  },
  data() {
    return {
      showCancelConfirm: false,
      showPayModal: false,
      currentOrder: null,
      payMethod: 'wechat',
      paying: false
    }
  },
  computed: {
    ...mapGetters('order', ['allOrders']),
    
    orders() {
      return this.allOrders
    }
  },
  created() {
    this.fetchOrders()
  },
  methods: {
    ...mapActions('order', ['fetchOrders', 'payOrder', 'cancelOrder', 'confirmReceive']),
    
    getStatusText(status) {
      return ORDER_STATUS_TEXT[status] || '未知'
    },
    
    getStatusClass(status) {
      const classMap = {
        pending_payment: 'status-warning',
        paid: 'status-info',
        shipped: 'status-primary',
        completed: 'status-success',
        cancelled: 'status-gray'
      }
      return classMap[status] || ''
    },
    
    getTotalCount(order) {
      return order.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    
    handleCancel(order) {
      this.currentOrder = order
      this.showCancelConfirm = true
    },
    
    async confirmCancel() {
      if (this.currentOrder) {
        await this.cancelOrder(this.currentOrder.id)
        this.showToast('订单已取消', 'success')
        this.currentOrder = null
      }
    },
    
    handlePay(order) {
      this.currentOrder = order
      this.showPayModal = true
    },
    
    async confirmPay() {
      if (!this.currentOrder || this.paying) return
      
      this.paying = true
      
      try {
        await this.payOrder(this.currentOrder.id)
        this.showPayModal = false
        this.showToast('支付成功', 'success')
        this.currentOrder = null
      } catch (error) {
        this.showToast(error.message || '支付失败', 'danger')
      } finally {
        this.paying = false
      }
    },
    
    async handleConfirm(order) {
      await this.confirmReceive(order.id)
      this.showToast('已确认收货', 'success')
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
.order-list-page {
  min-height: 100vh;
  background-color: $color-gray-50;
}

.order-content {
  padding: $space-base;
  padding-top: #{$navbar-height + $space-base};
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: $space-base;
}

.order-card {
  background-color: $color-white;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  overflow: hidden;
}

.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $space-base $space-lg;
  border-bottom: 1px solid $color-gray-100;
}

.order-no {
  font-size: $font-size-sm;
  color: $color-gray-500;
}

.order-status {
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  
  &.status-warning {
    color: $color-warning;
  }
  
  &.status-info {
    color: $color-info;
  }
  
  &.status-primary {
    color: $color-gray-900;
  }
  
  &.status-success {
    color: $color-success;
  }
  
  &.status-gray {
    color: $color-gray-400;
  }
}

.order-items {
  padding: $space-md $space-lg;
}

.order-item {
  display: flex;
  padding: $space-sm 0;
  
  &:not(:last-child) {
    border-bottom: 1px solid $color-gray-100;
    padding-bottom: $space-md;
    margin-bottom: $space-sm;
  }
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: $radius-md;
  object-fit: cover;
  background-color: $color-gray-100;
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  margin-left: $space-md;
  display: flex;
  flex-direction: column;
}

.item-name {
  font-size: $font-size-sm;
  color: $color-gray-800;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-spec {
  font-size: $font-size-xs;
  color: $color-gray-500;
  margin-top: $space-xs;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: $space-sm;
}

.item-price {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-900;
}

.item-quantity {
  font-size: $font-size-sm;
  color: $color-gray-500;
}

.order-footer {
  border-top: 1px solid $color-gray-100;
  padding: $space-base $space-lg;
}

.order-total {
  font-size: $font-size-sm;
  color: $color-gray-600;
  text-align: right;
  margin-bottom: $space-md;
  
  .total-price {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $color-danger;
  }
}

.order-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: $space-md;
}

.btn-outline {
  height: 36px;
  padding: 0 $space-lg;
  background-color: $color-white;
  border: 1px solid $color-gray-300;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  color: $color-gray-600;
  transition: all $transition-fast;
  
  &:active {
    background-color: $color-gray-50;
  }
}

.btn-primary {
  height: 36px;
  padding: 0 $space-lg;
  background: $gradient-primary;
  border: none;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  color: $color-white;
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.96);
  }
}

.status-tip {
  font-size: $font-size-sm;
  color: $color-gray-500;
}

.order-empty {
  padding-top: 60px;
}

// 支付弹窗
.pay-modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
}

.pay-modal {
  width: 100%;
  background-color: $color-white;
  border-radius: $radius-xl $radius-xl 0 0;
  padding: $space-lg;
  padding-bottom: #{$space-xl + env(safe-area-inset-bottom)};
}

.pay-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: $space-xl;
  
  .pay-title {
    font-size: $font-size-lg;
    font-weight: $font-weight-semibold;
    color: $color-gray-900;
  }
  
  .bi-x-lg {
    font-size: 20px;
    color: $color-gray-400;
    padding: $space-sm;
    margin: -#{$space-sm};
  }
}

.pay-amount {
  text-align: center;
  padding: $space-xl 0;
  border-bottom: 1px solid $color-gray-100;
  margin-bottom: $space-lg;
  
  .pay-label {
    display: block;
    font-size: $font-size-sm;
    color: $color-gray-500;
    margin-bottom: $space-sm;
  }
  
  .pay-price {
    font-size: 36px;
    font-weight: $font-weight-bold;
    color: $color-gray-900;
  }
}

.pay-methods {
  margin-bottom: $space-xl;
}

.pay-method {
  display: flex;
  align-items: center;
  padding: $space-base;
  border-radius: $radius-lg;
  margin-bottom: $space-sm;
  transition: all $transition-fast;
  
  &.active {
    background-color: $color-gray-50;
  }
  
  &:active {
    background-color: $color-gray-100;
  }
  
  > i:first-child {
    font-size: 28px;
    width: 36px;
  }
  
  span {
    flex: 1;
    font-size: $font-size-base;
    color: $color-gray-800;
    margin-left: $space-md;
  }
  
  > i:last-child {
    font-size: 22px;
    color: $color-gray-300;
    
    &.bi-check-circle-fill {
      color: $color-gray-900;
    }
  }
}

.btn-pay {
  width: 100%;
  height: 50px;
  background: $gradient-primary;
  color: $color-white;
  border: none;
  border-radius: $radius-lg;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.98);
  }
  
  &:disabled {
    background: $color-gray-300;
    box-shadow: none;
  }
}
</style>
