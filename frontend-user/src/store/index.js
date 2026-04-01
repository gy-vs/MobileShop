import Vue from 'vue'
import Vuex from 'vuex'
import createPersistedState from 'vuex-persistedstate'

// 模块
import user from './modules/user'
import cart from './modules/cart'
import address from './modules/address'
import order from './modules/order'
import search from './modules/search'
import favorite from './modules/favorite'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    user,
    cart,
    address,
    order,
    search,
    favorite
  },
  plugins: [
    createPersistedState({
      key: 'mobileshop',
      paths: ['user', 'cart', 'address', 'order', 'search', 'favorite']  // 持久化所有模块
    })
  ]
})
