<template>
  <div class="detail-page" v-if="product">
    <!-- 导航栏 -->
    <NavBar title="商品详情" :show-back="true" />
    
    <!-- 内容区域 -->
    <div class="detail-content">
      <!-- 商品图片轮播 -->
      <div class="image-swiper">
        <b-carousel v-model="imageIndex" :interval="0" indicators>
          <b-carousel-slide
            v-for="(img, idx) in product.images"
            :key="idx"
            :img-src="img"
          ></b-carousel-slide>
        </b-carousel>
        <div class="image-counter">{{ imageIndex + 1 }}/{{ product.images.length }}</div>
      </div>
      
      <!-- 商品信息 -->
      <div class="product-info-card">
        <div class="price-row">
          <span class="current-price">
            <small>¥</small>{{ product.price.toFixed(2) }}
          </span>
          <span v-if="product.originalPrice" class="original-price">
            ¥{{ product.originalPrice.toFixed(2) }}
          </span>
          <span v-if="product.tag" class="product-tag">{{ product.tag }}</span>
        </div>
        
        <h1 class="product-title">{{ product.name }}</h1>
        
        <div class="product-meta">
          <span>销量 {{ formatSales(product.sales) }}</span>
          <span>库存 {{ product.stock }}件</span>
        </div>
      </div>
      
      <!-- 规格选择 -->
      <div class="spec-card" @click="showSpecModal = true">
        <span class="spec-label">规格</span>
        <span class="spec-value">
          {{ selectedSpec || '请选择规格' }}
          {{ selectedSize ? ' / ' + selectedSize : '' }}
        </span>
        <i class="bi bi-chevron-right"></i>
      </div>
      
      <!-- 商品详情 -->
      <div class="detail-card">
        <div class="detail-title">商品详情</div>
        <div class="detail-desc">{{ product.description }}</div>
        <div class="detail-images">
          <img
            v-for="(img, idx) in product.images"
            :key="idx"
            :src="img"
            alt="详情图"
          />
        </div>
      </div>
    </div>
    
    <!-- 底部操作栏 -->
    <div class="bottom-bar safe-area-bottom">
      <div class="bar-left">
        <div class="bar-item" @click="$router.push('/')">
          <i class="bi bi-house"></i>
          <span>首页</span>
        </div>
        <div class="bar-item" @click="handleToggleFavorite">
          <i :class="isFavorited ? 'bi bi-heart-fill' : 'bi bi-heart'" class="favorite-icon"></i>
          <span>收藏</span>
        </div>
        <div class="bar-item" @click="$router.push('/cart')">
          <i class="bi bi-cart"></i>
          <span>购物车</span>
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </div>
      </div>
      <div class="bar-right">
        <button class="btn-add-cart" @click="handleAddCart">加入购物车</button>
        <button class="btn-buy-now" @click="handleBuyNow">立即购买</button>
      </div>
    </div>
    
    <!-- 规格选择弹窗 -->
    <b-modal
      v-model="showSpecModal"
      hide-header
      hide-footer
      body-class="spec-modal-body"
    >
      <div class="spec-modal">
        <!-- 顶部拖动指示条 -->
        <div class="modal-drag-handle">
          <span class="drag-bar"></span>
        </div>
        
        <div class="spec-header">
          <img :src="product.image" class="spec-image" />
          <div class="spec-info">
            <div class="spec-price">¥{{ product.price.toFixed(2) }}</div>
            <div class="spec-stock">库存 {{ product.stock }}件</div>
            <div class="spec-selected">
              已选：{{ selectedSpec || '请选择' }} {{ selectedSize }}
            </div>
          </div>
          <i class="bi bi-x-lg" @click="showSpecModal = false"></i>
        </div>
        
        <!-- 颜色规格 -->
        <div v-if="product.specs && product.specs.length" class="spec-group">
          <div class="spec-group-title">颜色</div>
          <div class="spec-options">
            <span
              v-for="spec in product.specs"
              :key="spec"
              class="spec-option"
              :class="{ active: selectedSpec === spec }"
              @click="selectedSpec = spec"
            >
              {{ spec }}
            </span>
          </div>
        </div>
        
        <!-- 尺寸规格 -->
        <div v-if="product.sizes && product.sizes.length" class="spec-group">
          <div class="spec-group-title">尺寸</div>
          <div class="spec-options">
            <span
              v-for="size in product.sizes"
              :key="size"
              class="spec-option"
              :class="{ active: selectedSize === size }"
              @click="selectedSize = size"
            >
              {{ size }}
            </span>
          </div>
        </div>
        
        <!-- 数量 -->
        <div class="spec-group">
          <div class="spec-group-title">数量</div>
          <div class="quantity-selector">
            <button @click="quantity = Math.max(1, quantity - 1)">-</button>
            <span>{{ quantity }}</span>
            <button @click="quantity = Math.min(product.stock, quantity + 1)">+</button>
          </div>
        </div>
        
        <button class="btn btn-primary btn-block confirm-btn" @click="confirmSpec">
          确定
        </button>
      </div>
    </b-modal>
    
  </div>
  
  <div v-else class="loading-page">
    <Loading text="加载中..." />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import Loading from '@/components/Loading.vue'
