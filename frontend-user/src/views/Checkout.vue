<template>
  <div class="checkout-page">
    <!-- 导航栏 -->
    <NavBar title="确认订单" :show-back="true" />
    
    <div class="checkout-content">
      <!-- 收货地址 -->
      <div class="address-section" @click="handleSelectAddress">
        <template v-if="selectedAddress">
          <div class="address-info">
            <div class="address-header">
              <span class="address-name">{{ selectedAddress.name }}</span>
              <span class="address-phone">{{ selectedAddress.phone }}</span>
            </div>
            <div class="address-detail">
              {{ selectedAddress.province }}{{ selectedAddress.city }}{{ selectedAddress.district }}{{ selectedAddress.detail }}
            </div>
          </div>
          <i class="bi bi-chevron-right"></i>
        </template>
        <template v-else>
          <div class="address-empty">
            <i class="bi bi-plus-circle"></i>
            <span>添加收货地址</span>
          </div>
          <i class="bi bi-chevron-right"></i>
        </template>
      </div>
      
      <!-- 商品列表 -->
      <div class="goods-section">
        <div class="section-title">商品信息</div>
        <div class="goods-list">
          <div v-for="item in checkoutItems" :key="item.id + item.spec" class="goods-item">
            <img :src="item.image" class="goods-image" />
            <div class="goods-info">
              <div class="goods-name">{{ item.name }}</div>
              <div class="goods-spec">{{ item.spec }}</div>
              <div class="goods-bottom">
                <span class="goods-price">¥{{ item.price.toFixed(2) }}</span>
                <span class="goods-quantity">x{{ item.quantity }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 订单备注 -->
      <div class="remark-section">
        <span class="remark-label">订单备注</span>
        <input
          v-model="remark"
          type="text"
          class="remark-input"
          placeholder="选填，请输入订单备注"
          maxlength="100"
        />
      </div>
      
      <!-- 金额明细 -->
      <div class="amount-section">
        <div class="amount-row">
          <span class="amount-label">商品金额</span>
          <span class="amount-value">¥{{ goodsTotal.toFixed(2) }}</span>
        </div>
        <div class="amount-row">
          <span class="amount-label">运费</span>
          <span class="amount-value">{{ shippingFee > 0 ? '¥' + shippingFee.toFixed(2) : '免运费' }}</span>
        </div>
        <div class="amount-row amount-total">
          <span class="amount-label">合计</span>
          <span class="amount-value total-price">¥{{ totalAmount.toFixed(2) }}</span>
        </div>
      </div>
    </div>
    
    <!-- 底部结算栏 -->
    <div class="checkout-footer safe-area-bottom">
      <div class="footer-left">
        <span class="total-label">合计：</span>
        <span class="total-amount">
          <small>¥</small>{{ totalAmount.toFixed(2) }}
        </span>
      </div>
      <button class="btn-submit" :disabled="!canSubmit || submitting" @click="handleSubmit">
        <Loading v-if="submitting" size="small" />
        <span v-else>提交订单</span>
      </button>
    </div>
    
    <!-- 支付弹窗 -->
    <div v-if="showPayModal" class="pay-modal-mask" @click="closePayModal">
      <div class="pay-modal" @click.stop>
        <div class="pay-header">
          <span class="pay-title">选择支付方式</span>
          <i class="bi bi-x-lg" @click="closePayModal"></i>
        </div>
        
        <div class="pay-amount">
          <span class="pay-label">支付金额</span>
          <span class="pay-price">¥{{ totalAmount.toFixed(2) }}</span>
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
            <i class="bi bi-credit-card-2-front" style="color: #1677FF"></i>
            <span>支付宝</span>
            <i :class="['bi', payMethod === 'alipay' ? 'bi-check-circle-fill' : 'bi-circle']"></i>
          </div>
        </div>
        
        <button class="btn-pay" :disabled="paying" @click="handlePay">
          <Loading v-if="paying" size="small" />
          <span v-else>确认支付</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import Loading from '@/components/Loading.vue'
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Checkout',
  components: {
    NavBar,
    Loading
  },
  data() {
    return {
      remark: '',
      shippingFee: 0,  // 运费，满99免运费
      submitting: false,
      showPayModal: false,
      payMethod: 'wechat',
      paying: false,
      currentOrderId: null
    }
  },
  computed: {
    ...mapGetters('cart', ['selectedItems', 'selectedTotal']),
    ...mapGetters('address', ['defaultAddress', 'allAddresses']),
    
    // 结算商品（从购物车选中的商品）
    checkoutItems() {
      return this.selectedItems
    },
    
    // 选中的收货地址
    selectedAddress() {
      const addressId = this.$route.query.addressId
      if (addressId) {
        return this.allAddresses.find(a => a.id === addressId)
      }
      return this.defaultAddress
    },
    
    // 商品总价
    goodsTotal() {
      return this.selectedTotal
    },
    
    // 总金额
    totalAmount() {
      // 满99免运费
      if (this.goodsTotal >= 99) {
        this.shippingFee = 0
      } else {
        this.shippingFee = 10
      }
      return this.goodsTotal + this.shippingFee
    },
    
    // 是否可以提交
    canSubmit() {
      return this.checkoutItems.length > 0 && this.selectedAddress
    }
  },
  created() {
    // 检查是否有选中商品
    if (this.checkoutItems.length === 0) {
      this.showToast('请先选择商品', 'warning')
      this.$router.replace('/cart')
      return
    }
    
    // 加载地址数据
    this.fetchAddresses()
  },
  methods: {
    ...mapActions('address', ['fetchAddresses']),
    ...mapActions('order', ['createOrder', 'payOrder']),
    ...mapActions('cart', ['removeFromCart']),
    
    handleSelectAddress() {
      this.$router.push('/address?select=true')
    },
    
    async handleSubmit() {
      if (!this.canSubmit || this.submitting) return
      
      this.submitting = true
      
      try {
        // 创建订单
        const orderData = {
          items: this.checkoutItems.map(item => ({
            id: item.id,
            name: item.name,
            image: item.image,
            price: item.price,
            spec: item.spec,
            quantity: item.quantity
          })),
          address: {
            name: this.selectedAddress.name,
            phone: this.selectedAddress.phone,
            fullAddress: `${this.selectedAddress.province}${this.selectedAddress.city}${this.selectedAddress.district}${this.selectedAddress.detail}`
          },
          remark: this.remark,
          goodsAmount: this.goodsTotal,
          shippingFee: this.shippingFee,
          totalAmount: this.totalAmount
        }
        
        const { order } = await this.createOrder(orderData)
        this.currentOrderId = order.id
        
        // 显示支付弹窗
        this.showPayModal = true
      } catch (error) {
        this.showToast(error.message || '订单创建失败', 'danger')
      } finally {
        this.submitting = false
      }
    },
    
    async handlePay() {
      if (this.paying || !this.currentOrderId) return
      
      this.paying = true
      
      try {
        // 模拟支付
        await this.payOrder(this.currentOrderId)
        
        // 支付成功后清除购物车中已购买的商品
        this.checkoutItems.forEach(item => {
          this.removeFromCart({ id: item.id, spec: item.spec })
        })
        
        this.showPayModal = false
        this.showToast('支付成功', 'success')
        
        // 跳转到订单列表
        setTimeout(() => {
          this.$router.replace('/orders')
        }, 800)
      } catch (error) {
        this.showToast(error.message || '支付失败，请重试', 'danger')
      } finally {
        this.paying = false
      }
    },
    
    closePayModal() {
      this.showPayModal = false
      // 取消支付，跳转到订单列表
      this.showToast('订单已创建，请尽快支付', 'warning')
      setTimeout(() => {
        this.$router.replace('/orders')
      }, 800)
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
.checkout-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: 80px;
}

.checkout-content {
  padding: $space-base;
  padding-top: #{$navbar-height + $space-base};
}

// 地址区块
.address-section {
  background-color: $color-white;
  border-radius: $radius-lg;
  padding: $space-lg;
  display: flex;
  align-items: center;
  margin-bottom: $space-base;
  box-shadow: $shadow-sm;
  
  .bi-chevron-right {
    font-size: 16px;
    color: $color-gray-400;
    flex-shrink: 0;
  }
}

.address-info {
  flex: 1;
}

.address-header {
  display: flex;
  align-items: center;
  gap: $space-md;
  margin-bottom: $space-sm;
}

.address-name {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-900;
}

.address-phone {
  font-size: $font-size-sm;
  color: $color-gray-600;
}

.address-detail {
  font-size: $font-size-sm;
  color: $color-gray-600;
  line-height: 1.5;
}

.address-empty {
  flex: 1;
  display: flex;
  align-items: center;
  gap: $space-sm;
  
  i {
    font-size: 20px;
    color: $color-gray-400;
  }
  
  span {
    font-size: $font-size-base;
    color: $color-gray-500;
  }
}

// 商品区块
.goods-section {
  background-color: $color-white;
  border-radius: $radius-lg;
  padding: $space-lg;
  margin-bottom: $space-base;
  box-shadow: $shadow-sm;
}

.section-title {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-900;
  margin-bottom: $space-base;
}

.goods-list {
  display: flex;
  flex-direction: column;
  gap: $space-md;
}

.goods-item {
  display: flex;
  padding: $space-sm 0;
  
  &:not(:last-child) {
    border-bottom: 1px solid $color-gray-100;
    padding-bottom: $space-md;
  }
}

.goods-image {
  width: 80px;
  height: 80px;
  border-radius: $radius-md;
  object-fit: cover;
  background-color: $color-gray-100;
  flex-shrink: 0;
}

.goods-info {
  flex: 1;
  margin-left: $space-md;
  display: flex;
  flex-direction: column;
}

.goods-name {
  font-size: $font-size-sm;
  color: $color-gray-800;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.goods-spec {
  font-size: $font-size-xs;
  color: $color-gray-500;
  margin-top: $space-xs;
}

.goods-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: $space-sm;
}

.goods-price {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-900;
}

.goods-quantity {
  font-size: $font-size-sm;
  color: $color-gray-500;
}

// 备注区块
.remark-section {
  background-color: $color-white;
  border-radius: $radius-lg;
  padding: $space-lg;
  margin-bottom: $space-base;
  display: flex;
  align-items: center;
  box-shadow: $shadow-sm;
}

.remark-label {
  font-size: $font-size-base;
  color: $color-gray-800;
  flex-shrink: 0;
  margin-right: $space-base;
}

.remark-input {
  flex: 1;
  border: none;
  font-size: $font-size-sm;
  color: $color-gray-800;
  text-align: right;
  background: transparent;
  
  &::placeholder {
    color: $color-gray-400;
  }
  
  &:focus {
    outline: none;
  }
}

// 金额区块
.amount-section {
  background-color: $color-white;
  border-radius: $radius-lg;
  padding: $space-lg;
  box-shadow: $shadow-sm;
}

.amount-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $space-sm 0;
  
  &:not(:last-child) {
    border-bottom: 1px solid $color-gray-100;
  }
}

.amount-label {
  font-size: $font-size-sm;
  color: $color-gray-600;
}

.amount-value {
  font-size: $font-size-sm;
  color: $color-gray-800;
}

.amount-total {
  padding-top: $space-md;
  
  .amount-label {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $color-gray-900;
  }
  
  .total-price {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
    color: $color-danger;
  }
}

// 底部结算栏
.checkout-footer {
  position: fixed;
  bottom: 0;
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
  align-items: baseline;
}

.total-label {
  font-size: $font-size-sm;
  color: $color-gray-600;
}

.total-amount {
  font-size: 22px;
  font-weight: $font-weight-bold;
  color: $color-danger;
  
  small {
    font-size: 13px;
    font-weight: $font-weight-semibold;
  }
}

.btn-submit {
  height: 44px;
  padding: 0 32px;
  background: $gradient-primary;
  color: $color-white;
  border: none;
  border-radius: $radius-full;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.96);
  }
  
  &:disabled {
    background: $color-gray-300;
    box-shadow: none;
  }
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
