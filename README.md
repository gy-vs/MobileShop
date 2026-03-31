# MobileShop - 移动端电商H5

> 基于 Vue.js + Bootstrap + BootstrapVue 的移动端电商客户端

## 🚀 How To Run

```bash
# Docker 一键启动（首次需要构建）
docker compose up --build

# 后续启动
docker compose up

# 停止服务
docker compose down
```

**访问地址**: http://localhost:8080

**测试账号**:
| 账号 | 密码 |
|------|------|
| `13800138000` | `123456` |

> 也可以通过注册页面创建新账号

## 📱 功能模块

- ✅ 用户登录/注册
- ✅ 首页（轮播、分类、推荐商品）
- ✅ 商品详情
- ✅ 购物车
- ✅ 结算下单
- ✅ 订单管理
- ✅ 收货地址管理
- ✅ 个人中心

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 2.x |
| 路由 | Vue Router 3.x |
| 状态管理 | Vuex 3.x |
| UI框架 | Bootstrap 4 + BootstrapVue 2 |
| 样式 | SCSS |
| 构建 | Vue CLI 4 |

## 📁 项目结构

```
├── docs/                           # 项目文档
│   ├── Requirements.md             # 需求文档
│   ├── DesignSpec.md               # 设计规范
│   └── Roadmap.md                  # 开发路线图
├── frontend-user/                  # 前端项目
│   ├── public/
│   │   ├── favicon.ico             # 网站图标
│   │   └── index.html              # HTML模板
│   ├── src/
│   │   ├── assets/                 # 静态资源
│   │   │   └── styles/
│   │   │       ├── global.scss     # 全局样式
│   │   │       └── variables.scss  # SCSS变量
│   │   ├── components/             # 公共组件
│   │   │   ├── ConfirmDialog.vue   # 确认对话框
│   │   │   ├── Empty.vue           # 空状态组件
│   │   │   ├── Loading.vue         # 加载组件
│   │   │   ├── NavBar.vue          # 顶部导航栏
│   │   │   ├── ProductCard.vue     # 商品卡片
│   │   │   └── TabBar.vue          # 底部标签栏
│   │   ├── mock/                   # Mock数据
│   │   │   └── products.js         # 商品/分类/轮播数据
│   │   ├── router/                 # 路由配置
│   │   │   └── index.js
│   │   ├── store/                  # Vuex状态管理
│   │   │   ├── index.js            # Store入口
│   │   │   └── modules/
│   │   │       ├── address.js      # 收货地址模块
│   │   │       ├── cart.js         # 购物车模块
│   │   │       ├── order.js        # 订单模块
│   │   │       └── user.js         # 用户模块
│   │   ├── views/                  # 页面组件
│   │   │   ├── Home.vue            # 首页
│   │   │   ├── Category.vue        # 分类页
│   │   │   ├── ProductDetail.vue   # 商品详情
│   │   │   ├── Cart.vue            # 购物车
│   │   │   ├── Checkout.vue        # 结算页
│   │   │   ├── OrderList.vue       # 订单列表
│   │   │   ├── Address.vue         # 地址列表
│   │   │   ├── AddressEdit.vue     # 地址编辑
│   │   │   ├── Profile.vue         # 个人中心
│   │   │   ├── Login.vue           # 登录页
│   │   │   ├── Register.vue        # 注册页
│   │   │   └── About.vue           # 关于我们
│   │   ├── App.vue                 # 根组件
│   │   └── main.js                 # 应用入口
│   ├── babel.config.js             # Babel配置
│   ├── vue.config.js               # Vue CLI配置
│   ├── postcss.config.js           # PostCSS配置
│   ├── package.json                # 依赖配置
│   ├── Dockerfile                  # Docker镜像构建
│   └── nginx.conf                  # Nginx配置
├── docker-compose.yml              # Docker编排
├── .gitignore                      # Git忽略规则
├── .sop                            # SOP标识文件
└── README.md                       # 项目说明
```

## ⚠️ Mock 数据说明

**本项目当前使用 Mock 数据运行，无需后端服务。** 以下功能均为前端模拟实现：

| 功能模块 | Mock 实现位置 | 说明 |
|----------|---------------|------|
| 商品数据 | `src/mock/products.js` | 商品列表、详情、分类、轮播图 |
| 用户登录/注册 | `src/store/modules/user.js` | 预设账号 + 注册账号验证，数据存储在 localStorage |
| 购物车 | `src/store/modules/cart.js` | 数据持久化到 localStorage |
| 订单管理 | `src/store/modules/order.js` | 订单创建、支付模拟（始终成功） |
| 收货地址 | `src/store/modules/address.js` | 数据持久化到 localStorage |

### 如何替换为真实 API

1. **创建 API 层**：新建 `src/api/` 目录，封装各模块的 HTTP 请求
2. **安装 Axios**：`npm install axios`
3. **修改 Store Actions**：将 Mock 逻辑替换为真实 API 调用

示例（以用户登录为例）：

```javascript
// src/api/user.js
import axios from 'axios'

export function login(username, password) {
  return axios.post('/api/user/login', { username, password })
}

// src/store/modules/user.js
import { login } from '@/api/user'

const actions = {
  async login({ commit }, { username, password }) {
    const { data } = await login(username, password)
    commit('SET_USER', data.user)
    commit('SET_TOKEN', data.token)
    return data
  }
}
```

## 📝 开发命令

```bash
cd frontend-user

# 安装依赖
npm install

# 开发模式
npm run serve

# 生产构建
npm run build
```

## 📄 License

MIT
