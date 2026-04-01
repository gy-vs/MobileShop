const state = {
  items: []
}

const getters = {
  favoriteItems: state => state.items,
  favoriteCount: state => state.items.length,
  isFavorite: state => (productId) => {
    return state.items.some(item => item.id === productId)
  }
}

const mutations = {
  ADD_FAVORITE(state, product) {
    if (!state.items.some(item => item.id === product.id)) {
      state.items.unshift({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        originalPrice: product.originalPrice,
        tag: product.tag,
        sales: product.sales,
        addTime: Date.now()
      })
    }
  },
  REMOVE_FAVORITE(state, productId) {
    const index = state.items.findIndex(item => item.id === productId)
    if (index > -1) {
      state.items.splice(index, 1)
    }
  },
  CLEAR_FAVORITES(state) {
    state.items = []
  }
}

const actions = {
  addFavorite({ commit }, product) {
    commit('ADD_FAVORITE', product)
  },
  removeFavorite({ commit }, productId) {
    commit('REMOVE_FAVORITE', productId)
  },
  toggleFavorite({ state, commit }, product) {
    const isFav = state.items.some(item => item.id === product.id)
    if (isFav) {
      commit('REMOVE_FAVORITE', product.id)
    } else {
      commit('ADD_FAVORITE', product)
    }
  },
  clearFavorites({ commit }) {
    commit('CLEAR_FAVORITES')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
