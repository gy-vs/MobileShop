<template>
  <div class="favorite-page">
    <NavBar title="我的收藏" :show-back="true" />
    
    <div class="favorite-content">
      <div v-if="favoriteItems.length > 0" class="product-list">
        <div
          v-for="item in favoriteItems"
          :key="item.id"
          class="product-item"
        >
          <div class="product-image-wrapper" @click="goToDetail(item.id)">
            <img :src="item.image" :alt="item.name" class="product-image" />
          </div>
          <div class="product-info">
            <div class="product-name" @click="goToDetail(item.id)">{{ item.name }}</div>
            <div class="product-bottom">
              <div class="product-price">
                <span class="price-symbol">¥</span>
                <span class="price-value">{{ Math.floor(item.price) }}</span>
                <span class="price-decimal">.{{ (item.price % 1).toFixed(2).slice(2) }}</span>
              </div>
              <i class="bi bi-heart-fill delete-btn" @click="removeFavorite(item.id)"></i>
            </div>
          </div>
        </div>
      </div>
      
      <Empty v-else icon="bi-heart" text="暂无收藏商品" sub-text="快去收藏心仪的商品吧" />
    </div>
    
    <TabBar />
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'
import Empty from '@/components/Empty.vue'

export default {
  name: 'Favorite',
  components: {
    NavBar,
    TabBar,
    Empty
  },
  computed: {
    ...mapGetters('favorite', ['favoriteItems'])
  },
  methods: {
    ...mapActions('favorite', ['removeFavorite']),
    
    goToDetail(id) {
      this.$router.push(`/product/${id}`)
    },
    
    removeFavorite(id) {
      this.removeFavorite(id)
      this.showToast('已取消收藏', 'success')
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
.favorite-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: $tabbar-height;
}

.favorite-content {
  padding-top: $navbar-height;
}

.product-list {
  padding: $space-base;
  display: flex;
  flex-direction: column;
  gap: $space-base;
}

.product-item {
  display: flex;
  padding: $space-md;
  background-color: $color-white;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.98);
    box-shadow: $shadow-xs;
  }
}

.product-image-wrapper {
  flex-shrink: 0;
}

.product-image {
  width: 100px;
  height: 100px;
  border-radius: $radius-md;
  object-fit: cover;
  background: $color-gray-100;
}

.product-info {
  flex: 1;
  margin-left: $space-md;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100px;
}

.product-name {
  font-size: $font-size-sm;
  font-weight: $font-weight-normal;
  color: $color-gray-800;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  cursor: pointer;
}

.product-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
}

.product-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: $font-size-xs;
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
  font-size: $font-size-xs;
  font-weight: $font-weight-semibold;
  color: $color-danger;
}

.delete-btn {
  font-size: 20px;
  color: $color-danger;
  cursor: pointer;
  padding: $space-sm;
  margin: -#{$space-sm};
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.9);
  }
}
</style>
