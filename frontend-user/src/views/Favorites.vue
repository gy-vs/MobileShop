<template>
  <div class="favorites-page">
    <NavBar title="我的收藏" :show-back="true" />

    <div class="favorites-content">
      <div v-if="favoriteItems.length > 0" class="favorites-list">
        <div
          v-for="product in favoriteItems"
          :key="product.id"
          class="favorite-item"
        >
          <div class="item-image" @click="goToDetail(product.id)">
            <img :src="product.image" :alt="product.name" />
          </div>
          <div class="item-info" @click="goToDetail(product.id)">
            <div class="item-name">{{ product.name }}</div>
            <div class="item-meta">
              <div class="item-price">
                <span class="price-symbol">¥</span>
                <span class="price-value">{{ Math.floor(product.price) }}</span>
                <span class="price-decimal">.{{ (product.price % 1).toFixed(2).slice(2) }}</span>
                <span v-if="product.originalPrice" class="price-original">
                  ¥{{ product.originalPrice.toFixed(0) }}
                </span>
              </div>
              <div v-if="product.sales" class="item-sales">{{ formatSales(product.sales) }}人付款</div>
            </div>
          </div>
          <div class="item-action" @click.stop="removeFavorite(product.id)">
            <i class="bi bi-heart-fill"></i>
          </div>
        </div>
      </div>
      <Empty
        v-else
        icon="bi-heart"
        text="暂无收藏商品"
        sub-text="快去挑选心仪的商品吧"
        button-text="去逛逛"
        @click="$router.push('/')"
      />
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
  name: 'Favorites',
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

    formatSales(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万+'
      }
      if (num >= 1000) {
        return (num / 1000).toFixed(0) + '千+'
      }
      return num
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
.favorites-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: $tabbar-height;
}

.favorites-content {
  padding-top: $navbar-height;
}

.favorites-list {
  padding: $space-base;
}

.favorite-item {
  display: flex;
  padding: $space-base;
  background-color: $color-white;
  border-radius: $radius-lg;
  margin-bottom: $space-sm;
  box-shadow: $shadow-sm;
  position: relative;
}

.item-image {
  width: 100px;
  height: 100px;
  border-radius: $radius-md;
  overflow: hidden;
  flex-shrink: 0;
  background: $color-gray-100;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.item-info {
  flex: 1;
  margin-left: $space-md;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100px;
}

.item-name {
  font-size: $font-size-sm;
  font-weight: $font-weight-normal;
  color: $color-gray-800;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-meta {
  display: flex;
  flex-direction: column;
  gap: $space-xs;
}

.item-price {
  display: flex;
  align-items: baseline;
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

.item-sales {
  font-size: $font-size-xs;
  color: $color-gray-400;
}

.item-action {
  position: absolute;
  bottom: $space-base;
  right: $space-base;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;

  i {
    font-size: 20px;
    color: $color-danger;
  }

  &:active {
    opacity: 0.7;
  }
}
</style>