import { getProductById } from '@/mock/products'
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'ProductDetail',
  components: {
    NavBar,
    Loading
  },
  data() {
    return {
      product: null,
      imageIndex: 0,
      showSpecModal: false,
      selectedSpec: '',
      selectedSize: '',
      quantity: 1
    }
  },
  computed: {
    ...mapGetters('cart', ['cartCount']),
    ...mapGetters('user', ['isLoggedIn']),
    ...mapGetters('favorite', ['isFavorite']),
    isFavorited() {
      return this.product ? this.isFavorite(this.product.id) : false
    }
  },
  created() {
    this.loadProduct()
  },
  methods: {
    ...mapActions('cart', ['addToCart']),
    ...mapActions('favorite', ['toggleFavorite']),
    
    loadProduct() {
      const id = this.$route.params.id
      this.product = getProductById(id)
      
      if (this.product) {
        // 默认选中第一个规格
        if (this.product.specs && this.product.specs.length) {
          this.selectedSpec = this.product.specs[0]
        }
        if (this.product.sizes && this.product.sizes.length) {
          this.selectedSize = this.product.sizes[0]
        }
      }
    },
    
    formatSales(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万'
      }
      return num
    },
    
    handleToggleFavorite() {
      if (!this.isLoggedIn) {
        this.$router.push('/login?redirect=' + this.$route.fullPath)
        return
      }
      
      if (this.product) {
        const wasFavorited = this.isFavorited
        this.toggleFavorite(this.product)
        this.showToast(wasFavorited ? '已取消收藏' : '已收藏', 'success')
      }
    },
    
    handleShare() {
      this.showToast('分享功能开发中', 'warning')
    },
    
    handleAddCart() {
      if (!this.checkSpec()) return
      
      this.addToCart({
        id: this.product.id,
        name: this.product.name,
        price: this.product.price,
        image: this.product.image,
        spec: `${this.selectedSpec}${this.selectedSize ? ' / ' + this.selectedSize : ''}`,
        quantity: this.quantity
      })
      
      this.showSpecModal = false
      this.showToast('已加入购物车', 'success')
    },
    
    handleBuyNow() {
      if (!this.isLoggedIn) {
        this.$router.push('/login?redirect=' + this.$route.fullPath)
        return
      }
      
      if (!this.checkSpec()) return
      
      // 先加入购物车再跳转
      this.handleAddCart()
      this.$router.push('/cart')
    },
    
    checkSpec() {
      if (this.product.specs && this.product.specs.length && !this.selectedSpec) {
        this.showSpecModal = true
        return false
      }
      if (this.product.sizes && this.product.sizes.length && !this.selectedSize) {
        this.showSpecModal = true
        return false
      }
      return true
    },
    
    confirmSpec() {
      if (!this.checkSpec()) {
        this.showToast('请选择完整规格', 'danger')
        return
      }
      this.handleAddCart()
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
.detail-page {
  min-height: 100vh;
  background-color: $color-gray-bg;
  padding-bottom: 66px; // 适配50高度的底部栏
}

.detail-content {
  padding-top: $navbar-height;
}

// 图片轮播
.image-swiper {
  position: relative;
  background-color: $color-white;
  
  ::v-deep .carousel-item img {
    width: 100%;
    height: 375px;
    object-fit: cover;
  }
  
  ::v-deep .carousel-indicators {
    display: none;
  }
}

.image-counter {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background-color: rgba(0, 0, 0, 0.5);
  color: $color-white;
  font-size: $font-size-xs;
  padding: 2px 8px;
  border-radius: $radius-full;
}

// 商品信息卡片
.product-info-card {
  background-color: $color-white;
  padding: $space-base;
  margin-bottom: $space-sm;
}

.price-row {
  display: flex;
  align-items: baseline;
  margin-bottom: $space-md;
}

.current-price {
  font-size: 28px;
  font-weight: 700;
  color: $color-danger;
  
  small {
    font-size: 16px;
  }
}

.original-price {
  margin-left: $space-md;
  font-size: $font-size-sm;
  color: $color-gray-light;
  text-decoration: line-through;
}

.product-tag {
  margin-left: $space-md;
  padding: 2px 8px;
  background-color: #FFEBEE;
  color: $color-danger;
  font-size: $font-size-xs;
  border-radius: $radius-xs;
}

.product-title {
  font-size: $font-size-base;
  font-weight: 500;
  color: $color-gray-dark;
  line-height: 1.5;
  margin-bottom: $space-md;
}

.product-meta {
  display: flex;
  gap: $space-lg;
  font-size: $font-size-xs;
  color: $color-gray-light;
}

// 规格选择
.spec-card {
  background-color: $color-white;
  padding: $space-base;
  margin-bottom: $space-sm;
  display: flex;
  align-items: center;
  
  &:active {
    background-color: $color-gray-bg;
  }
}

.spec-label {
  font-size: $font-size-sm;
  color: $color-gray;
  margin-right: $space-base;
}

.spec-value {
  flex: 1;
  font-size: $font-size-sm;
  color: $color-gray-dark;
}

// 商品详情
.detail-card {
  background-color: $color-white;
  padding: $space-base;
}

.detail-title {
  font-size: $font-size-base;
  font-weight: 600;
  color: $color-black;
  margin-bottom: $space-base;
  padding-bottom: $space-md;
  border-bottom: 1px solid $color-gray-border;
}

.detail-desc {
  font-size: $font-size-sm;
  color: $color-gray;
  line-height: 1.8;
  margin-bottom: $space-base;
}

.detail-images {
  img {
    width: 100%;
    margin-bottom: $space-sm;
    border-radius: $radius-sm;
  }
}

// 底部操作栏
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  background-color: $color-white;
  border-top: 1px solid $color-gray-border;
  display: flex;
  align-items: center;
  padding: 2px $space-base;
  z-index: 100;
}

