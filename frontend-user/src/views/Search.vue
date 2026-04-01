<template>
  <div class="search-page">
    <div class="search-header">
      <div class="back-btn" @click="$router.back()">
        <i class="bi bi-arrow-left"></i>
      </div>
      <div class="search-input-wrapper">
        <i class="bi bi-search search-icon"></i>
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
      <button v-if="!isSearching" class="cancel-btn" @click="$router.back()">取消</button>
      <button v-else class="search-btn" @click="handleSearch">搜索</button>
    </div>

    <div v-if="!isSearching" class="search-content">
      <div v-if="searchHistory.length > 0" class="history-section">
        <div class="section-header">
          <span class="section-title">搜索历史</span>
          <span class="clear-history" @click="showClearConfirm = true">
            <i class="bi bi-trash"></i>
            清空
          </span>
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

      <div class="hot-section">
        <div class="section-header">
          <span class="section-title">热门搜索</span>
        </div>
        <div class="hot-tags">
          <span
            v-for="(item, index) in hotKeywords"
            :key="index"
            class="hot-tag"
            :class="{ 'hot-first': index === 0, 'hot-second': index === 1, 'hot-third': index === 2 }"
            @click="searchByHistory(item)"
          >
            <span class="hot-index">{{ index + 1 }}</span>
            {{ item }}
          </span>
        </div>
      </div>
    </div>

    <div v-else class="search-results">
      <div v-if="searchResults.length > 0" class="results-list">
        <div
          v-for="product in searchResults"
          :key="product.id"
          class="result-item"
          @click="goToDetail(product.id)"
        >
          <img :src="product.image" :alt="product.name" class="result-image" />
          <div class="result-info">
            <div class="result-name">{{ product.name }}</div>
            <div class="result-price">
              <span class="price-symbol">¥</span>
              <span class="price-value">{{ Math.floor(product.price) }}</span>
              <span class="price-decimal">.{{ (product.price % 1).toFixed(2).slice(2) }}</span>
            </div>
            <div v-if="product.sales" class="result-sales">{{ formatSales(product.sales) }}人付款</div>
          </div>
        </div>
      </div>
      <Empty
        v-else
        icon="bi-search"
        text="没有找到相关商品"
        sub-text="换个关键词试试吧"
      />
    </div>

    <ConfirmDialog
      v-model="showClearConfirm"
      title="确认清空"
      message="确定要清空搜索历史吗？"
      icon="bi-trash"
      confirm-text="清空"
      @confirm="clearHistory"
    />
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { products } from '@/mock/products'
import Empty from '@/components/Empty.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'

