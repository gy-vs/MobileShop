<template>
  <div class="home-page">
    <!-- 顶部搜索栏 -->
    <div class="search-header">
      <div class="search-bar" @click="handleSearch">
        <i class="bi bi-search"></i>
        <span>搜索商品、品牌</span>
      </div>
    </div>
    
    <!-- 内容区域 -->
    <div class="home-content">
      <!-- Banner轮播 -->
      <div class="banner-section">
        <b-carousel
          v-model="bannerIndex"
          :interval="4000"
          indicators
          class="banner-carousel"
        >
          <b-carousel-slide
            v-for="banner in banners"
            :key="banner.id"
            :img-src="banner.image"
            @click="handleBannerClick(banner)"
          ></b-carousel-slide>
        </b-carousel>
      </div>
      
      <!-- 分类导航 -->
      <div class="category-section">
        <div class="category-grid">
          <div
            v-for="cat in categories"
            :key="cat.id"
            class="category-item"
            @click="handleCategoryClick(cat)"
          >
            <div class="category-icon" :style="{ background: cat.color || '#f5f5f5' }">
              <i :class="['bi', cat.icon]"></i>
            </div>
            <span class="category-name">{{ cat.name }}</span>
          </div>
        </div>
      </div>
      
      <!-- 功能入口 -->
      <div class="feature-section">
        <div class="feature-card feature-new">
          <div class="feature-content">
            <div class="feature-tag">限时</div>
            <div class="feature-title">新品首发</div>
            <div class="feature-desc">每日上新</div>
          </div>
          <i class="bi bi-box-seam"></i>
        </div>
        <div class="feature-card feature-hot">
          <div class="feature-content">
            <div class="feature-tag">精选</div>
            <div class="feature-title">热卖爆款</div>
            <div class="feature-desc">好物推荐</div>
          </div>
          <i class="bi bi-fire"></i>
        </div>
      </div>
      
      <!-- 推荐商品 -->
      <div class="recommend-section">
        <div class="section-header">
          <div class="section-title">
            <span class="title-text">猜你喜欢</span>
            <span class="title-line"></span>
          </div>
        </div>
        
        <div class="product-grid">
          <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </div>
    
    <!-- 底部TabBar -->
    <TabBar />
  </div>
</template>

<script>
import TabBar from '@/components/TabBar.vue'
import ProductCard from '@/components/ProductCard.vue'
import { products, categories, banners } from '@/mock/products'

export default {
  name: 'Home',
  components: {
    TabBar,
    ProductCard
  },
  data() {
    return {
      bannerIndex: 0,
      banners,
      categories,
      products
    }
  },
  methods: {
    handleSearch() {
      // 跳转搜索页（暂用分类页代替）
      this.$router.push('/category')
    },
    
    handleBannerClick(banner) {
      if (banner.link) {
        this.$router.push(banner.link)
      }
    },
    
    handleCategoryClick(cat) {
      // "更多"跳转到分类页显示全部
      if (cat.name === '更多') {
        this.$router.push('/category')
      } else {
        this.$router.push({
          path: '/category',
          query: { cat: cat.name }
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: #{$tabbar-height + $space-lg};
}

// 顶部搜索栏
.search-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: $navbar-height;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: $blur-md;
  -webkit-backdrop-filter: $blur-md;
  padding: 0 $space-base;
  display: flex;
  align-items: center;
  gap: $space-md;
  z-index: 100;
}

.search-bar {
  flex: 1;
  height: 38px;
  background-color: $color-gray-100;
  border-radius: $radius-full;
  display: flex;
  align-items: center;
  padding: 0 $space-base;
  color: $color-gray-400;
  font-size: $font-size-sm;
  transition: all $transition-fast;
  
  i {
    font-size: 16px;
    margin-right: $space-sm;
  }
  
  &:active {
    background-color: $color-gray-200;
    transform: scale(0.98);
  }
}


// 内容区域
.home-content {
  padding-top: $navbar-height;
}

// Banner
.banner-section {
  padding: $space-base;
  padding-bottom: 0;
}

.banner-carousel {
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-md;
  
  ::v-deep .carousel-item img {
    height: 180px;
    object-fit: cover;
  }
  
  ::v-deep .carousel-indicators {
    margin-bottom: 12px;
    
    li {
      width: 8px;
      height: 8px;
      border-radius: $radius-full;
      background-color: rgba(255, 255, 255, 0.4);
      border: none;
      margin: 0 4px;
      transition: all $transition-fast;
      
      &.active {
        width: 20px;
        background-color: $color-white;
      }
    }
  }
}

// 分类导航
.category-section {
  padding: $space-lg $space-base;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $space-base $space-sm;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  
  &:active {
    .category-icon {
      transform: scale(0.9);
    }
  }
}

.category-icon {
  width: 52px;
  height: 52px;
  background: linear-gradient(145deg, $color-gray-100 0%, $color-white 100%);
  border-radius: $radius-lg;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: $space-sm;
  box-shadow: $shadow-sm;
  transition: transform $transition-fast;
  
  i {
    font-size: 24px;
    color: $color-gray-800;
  }
}

.category-name {
  font-size: $font-size-xs;
  color: $color-gray-600;
  font-weight: $font-weight-medium;
}

// 功能入口
.feature-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $space-md;
  padding: 0 $space-base $space-base;
}

.feature-card {
  position: relative;
  padding: $space-base;
  border-radius: $radius-lg;
  overflow: hidden;
  min-height: 90px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  &.feature-new {
    background: linear-gradient(135deg, #1a1a1a 0%, #404040 100%);
    color: $color-white;
    
    .feature-tag {
      background: rgba(255, 255, 255, 0.2);
    }
  }
  
  &.feature-hot {
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
    color: $color-white;
    
    .feature-tag {
      background: rgba(255, 255, 255, 0.25);
    }
  }
  
  > i {
    font-size: 36px;
    opacity: 0.3;
  }
}

.feature-content {
  position: relative;
  z-index: 1;
}

.feature-tag {
  display: inline-block;
  padding: 2px 8px;
  font-size: $font-size-xs;
  border-radius: $radius-sm;
  margin-bottom: $space-xs;
}

.feature-title {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  margin-bottom: 2px;
}

.feature-desc {
  font-size: $font-size-xs;
  opacity: 0.8;
}

// 推荐商品
.recommend-section {
  padding: $space-base;
  background-color: $color-white;
  border-radius: $radius-xl $radius-xl 0 0;
  min-height: 400px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: $space-lg;
  padding-top: $space-sm;
}

.section-title {
  display: flex;
  align-items: center;
  gap: $space-md;
}

.title-text {
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $color-gray-800;
  letter-spacing: 1px;
}

.title-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, $color-gray-200 0%, transparent 100%);
  max-width: 40px;
  
  &::before {
    content: '';
    display: block;
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, $color-gray-200 100%);
  }
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $space-md;
}
</style>