.bar-left {
  display: flex;
  gap: $space-base;
  flex-shrink: 0;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  min-width: 40px;
  padding: 2px 0;
  flex-shrink: 0;
  
  i {
    font-size: 18px;
    color: $color-gray-dark;
  }
  
  .favorite-icon {
    &.bi-heart-fill {
      color: $color-danger;
    }
  }
  
  span {
    font-size: 10px;
    color: $color-gray;
    margin-top: 2px;
    white-space: nowrap;
  }
  
  &:active {
    opacity: 0.7;
  }
}

.cart-badge {
  position: absolute;
  top: -4px;
  right: -8px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background-color: $color-danger;
  color: $color-white !important;
  font-size: 10px !important;
  border-radius: $radius-full;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bar-right {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  gap: $space-sm;
}

.btn-add-cart,
.btn-buy-now {
  height: 36px;
  padding: 0 12px;
  border-radius: $radius-full;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
}

.btn-add-cart {
  background-color: $color-white;
  color: $color-black;
  border: 1px solid $color-black;
}

.btn-buy-now {
  background-color: $color-black;
  color: $color-white;
  border: none;
}

// 规格弹窗
::v-deep .spec-modal-body {
  padding: 0 !important;
}

.spec-modal {
  padding: 0 $space-base $space-base;
  padding-bottom: calc(#{$space-base} + #{$safe-area-bottom});
}

// 顶部拖动指示条
.modal-drag-handle {
  display: flex;
  justify-content: center;
  padding: $space-md 0;
  
  .drag-bar {
    width: 36px;
    height: 4px;
    background-color: $color-gray-border;
    border-radius: 2px;
  }
}

.spec-header {
  display: flex;
  margin-bottom: $space-lg;
  position: relative;
}

.spec-image {
  width: 80px;
  height: 80px;
  border-radius: $radius-sm;
  object-fit: cover;
}

.spec-info {
  flex: 1;
  margin-left: $space-md;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.spec-price {
  font-size: $font-size-xl;
  font-weight: 700;
  color: $color-danger;
}

.spec-stock {
  font-size: $font-size-xs;
  color: $color-gray-light;
  margin: $space-xs 0;
}

.spec-selected {
  font-size: $font-size-xs;
  color: $color-gray;
}

.spec-header .bi-x-lg {
  position: absolute;
  top: 0;
  right: 0;
  font-size: 20px;
  color: $color-gray;
  cursor: pointer;
}

.spec-group {
  margin-bottom: $space-lg;
}

.spec-group-title {
  font-size: $font-size-sm;
  font-weight: 500;
  color: $color-gray-dark;
  margin-bottom: $space-md;
}

.spec-options {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
}

.spec-option {
  padding: $space-sm $space-base;
  background-color: $color-gray-bg;
  border: 1px solid $color-gray-border;
  border-radius: $radius-sm;
  font-size: $font-size-sm;
  color: $color-gray-dark;
  
  &.active {
    background-color: $color-white;
    border-color: $color-black;
    color: $color-black;
  }
}

.quantity-selector {
  display: flex;
  align-items: center;
  
  button {
    width: 36px; // 增加触摸区域
    height: 36px;
    border: 1px solid $color-gray-border;
    background-color: $color-white;
    font-size: 18px;
    color: $color-gray-dark;
    display: flex;
    align-items: center;
    justify-content: center;
    
    &:first-child {
      border-radius: $radius-sm 0 0 $radius-sm;
    }
    
    &:last-child {
      border-radius: 0 $radius-sm $radius-sm 0;
    }
    
    &:active {
      background-color: $color-gray-bg;
    }
  }
  
  span {
    width: 50px;
    height: 36px;
    border-top: 1px solid $color-gray-border;
    border-bottom: 1px solid $color-gray-border;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: $font-size-sm;
  }
}

.confirm-btn {
  margin-top: $space-lg;
  height: 44px;
  font-size: $font-size-base !important;
}

.loading-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
