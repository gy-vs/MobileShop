// 收货地址模块
const state = {
  addresses: [],  // 地址列表
  defaultAddressId: null  // 默认地址ID
}

const getters = {
  // 所有地址
  allAddresses: state => state.addresses,
  
  // 默认地址
  defaultAddress: state => {
    if (state.defaultAddressId) {
      return state.addresses.find(addr => addr.id === state.defaultAddressId)
    }
    return state.addresses[0] || null
  },
  
  // 地址数量
  addressCount: state => state.addresses.length
}

const mutations = {
  // 设置地址列表
  SET_ADDRESSES(state, addresses) {
    state.addresses = addresses
  },
  
  // 添加地址
  ADD_ADDRESS(state, address) {
    const newAddress = {
      ...address,
      id: 'addr_' + Date.now()
    }
    
    // 如果是第一个地址或设置为默认，则设为默认地址
    if (state.addresses.length === 0 || address.isDefault) {
      state.defaultAddressId = newAddress.id
    }
    
    state.addresses.push(newAddress)
  },
  
  // 更新地址
  UPDATE_ADDRESS(state, address) {
    const index = state.addresses.findIndex(a => a.id === address.id)
    if (index > -1) {
      state.addresses.splice(index, 1, address)
      
      // 如果设置为默认地址
      if (address.isDefault) {
        state.defaultAddressId = address.id
      }
    }
  },
  
  // 删除地址
  DELETE_ADDRESS(state, addressId) {
    const index = state.addresses.findIndex(a => a.id === addressId)
    if (index > -1) {
      state.addresses.splice(index, 1)
      
      // 如果删除的是默认地址，则重新设置默认地址
      if (state.defaultAddressId === addressId) {
        state.defaultAddressId = state.addresses[0]?.id || null
      }
    }
  },
  
  // 设置默认地址
  SET_DEFAULT_ADDRESS(state, addressId) {
    state.defaultAddressId = addressId
  }
}

const actions = {
  // 获取地址列表（模拟）
  // 由于数据已持久化到 localStorage，这里不再重置数据
  fetchAddresses({ state }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 直接返回已有数据，不清空
        resolve(state.addresses)
      }, 100)
    })
  },
  
  // 添加地址
  addAddress({ commit }, address) {
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('ADD_ADDRESS', address)
        resolve({ success: true, message: '地址添加成功' })
      }, 300)
    })
  },
  
  // 更新地址
  updateAddress({ commit }, address) {
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('UPDATE_ADDRESS', address)
        resolve({ success: true, message: '地址更新成功' })
      }, 300)
    })
  },
  
  // 删除地址
  deleteAddress({ commit }, addressId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('DELETE_ADDRESS', addressId)
        resolve({ success: true, message: '地址删除成功' })
      }, 300)
    })
  },
  
  // 设置默认地址
  setDefaultAddress({ commit }, addressId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('SET_DEFAULT_ADDRESS', addressId)
        resolve({ success: true, message: '已设为默认地址' })
      }, 200)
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
