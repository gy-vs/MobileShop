// 用户模块

// 初始化预设账号
const PRESET_USERS = [
  {
    id: '1001',
    username: '13800138000',
    password: '123456',
    nickname: '测试用户',
    avatar: '',
    phone: '13800138000'
  }
]

// 从 localStorage 获取已注册用户列表
const getRegisteredUsers = () => {
  const users = localStorage.getItem('registered_users')
  return users ? JSON.parse(users) : []
}

// 保存注册用户到 localStorage
const saveRegisteredUsers = (users) => {
  localStorage.setItem('registered_users', JSON.stringify(users))
}

// 获取所有有效用户（预设 + 注册）
const getAllUsers = () => {
  return [...PRESET_USERS, ...getRegisteredUsers()]
}

const state = {
  token: '',
  userInfo: {
    id: '',
    username: '',
    nickname: '',
    avatar: '',
    phone: ''
  }
}

const getters = {
  isLoggedIn: state => !!state.token,
  userInfo: state => state.userInfo,
  nickname: state => state.userInfo.nickname || state.userInfo.username || '未登录'
}

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token
  },
  SET_USER_INFO(state, userInfo) {
    state.userInfo = { ...state.userInfo, ...userInfo }
  },
  CLEAR_USER(state) {
    state.token = ''
    state.userInfo = {
      id: '',
      username: '',
      nickname: '',
      avatar: '',
      phone: ''
    }
  }
}

const actions = {
  // 登录
  login({ commit }, { username, password }) {
    return new Promise((resolve, reject) => {
      // 模拟登录延迟
      setTimeout(() => {
        if (!username || !password) {
          reject(new Error('请输入账号和密码'))
          return
        }
        
        // 查找用户（预设账号 + 注册账号）
        const allUsers = getAllUsers()
        const user = allUsers.find(u => u.username === username && u.password === password)
        
        if (user) {
          // 登录成功
          const userInfo = {
            id: user.id,
            username: user.username,
            nickname: user.nickname,
            avatar: user.avatar,
            phone: user.phone
          }
          commit('SET_TOKEN', 'mock_token_' + Date.now())
          commit('SET_USER_INFO', userInfo)
          resolve(userInfo)
        } else {
          // 账号或密码错误
          reject(new Error('账号或密码错误'))
        }
      }, 500)
    })
  },
  
  // 注册
  register({ commit }, { username, password }) {
    return new Promise((resolve, reject) => {
      // 模拟注册延迟
      setTimeout(() => {
        if (!username || !password) {
          reject(new Error('注册信息不完整'))
          return
        }
        
        // 检查账号是否已存在
        const allUsers = getAllUsers()
        const existingUser = allUsers.find(u => u.username === username)
        
        if (existingUser) {
          reject(new Error('该账号已被注册'))
          return
        }
        
        // 创建新用户
        const newUser = {
          id: 'USER_' + Date.now(),
          username: username,
          password: password,
          nickname: username,
          avatar: '',
          phone: username
        }
        
        // 保存到已注册用户列表
        const registeredUsers = getRegisteredUsers()
        registeredUsers.push(newUser)
        saveRegisteredUsers(registeredUsers)
        
        resolve({ message: '注册成功' })
      }, 500)
    })
  },
  
  // 退出登录
  logout({ commit }) {
    commit('CLEAR_USER')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
