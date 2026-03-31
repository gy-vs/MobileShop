// 购物车模块
const state = {
  items: []  // { id, name, price, image, spec, quantity, selected }
}

const getters = {
  // 购物车商品列表
  cartItems: state => state.items,
  
  // 购物车商品数量
  cartCount: state => state.items.reduce((sum, item) => sum + item.quantity, 0),
  
  // 选中的商品
  selectedItems: state => state.items.filter(item => item.selected),
  
  // 选中商品总价
  selectedTotal: state => {
    return state.items
      .filter(item => item.selected)
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
  },
  
  // 是否全选
  isAllSelected: state => {
    return state.items.length > 0 && state.items.every(item => item.selected)
  },
  
  // 选中数量
  selectedCount: state => {
    return state.items
      .filter(item => item.selected)
      .reduce((sum, item) => sum + item.quantity, 0)
  }
}

const mutations = {
  // 添加商品
  ADD_ITEM(state, product) {
    const existItem = state.items.find(item => 
      item.id === product.id && item.spec === product.spec
    )
    
    if (existItem) {
      existItem.quantity += product.quantity || 1
    } else {
      state.items.push({
        ...product,
        quantity: product.quantity || 1,
        selected: true
      })
    }
  },
  
  // 移除商品
  REMOVE_ITEM(state, { id, spec }) {
    const index = state.items.findIndex(item => 
      item.id === id && item.spec === spec
    )
    if (index > -1) {
      state.items.splice(index, 1)
    }
  },
  
  // 更新数量
  UPDATE_QUANTITY(state, { id, spec, quantity }) {
    const item = state.items.find(item => 
      item.id === id && item.spec === spec
    )
    if (item) {
      item.quantity = Math.max(1, quantity)
    }
  },
  
  // 切换选中状态
  TOGGLE_SELECTED(state, { id, spec }) {
    const item = state.items.find(item => 
      item.id === id && item.spec === spec
    )
    if (item) {
      item.selected = !item.selected
    }
  },
  
  // 全选/取消全选
  TOGGLE_ALL(state, selected) {
    state.items.forEach(item => {
      item.selected = selected
    })
  },
  
  // 清空购物车
  CLEAR_CART(state) {
    state.items = []
  },
  
  // 移除选中商品
  REMOVE_SELECTED(state) {
    state.items = state.items.filter(item => !item.selected)
  }
}

const actions = {
  addToCart({ commit }, product) {
    commit('ADD_ITEM', product)
  },
  
  removeFromCart({ commit }, payload) {
    commit('REMOVE_ITEM', payload)
  },
  
  updateQuantity({ commit }, payload) {
    commit('UPDATE_QUANTITY', payload)
  },
  
  toggleSelected({ commit }, payload) {
    commit('TOGGLE_SELECTED', payload)
  },
  
  toggleAll({ commit }, selected) {
    commit('TOGGLE_ALL', selected)
  },
  
  clearCart({ commit }) {
    commit('CLEAR_CART')
  },
  
  checkout({ commit, getters }) {
    // 模拟结算
    return new Promise((resolve) => {
      const selectedItems = getters.selectedItems
      const total = getters.selectedTotal
      
      setTimeout(() => {
        commit('REMOVE_SELECTED')
        resolve({ items: selectedItems, total })
      }, 500)
    })
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
