// 收藏模块
const state = {
  items: []  // { id, name, price, image, addTime }
}

const getters = {
  favoriteList: state => state.items,

  favoriteCount: state => state.items.length,

  isFavorite: state => id => {
    return state.items.some(item => item.id === id)
  }
}

const mutations = {
  ADD_FAVORITE(state, product) {
    const existIndex = state.items.findIndex(item => item.id === product.id)
    if (existIndex === -1) {
      state.items.unshift({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        addTime: Date.now()
      })
    }
  },

  REMOVE_FAVORITE(state, id) {
    const index = state.items.findIndex(item => item.id === id)
    if (index > -1) {
      state.items.splice(index, 1)
    }
  },

  CLEAR_FAVORITE(state) {
    state.items = []
  }
}

const actions = {
  toggleFavorite({ commit, getters }, product) {
    if (getters.isFavorite(product.id)) {
      commit('REMOVE_FAVORITE', product.id)
      return false
    } else {
      commit('ADD_FAVORITE', product)
      return true
    }
  },

  addFavorite({ commit }, product) {
    commit('ADD_FAVORITE', product)
  },

  removeFavorite({ commit }, id) {
    commit('REMOVE_FAVORITE', id)
  },

  clearFavorite({ commit }) {
    commit('CLEAR_FAVORITE')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
