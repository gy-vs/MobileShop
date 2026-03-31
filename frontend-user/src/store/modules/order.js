// 订单模块
const state = {
  orders: [],  // 订单列表
  currentOrder: null  // 当前订单（用于支付等）
}

// 订单状态枚举
export const ORDER_STATUS = {
  PENDING_PAYMENT: 'pending_payment',  // 待支付
  PAID: 'paid',  // 已支付
  SHIPPED: 'shipped',  // 已发货
  COMPLETED: 'completed',  // 已完成
  CANCELLED: 'cancelled'  // 已取消
}

// 订单状态文本映射
export const ORDER_STATUS_TEXT = {
  [ORDER_STATUS.PENDING_PAYMENT]: '待支付',
  [ORDER_STATUS.PAID]: '已支付',
  [ORDER_STATUS.SHIPPED]: '已发货',
  [ORDER_STATUS.COMPLETED]: '已完成',
  [ORDER_STATUS.CANCELLED]: '已取消'
}

const getters = {
  // 所有订单
  allOrders: state => state.orders,
  
  // 当前订单
  currentOrder: state => state.currentOrder,
  
  // 订单数量
  orderCount: state => state.orders.length
}

const mutations = {
  // 设置订单列表
  SET_ORDERS(state, orders) {
    state.orders = orders
  },
  
  // 添加订单
  ADD_ORDER(state, order) {
    state.orders.unshift(order)
  },
  
  // 更新订单状态
  UPDATE_ORDER_STATUS(state, { orderId, status }) {
    const order = state.orders.find(o => o.id === orderId)
    if (order) {
      order.status = status
    }
  },
  
  // 设置当前订单
  SET_CURRENT_ORDER(state, order) {
    state.currentOrder = order
  },
  
  // 清除当前订单
  CLEAR_CURRENT_ORDER(state) {
    state.currentOrder = null
  }
}

const actions = {
  // 获取订单列表
  fetchOrders({ commit }) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 返回已保存的订单列表
        resolve(state.orders)
      }, 200)
    })
  },
  
  // 创建订单
  createOrder({ commit }, orderData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const order = {
          id: 'ORDER_' + Date.now(),
          orderNo: 'SN' + Date.now(),
          ...orderData,
          status: ORDER_STATUS.PENDING_PAYMENT,
          createTime: new Date().toISOString()
        }
        
        commit('ADD_ORDER', order)
        commit('SET_CURRENT_ORDER', order)
        
        resolve({ success: true, order })
      }, 300)
    })
  },
  
  // 支付订单（模拟支付）
  payOrder({ commit, state }, orderId) {
    return new Promise((resolve, reject) => {
      const order = state.orders.find(o => o.id === orderId)
      if (!order) {
        reject(new Error('订单不存在'))
        return
      }
      
      // 模拟支付过程（Mock始终成功）
      setTimeout(() => {
        commit('UPDATE_ORDER_STATUS', { orderId, status: ORDER_STATUS.PAID })
        resolve({ success: true, message: '支付成功' })
      }, 1500)
    })
  },
  
  // 取消订单
  cancelOrder({ commit }, orderId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('UPDATE_ORDER_STATUS', { orderId, status: ORDER_STATUS.CANCELLED })
        resolve({ success: true, message: '订单已取消' })
      }, 300)
    })
  },
  
  // 确认收货
  confirmReceive({ commit }, orderId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        commit('UPDATE_ORDER_STATUS', { orderId, status: ORDER_STATUS.COMPLETED })
        resolve({ success: true, message: '已确认收货' })
      }, 300)
    })
  },
  
  // 清除当前订单
  clearCurrentOrder({ commit }) {
    commit('CLEAR_CURRENT_ORDER')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
