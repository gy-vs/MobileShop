<template>
  <div class="favorites-page">
    <NavBar title="我的收藏" :show-back="true" />

    <div class="favorites-content">
      <div v-if="favoriteList.length > 0" class="product-grid">
        <div v-for="item in favoriteList" :key="item.id" class="product-item">
          <div class="item-image" @click="goToDetail(item.id)">
            <img :src="item.image" :alt="item.name" />
          </div>
          <div class="item-info" @click="goToDetail(item.id)">
            <div class="item-name">{{ item.name }}</div>
            <div class="item-price">
              <span class="price-symbol">¥</span>
              <span class="price-value">{{ item.price.toFixed(2) }}</span>
            </div>
          </div>
          <div class="item-favorite" @click.stop="removeFavorite(item.id)">
            <i class="bi bi-heart-fill"></i>
          </div>
        </div>
      </div>

      <Empty
        v-else
        icon="bi-heart"
        text="暂无收藏商品"
        sub-text="快去收藏心仪的商品吧"
        button-text="去逛逛"
        @click="$router.push('/')"
      />
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import Empty from '@/components/Empty.vue'
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'FavoriteList',
  components: {
    NavBar,
    Empty
  },
  computed: {
    ...mapGetters('favorite', ['favoriteList'])
  },
  methods: {
    ...mapActions('favorite', ['removeFavorite']),

    goToDetail(id) {
      this.$router.push(`/product/${id}`)
    },

    removeFavorite(id) {
      this.removeFavorite(id)
      this.showToast('已取消收藏', 'info')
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
}

.favorites-content {
  padding-top: $navbar-height;
  padding-bottom: $space-base;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $space-base;
  padding: $space-base;
}

.product-item {
  position: relative;
  background-color: $color-white;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  transition: all $transition-fast;

  &:active {
    transform: scale(0.97);
    box-shadow: $shadow-xs;
  }
}

.item-image {
  width: 100%;
  padding-top: 100%;
  position: relative;
  background: linear-gradient(180deg, $color-gray-100 0%, $color-gray-50 100%);

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.item-info {
  padding: $space-md;
}

.item-name {
  font-size: $font-size-sm;
  color: $color-gray-800;
  line-height: 1.5;
  height: 3em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: $space-sm;
}

.item-price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: $font-size-xs;
  font-weight: $font-weight-semibold;
  color: $color-danger;
}

.price-value {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  color: $color-danger;
  line-height: 1;
}

.item-favorite {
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
  cursor: pointer;
  transition: all $transition-fast;
  z-index: 10;

  i {
    font-size: 14px;
    color: $color-danger;
  }

  &:active {
    transform: scale(0.9);
  }
}
</style>
