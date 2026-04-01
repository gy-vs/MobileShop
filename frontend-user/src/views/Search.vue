<template>
  <div class="search-page">
    <!-- 搜索头部 -->
    <div class="search-header">
      <i class="bi bi-arrow-left back-btn" @click="$router.back()"></i>
      <div class="search-input-wrapper">
        <i class="bi bi-search search-icon"></i>
        <input
          ref="searchInput"
          v-model="keyword"
          type="text"
          placeholder="搜索商品"
          @keyup.enter="doSearch"
          @input="handleInput"
        />
        <i v-if="keyword" class="bi bi-x-circle-fill clear-btn" @click="clearKeyword"></i>
      </div>
      <button class="search-btn" @click="doSearch">搜索</button>
    </div>

    <div class="search-content">
      <!-- 搜索历史 -->
      <div v-if="!hasSearched && searchHistory.length > 0" class="history-section">
        <div class="section-header">
          <span class="section-title">搜索历史</span>
          <i class="bi bi-trash clear-history-btn" @click="showClearConfirm = true"></i>
        </div>
        <div class="history-tags">
          <span
            v-for="(item, index) in searchHistory"
            :key="index"
            class="history-tag"
            @click="searchByHistory(item)"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <!-- 搜索结果 -->
      <div v-if="hasSearched" class="result-section">
        <div v-if="searchResults.length > 0" class="result-stats">
          共找到 {{ searchResults.length }} 件相关商品
        </div>

        <div v-if="searchResults.length > 0" class="product-grid">
          <ProductCard
            v-for="product in searchResults"
            :key="product.id"
            :product="product"
          />
        </div>

        <Empty
          v-else
          icon="bi-search"
          text="暂无相关商品"
          sub-text="换个关键词试试吧"
        />
      </div>
    </div>

    <!-- 清空历史确认对话框 -->
    <ConfirmDialog
      v-model="showClearConfirm"
      title="清空历史"
      message="确定要清空所有搜索历史吗？"
      icon="bi bi-trash"
      confirm-text="清空"
      @confirm="clearHistory"
    />
  </div>
</template>

<script>
import Empty from '@/components/Empty.vue'
import ProductCard from '@/components/ProductCard.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { products } from '@/mock/products'
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'Search',
  components: {
    Empty,
    ProductCard,
    ConfirmDialog
  },
  data() {
    return {
      keyword: '',
      hasSearched: false,
      showClearConfirm: false
    }
  },
  computed: {
    ...mapGetters('search', ['searchHistory']),

    searchResults() {
      if (!this.keyword) {
        return []
      }
      const kw = this.keyword.toLowerCase().trim()
      return products.filter(p => p.name.toLowerCase().includes(kw))
    }
  },
  mounted() {
    this.$nextTick(() => {
      if (this.$refs.searchInput) {
        this.$refs.searchInput.focus()
      }
    })
  },
  methods: {
    ...mapActions('search', ['addHistory', 'clearHistory', 'removeHistoryItem']),

    handleInput() {
      if (this.hasSearched && !this.keyword) {
        this.hasSearched = false
      }
    },

    doSearch() {
      if (!this.keyword || !this.keyword.trim()) {
        return
      }
      this.addHistory(this.keyword.trim())
      this.hasSearched = true
    },

    searchByHistory(item) {
      this.keyword = item
      this.doSearch()
    },

    clearKeyword() {
      this.keyword = ''
      this.hasSearched = false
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
  background-color: $color-white;
  padding: 0 $space-base;
  display: flex;
  align-items: center;
  gap: $space-base;
  z-index: 100;
  border-bottom: 1px solid $color-gray-100;
}

.back-btn {
  font-size: 20px;
  color: $color-gray-700;
  cursor: pointer;
  flex-shrink: 0;
}

.search-input-wrapper {
  flex: 1;
  height: 36px;
  background-color: $color-gray-100;
  border-radius: $radius-full;
  display: flex;
  align-items: center;
  padding: 0 $space-base;
  position: relative;

  &:focus-within {
    background-color: $color-white;
    box-shadow: 0 0 0 2px $color-gray-200;
  }

  .search-icon {
    font-size: 16px;
    color: $color-gray-400;
    flex-shrink: 0;
  }

  input {
    flex: 1;
    margin: 0 $space-sm;
    font-size: $font-size-base;
    color: $color-gray-800;
    background: transparent;

    &::placeholder {
      color: $color-gray-400;
    }
  }

  .clear-btn {
    color: $color-gray-400;
    cursor: pointer;
    font-size: 16px;
    transition: color $transition-fast;

    &:active {
      color: $color-gray-600;
    }
  }
}

.search-btn {
  flex-shrink: 0;
  padding: 8px 16px;
  background: $gradient-primary;
  color: $color-white;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  border: none;
  border-radius: $radius-full;
}

.search-content {
  padding-top: $navbar-height;
}

.history-section {
  padding: $space-base;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: $space-base;
}

.section-title {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-800;
}

.clear-history-btn {
  font-size: 16px;
  color: $color-gray-400;
  cursor: pointer;
  transition: color $transition-fast;

  &:active {
    color: $color-gray-600;
  }
}

.history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
}

.history-tag {
  padding: 8px 16px;
  background-color: $color-white;
  border: 1px solid $color-gray-200;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  color: $color-gray-600;
  cursor: pointer;
  transition: all $transition-fast;

  &:active {
    background-color: $color-gray-100;
    border-color: $color-gray-300;
  }
}

.result-section {
  padding: $space-base;
}

.result-stats {
  font-size: $font-size-sm;
  color: $color-gray-500;
  margin-bottom: $space-base;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $space-md;
}
</style>
