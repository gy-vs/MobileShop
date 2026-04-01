// 搜索模块
const MAX_HISTORY = 10

const state = {
  history: []
}

const getters = {
  searchHistory: state => state.history
}

const mutations = {
  ADD_HISTORY(state, keyword) {
    if (!keyword || keyword.trim() === '') return

    const cleanKeyword = keyword.trim()
    // 移除已存在的相同记录
    const index = state.history.findIndex(item => item === cleanKeyword)
    if (index > -1) {
      state.history.splice(index, 1)
    }
    // 添加到最前面
    state.history.unshift(cleanKeyword)
    // 限制最大数量
    if (state.history.length > MAX_HISTORY) {
      state.history.pop()
    }
  },

  CLEAR_HISTORY(state) {
    state.history = []
  },

  REMOVE_HISTORY_ITEM(state, index) {
    if (index >= 0 && index < state.history.length) {
      state.history.splice(index, 1)
    }
  }
}

const actions = {
  addHistory({ commit }, keyword) {
    commit('ADD_HISTORY', keyword)
  },

  clearHistory({ commit }) {
    commit('CLEAR_HISTORY')
  },

  removeHistoryItem({ commit }, index) {
    commit('REMOVE_HISTORY_ITEM', index)
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
