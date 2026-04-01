<template>
  <div class="search-page">
    <div class="search-header">
      <div class="search-input">
        <i class="bi bi-arrow-left back-btn" @click="$router.back()"></i>
        <i class="bi bi-search"></i>
        <input
          ref="searchInput"
          v-model="keyword"
          type="text"
          placeholder="搜索商品"
          @keyup.enter="handleSearch"
          @input="handleInput"
        />
        <i v-if="keyword" class="bi bi-x-circle-fill clear-btn" @click="clearKeyword"></i>
      </div>
    </div>
    
    <div class="search-content">
      <div v-if="!showResults" class="history-section">
        <div v-if="searchHistory.length > 0" class="history-header">
          <span class="history-title">搜索历史</span>
          <i class="bi bi-trash" @click="handleClearHistory"></i>
        </div>
        
        <div v-if="searchHistory.length > 0" class="history-list">
          <div
            v-for="item in searchHistory"
            :key="item"
            class="history-item"
            @click="handleHistoryClick(item)"
          >
            <i class="bi bi-clock-history"></i>
            <span>{{ item }}</span>
          </div>
        </div>
      </div>
      
      <div v-else class="results-section">
        <div v-if="searchResults.length > 0" class="results-header">
          <span class="results-count">共找到 {{ searchResults.length }} 件商品</span>
        </div>
        
        <div v-if="searchResults.length > 0" class="product-grid">
          <ProductCard
            v-for="product in searchResults"
            :key="product.id"
            :product="product"
          />
        </div>
        
        <Empty v-else icon="bi-search" text="未找到相关商品" sub-text="换个关键词试试吧" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import ProductCard from '@/components/ProductCard.vue'
import Empty from '@/components/Empty.vue'
import { products } from '@/mock/products'

export default {
  name: 'Search',
  components: {
    ProductCard,
    Empty
  },
  data() {
    return {
      keyword: '',
      showResults: false
    }
  },
  computed: {
    ...mapGetters('search', ['searchHistory']),
    
    searchResults() {
      if (!this.keyword) return []
      const kw = this.keyword.toLowerCase()
      return products.filter(p => p.name.toLowerCase().includes(kw))
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.$refs.searchInput.focus()
    })
  },
  methods: {
    ...mapActions('search', ['addHistory', 'clearHistory']),
    
    handleInput() {
      if (this.keyword) {
        this.showResults = true
      } else {
        this.showResults = false
      }
    },
    
    handleSearch() {
      if (this.keyword.trim()) {
        this.addHistory(this.keyword)
        this.showResults = true
      }
    },
    
    clearKeyword() {
      this.keyword = ''
      this.showResults = false
      this.$refs.searchInput.focus()
    },
    
    handleHistoryClick(item) {
      this.keyword = item
      this.handleSearch()
    },
    
    handleClearHistory() {
      this.clearHistory()
    }
  }
}
</script>

<style lang="scss" scoped>
.search-page {
  min-height: 100vh;
  background-color: $color-gray-50;
}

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
  
  .back-btn {
    margin-right: $space-sm;
    color: $color-gray-800;
    cursor: pointer;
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

.search-content {
  padding-top: $navbar-height;
}

.history-section {
  padding: $space-base;
}

.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: $space-md;
  
  .history-title {
    font-size: $font-size-base;
    font-weight: $font-weight-semibold;
    color: $color-gray-800;
  }
  
  > i {
    font-size: 18px;
    color: $color-gray-400;
    cursor: pointer;
    
    &:active {
      color: $color-gray-600;
    }
  }
}

.history-list {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
}

.history-item {
  display: flex;
  align-items: center;
  gap: $space-xs;
  padding: $space-sm $space-base;
  background-color: $color-white;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  color: $color-gray-600;
  cursor: pointer;
  transition: all $transition-fast;
  
  &:active {
    background-color: $color-gray-100;
    transform: scale(0.95);
  }
  
  i {
    font-size: 14px;
    color: $color-gray-400;
  }
}

.results-section {
  padding: $space-base;
}

.results-header {
  margin-bottom: $space-base;
}

.results-count {
  font-size: $font-size-sm;
  color: $color-gray-500;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $space-md;
}
</style>
