<template>
  <div class="product-card">
    <div class="product-image" @click="handleClick">
      <img :src="product.image" :alt="product.name" loading="lazy" />
      <span v-if="product.tag" class="product-tag" :class="tagClass">
        {{ product.tag }}
      </span>
      <div class="product-favorite" @click.stop="handleToggleFavorite">
        <i :class="isFavorited ? 'bi bi-heart-fill' : 'bi bi-heart'"></i>
      </div>
    </div>
    <div class="product-info" @click="handleClick">
      <div class="product-name">{{ product.name }}</div>
      <div class="product-meta">
        <div class="product-price-row">
          <span class="price-symbol">¥</span>
          <span class="price-value">{{ formatPrice(product.price)[0] }}</span>
          <span class="price-decimal">.{{ formatPrice(product.price)[1] }}</span>
          <span v-if="product.originalPrice" class="price-original">
            ¥{{ product.originalPrice.toFixed(0) }}
          </span>
        </div>
        <div v-if="product.sales" class="product-sales">
          {{ formatSales(product.sales) }}人付款
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  computed: {
    ...mapGetters('user', ['isLoggedIn']),
    ...mapGetters('favorite', ['isFavorite']),
    isFavorited() {
      return this.isFavorite(this.product.id)
    },
    tagClass() {
      const tagMap = {
        '热卖': 'tag-hot',
        '新品': 'tag-new',
        '促销': 'tag-sale'
      }
      return tagMap[this.product.tag] || 'tag-default'
    }
  },
  methods: {
    ...mapActions('favorite', ['toggleFavorite']),
    handleClick() {
      this.$router.push(`/product/${this.product.id}`)
    },
    handleToggleFavorite() {
      if (!this.isLoggedIn) {
        this.$router.push('/login?redirect=' + this.$route.fullPath)
        return
      }
      this.toggleFavorite(this.product)
    },
    formatPrice(price) {
      const parts = price.toFixed(2).split('.')
      return parts
    },
    formatSales(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万+'
      }
      if (num >= 1000) {
        return (num / 1000).toFixed(0) + '千+'
      }
      return num
    }
  }
}
</script>

<style lang="scss" scoped>
.product-card {
  background-color: $color-white;
  border-radius: $radius-lg;
  overflow: hidden;
  transition: all $transition-fast;
  box-shadow: $shadow-sm;
  
  &:active {
    transform: scale(0.97);
    box-shadow: $shadow-xs;
  }
}

.product-image {
  position: relative;
  width: 100%;
  padding-top: 100%;
  background: linear-gradient(180deg, $color-gray-100 0%, $color-gray-50 100%);
  
  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-base;
  }
}

.product-favorite {
  position: absolute;
  top: $space-sm;
  right: $space-sm;
  width: 28px;
  height: 28px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: $blur-sm;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
  transform: scale(1);
  transition: all $transition-fast;
  z-index: 10;
  
  i {
    font-size: 14px;
    color: $color-gray-500;
    
    &.bi-heart-fill {
      color: $color-danger;
    }
  }
}

.product-tag {
  position: absolute;
  top: $space-sm;
  left: $space-sm;
  padding: 4px 8px;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  border-radius: $radius-sm;
  letter-spacing: 0.5px;
  
  &.tag-hot {
    background: linear-gradient(135deg, #ff6b6b 0%, $color-danger 100%);
    color: $color-white;
  }
  
  &.tag-new {
    background: $gradient-primary;
    color: $color-white;
  }
  
  &.tag-sale {
    background: linear-gradient(135deg, #ffd93d 0%, #ff6b6b 100%);
    color: $color-white;
  }
  
  &.tag-default {
    background: rgba(0, 0, 0, 0.6);
    color: $color-white;
  }
}

.product-info {
  padding: $space-md $space-md $space-base;
}

.product-name {
  font-size: $font-size-sm;
  font-weight: $font-weight-normal;
  color: $color-gray-800;
  line-height: 1.5;
  height: 3em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: $space-sm;
}

.product-meta {
  display: flex;
  flex-direction: column;
  gap: $space-xs;
}

.product-price-row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 2px;
}

.price-symbol {
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  color: $color-danger;
}

.price-value {
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  color: $color-danger;
  line-height: 1;
}

.price-decimal {
  font-size: $font-size-sm;
  font-weight: $font-weight-semibold;
  color: $color-danger;
}

.price-original {
  font-size: $font-size-xs;
  color: $color-gray-400;
  text-decoration: line-through;
  margin-left: $space-xs;
}

.product-sales {
  font-size: $font-size-xs;
  color: $color-gray-400;
}
</style>
