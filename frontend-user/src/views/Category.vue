<template>
  <div class="category-page">
    <!-- 搜索栏 -->
    <div class="search-header">
      <div class="search-input">
        <i class="bi bi-search"></i>
        <input
          v-model="keyword"
          type="text"
          placeholder="搜索商品"
          @input="handleSearch"
        />
        <i v-if="keyword" class="bi bi-x-circle-fill clear-btn" @click="clearKeyword"></i>
      </div>
    </div>
    
    <div class="category-content">
      <!-- 左侧分类列表 -->
      <div class="category-sidebar">
        <div class="sidebar-scroll">
          <div
            v-for="cat in categoryList"
            :key="cat.id"
            class="sidebar-item"
            :class="{ active: currentCategory === cat.name }"
            @click="selectCategory(cat.name)"
          >
            <span class="sidebar-text">{{ cat.name }}</span>
            <span v-if="currentCategory === cat.name" class="sidebar-indicator"></span>
          </div>
        </div>
      </div>
      
      <!-- 右侧商品列表 -->
      <div class="category-main">
        <!-- 分类标题 -->
        <div class="main-header">
          <span class="category-title">{{ currentCategory }}</span>
          <span class="product-count">{{ filteredProducts.length }}件商品</span>
        </div>
        
        <div v-if="filteredProducts.length > 0" class="product-list">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="product-item"
            @click="goToDetail(product.id)"
          >
            <div class="product-image-wrapper">
              <img :src="product.image" :alt="product.name" class="product-image" />
              <span v-if="product.tag" class="product-tag">{{ product.tag }}</span>
            </div>
            <div class="product-info">
              <div class="product-name">{{ product.name }}</div>
              <div class="product-meta">
                <div class="product-price">
                  <span class="price-symbol">¥</span>
                  <span class="price-value">{{ Math.floor(product.price) }}</span>
                  <span class="price-decimal">.{{ (product.price % 1).toFixed(2).slice(2) }}</span>
                </div>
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
        
        <Empty v-else icon="bi-search" text="暂无相关商品" sub-text="换个关键词试试吧" />
      </div>
    </div>
    
    <TabBar />
  </div>
</template>

<script>
import TabBar from '@/components/TabBar.vue'
import Empty from '@/components/Empty.vue'
import { products, categories } from '@/mock/products'

export default {
  name: 'Category',
  components: {
    TabBar,
    Empty
  },
  data() {
    return {
      keyword: '',
      currentCategory: '全部',
      categoryList: [{ id: 0, name: '全部' }, ...categories.filter(c => c.name !== '更多')],
      products
    }
  },
  computed: {
    filteredProducts() {
      let list = this.products
      
      // 按分类过滤
      if (this.currentCategory && this.currentCategory !== '全部') {
        list = list.filter(p => p.category === this.currentCategory)
      }
      
      // 按关键词过滤
      if (this.keyword) {
        const kw = this.keyword.toLowerCase()
        list = list.filter(p => p.name.toLowerCase().includes(kw))
      }
      
      return list
    }
  },
  created() {
    // 从路由参数获取分类
    const cat = this.$route.query.cat
    if (cat) {
      this.currentCategory = cat
    }
  },
  methods: {
    selectCategory(name) {
      this.currentCategory = name
    },
    
    handleSearch() {
      // 实时搜索，已通过computed实现
    },
    
    clearKeyword() {
      this.keyword = ''
    },
    
    goToDetail(id) {
      this.$router.push(`/product/${id}`)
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
.category-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: $tabbar-height;
}

// 搜索头部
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
  z-index: 100;
}

.search-input {
  flex: 1;
  height: 40px;
  background-color: $color-gray-100;
  border-radius: $radius-md;
  display: flex;
  align-items: center;
  padding: 0 $space-base;
  transition: all $transition-fast;
  
  &:focus-within {
    background-color: $color-white;
    box-shadow: 0 0 0 2px $color-gray-200;
  }
  
  > i {
    color: $color-gray-400;
    font-size: 16px;
    flex-shrink: 0;
  }
  
  input {
    flex: 1;
    margin: 0 $space-sm;
    font-size: $font-size-base;
    color: $color-gray-800;
    
    &::placeholder {
      color: $color-gray-400;
    }
  }
  
  .clear-btn {
    color: $color-gray-400;
    cursor: pointer;
    padding: $space-sm;
    margin: -#{$space-sm};
    transition: color $transition-fast;
    
    &:active {
      color: $color-gray-600;
    }
  }
}

// 内容区域
.category-content {
  display: flex;
  padding-top: $navbar-height;
  min-height: calc(100vh - #{$tabbar-height});
}

// 左侧分类
.category-sidebar {
  width: 88px;
  background-color: $color-gray-100;
  flex-shrink: 0;
  position: sticky;
  top: $navbar-height;
  height: calc(100vh - #{$navbar-height} - #{$tabbar-height});
  overflow: hidden;
}

.sidebar-scroll {
  height: 100%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  
  &::-webkit-scrollbar {
    display: none;
  }
}

.sidebar-item {
  position: relative;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: all $transition-fast;
  
  &.active {
    background-color: $color-white;
    
    .sidebar-text {
      color: $color-gray-900;
      font-weight: $font-weight-semibold;
    }
    
    .sidebar-indicator {
      opacity: 1;
      transform: scaleY(1);
    }
  }
  
  &:active:not(.active) {
    background-color: rgba(0, 0, 0, 0.04);
  }
}

.sidebar-text {
  font-size: $font-size-sm;
  color: $color-gray-500;
  transition: all $transition-fast;
}

.sidebar-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%) scaleY(0.6);
  width: 3px;
  height: 20px;
  background: $gradient-primary;
  border-radius: 0 2px 2px 0;
  opacity: 0;
  transition: all $transition-fast;
}

// 右侧商品
.category-main {
  flex: 1;
  background-color: $color-white;
  padding: $space-base;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: $space-base;
  padding-bottom: $space-sm;
  border-bottom: 1px solid $color-gray-100;
}

.category-title {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-800;
}

.product-count {
  font-size: $font-size-xs;
  color: $color-gray-400;
}

.product-list {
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
  position: relative;
  flex-shrink: 0;
}

.product-image {
  width: 100px;
  height: 100px;
  border-radius: $radius-md;
  object-fit: cover;
  background: $color-gray-100;
}

.product-tag {
  position: absolute;
  top: $space-xs;
  left: $space-xs;
  padding: 2px 6px;
  font-size: 10px;
  font-weight: $font-weight-medium;
  color: $color-white;
  background: linear-gradient(135deg, #ff6b6b 0%, $color-danger 100%);
  border-radius: $radius-xs;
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
}

.product-meta {
  display: flex;
  align-items: baseline;
  gap: $space-sm;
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

.price-original {
  font-size: $font-size-xs;
  color: $color-gray-400;
  text-decoration: line-through;
}

.product-sales {
  font-size: $font-size-xs;
  color: $color-gray-400;
  margin-top: $space-xs;
}
</style>