export default {
  name: 'Search',
  components: {
    Empty,
    ConfirmDialog
  },
  data() {
    return {
      keyword: '',
      isSearching: false,
      searchResults: [],
      showClearConfirm: false,
      hotKeywords: ['T恤', '运动鞋', '耳机', '护肤', '背包', '手表']
    }
  },
  computed: {
    ...mapGetters('search', ['searchHistory'])
  },
  mounted() {
    this.$nextTick(() => {
      this.$refs.searchInput.focus()
    })
  },
  methods: {
    ...mapActions('search', ['addHistory', 'clearHistory']),

    handleInput() {
      if (!this.keyword) {
        this.isSearching = false
        this.searchResults = []
      }
    },

    handleSearch() {
      if (!this.keyword.trim()) return
      this.addHistory(this.keyword)
      this.performSearch()
    },

    performSearch() {
      const kw = this.keyword.toLowerCase()
      this.searchResults = products.filter(p => 
        p.name.toLowerCase().includes(kw)
      )
      this.isSearching = true
    },

    searchByHistory(keyword) {
      this.keyword = keyword
      this.addHistory(keyword)
      this.performSearch()
    },

    clearKeyword() {
      this.keyword = ''
      this.isSearching = false
      this.searchResults = []
      this.$nextTick(() => {
        this.$refs.searchInput.focus()
      })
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
  box-shadow: $shadow-sm;
}

.back-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  i {
    font-size: 20px;
    color: $color-gray-700;
  }
}

.search-input-wrapper {
  flex: 1;
  height: 38px;
  background-color: $color-gray-100;
  border-radius: $radius-full;
  display: flex;
  align-items: center;
  padding: 0 $space-base;
  transition: all $transition-fast;

  &:focus-within {
    background-color: $color-white;
    box-shadow: 0 0 0 2px $color-gray-200;
  }

  .search-icon {
    color: $color-gray-400;
    font-size: 16px;
    flex-shrink: 0;
  }

  input {
    flex: 1;
    margin: 0 $space-sm;
    font-size: $font-size-base;
    color: $color-gray-800;
    background: transparent;
    border: none;
    outline: none;

    &::placeholder {
      color: $color-gray-400;
    }
  }

  .clear-btn {
    color: $color-gray-400;
    cursor: pointer;
    flex-shrink: 0;
    transition: color $transition-fast;

    &:active {
      color: $color-gray-600;
    }
  }
}

.cancel-btn,
.search-btn {
  font-size: $font-size-base;
  color: $color-gray-600;
  background: none;
  border: none;
  padding: 0;
  flex-shrink: 0;
}

.search-btn {
  color: $color-primary;
  font-weight: $font-weight-medium;
}

.search-content {
  padding-top: $navbar-height;
  padding-bottom: $space-lg;
}

.history-section,
.hot-section {
  background-color: $color-white;
  padding: $space-base;
  margin-bottom: $space-sm;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: $space-md;
}

.section-title {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-800;
}

.clear-history {
  font-size: $font-size-sm;
  color: $color-gray-400;
  display: flex;
  align-items: center;
  gap: $space-xs;
}

.history-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
}

.history-tag {
  padding: $space-sm $space-base;
  background-color: $color-gray-100;
  color: $color-gray-700;
  font-size: $font-size-sm;
  border-radius: $radius-full;
  transition: all $transition-fast;

  &:active {
    background-color: $color-gray-200;
  }
}

.hot-tags {
  display: flex;
  flex-direction: column;
  gap: $space-md;
}

.hot-tag {
  display: flex;
  align-items: center;
  gap: $space-md;
  font-size: $font-size-sm;
  color: $color-gray-700;
  transition: color $transition-fast;

  &:active {
    color: $color-gray-900;
  }

  &.hot-first .hot-index {
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
  }

  &.hot-second .hot-index {
    background: linear-gradient(135deg, #ffa502 0%, #ff7f50 100%);
  }

  &.hot-third .hot-index {
    background: linear-gradient(135deg, #ffd93d 0%, #f39c12 100%);
  }
}

.hot-index {
  width: 20px;
  height: 20px;
  background-color: $color-gray-300;
  color: $color-white;
  font-size: 12px;
  font-weight: $font-weight-bold;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.search-results {
  padding-top: $navbar-height;
  background-color: $color-white;
  min-height: calc(100vh - #{$navbar-height});
}

.results-list {
  padding: $space-base;
}

.result-item {
  display: flex;
  padding: $space-base;
  background-color: $color-white;
  border-radius: $radius-lg;
  margin-bottom: $space-sm;
  box-shadow: $shadow-sm;
  transition: all $transition-fast;

  &:active {
    transform: scale(0.98);
    box-shadow: $shadow-xs;
  }
}

.result-image {
  width: 100px;
  height: 100px;
  border-radius: $radius-md;
  object-fit: cover;
  background: $color-gray-100;
  flex-shrink: 0;
}

.result-info {
  flex: 1;
  margin-left: $space-md;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100px;
}

.result-name {
  font-size: $font-size-sm;
  font-weight: $font-weight-normal;
  color: $color-gray-800;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.result-price {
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

.result-sales {
  font-size: $font-size-xs;
  color: $color-gray-400;
}
</style>
