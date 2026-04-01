const state = {
  history: []
}

const getters = {
  searchHistory: state => state.history
}

const mutations = {
  ADD_HISTORY(state, keyword) {
    const index = state.history.indexOf(keyword)
    if (index > -1) {
      state.history.splice(index, 1)
    }
    state.history.unshift(keyword)
    if (state.history.length > 10) {
      state.history.pop()
    }
  },
  
  CLEAR_HISTORY(state) {
    state.history = []
  }
}

const actions = {
  addHistory({ commit }, keyword) {
    if (keyword && keyword.trim()) {
      commit('ADD_HISTORY', keyword.trim())
    }
  },
  
  clearHistory({ commit }) {
    commit('CLEAR_HISTORY')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
