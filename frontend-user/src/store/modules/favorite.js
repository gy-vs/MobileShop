const state = {
  items: []
}

const getters = {
  favoriteItems: state => state.items,
  
  favoriteCount: state => state.items.length,
  
  isFavorite: state => id => {
    return state.items.some(item => item.id === Number(id))
  }
}

const mutations = {
  ADD_FAVORITE(state, product) {
    if (!state.items.find(item => item.id === product.id)) {
      state.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      })
    }
  },
  
  REMOVE_FAVORITE(state, id) {
    const index = state.items.findIndex(item => item.id === Number(id))
    if (index > -1) {
      state.items.splice(index, 1)
    }
  },
  
  TOGGLE_FAVORITE(state, product) {
    const index = state.items.findIndex(item => item.id === product.id)
    if (index > -1) {
      state.items.splice(index, 1)
    } else {
      state.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
      })
    }
  }
}

const actions = {
  addFavorite({ commit }, product) {
    commit('ADD_FAVORITE', product)
  },
  
  removeFavorite({ commit }, id) {
    commit('REMOVE_FAVORITE', id)
  },
  
  toggleFavorite({ commit }, product) {
    commit('TOGGLE_FAVORITE', product)
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
