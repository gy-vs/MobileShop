// Mock商品数据
export const products = [
  {
    id: 1,
    name: '简约风格纯棉T恤 舒适透气 春夏新款',
    price: 99,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    tag: '热卖',
    sales: 12580,
    stock: 100,
    category: '服饰',
    specs: ['白色', '黑色', '灰色'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: '采用优质纯棉面料，柔软舒适，透气性好。简约百搭款式，适合各种场合穿着。',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 2,
    name: '休闲运动裤 弹力面料 跑步健身必备',
    price: 159,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=400&fit=crop',
    tag: '新品',
    sales: 8920,
    stock: 80,
    category: '裤装',
    specs: ['黑色', '深灰'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    description: '高弹力运动面料，运动无束缚感。速干透气，适合各类运动场景。',
    images: [
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1588361861040-ac9b1018f6d5?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 3,
    name: '轻便跑步鞋 减震透气 专业运动鞋',
    price: 299,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    tag: '促销',
    sales: 5680,
    stock: 50,
    category: '鞋靴',
    specs: ['黑白', '全黑', '灰色'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    description: '专业减震科技，保护双脚。透气网面设计，长时间穿着也舒适。',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 4,
    name: '商务休闲双肩包 大容量 笔记本电脑包',
    price: 199,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    tag: '热卖',
    sales: 3450,
    stock: 120,
    category: '箱包',
    specs: ['黑色', '深蓝'],
    sizes: [],
    description: '大容量设计，可装15.6寸笔记本。防泼水面料，通勤出差都适用。',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 5,
    name: '无线蓝牙耳机 降噪 长续航 高音质',
    price: 259,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    tag: '新品',
    sales: 7820,
    stock: 200,
    category: '数码',
    specs: ['白色', '黑色'],
    sizes: [],
    description: '主动降噪技术，沉浸式音乐体验。30小时超长续航，通勤旅行无忧。',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 6,
    name: '保湿护肤套装 补水滋润 敏感肌适用',
    price: 328,
    originalPrice: 598,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    tag: '促销',
    sales: 4560,
    stock: 80,
    category: '美妆',
    specs: ['清爽型', '滋润型'],
    sizes: [],
    description: '天然植物配方，温和不刺激。深层补水，改善肌肤干燥问题。',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 7,
    name: '北欧风台灯 护眼LED 书桌阅读灯',
    price: 129,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    tag: '',
    sales: 2340,
    stock: 150,
    category: '家居',
    specs: ['白色', '黑色', '原木色'],
    sizes: [],
    description: '无蓝光护眼设计，多档调光。简约北欧风格，提升桌面格调。',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1534105615256-13940a56ff44?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 8,
    name: '智能手表 运动健康监测 防水',
    price: 599,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    tag: '热卖',
    sales: 6780,
    stock: 60,
    category: '数码',
    specs: ['黑色', '银色'],
    sizes: [],
    description: '全天候健康监测，心率、血氧、睡眠一手掌握。50米防水，运动无忧。',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop'
    ]
  }
]

// 分类数据
export const categories = [
  { id: 1, name: '服饰', icon: 'bi-person-standing' },
  { id: 2, name: '裤装', icon: 'bi-scissors' },
  { id: 3, name: '鞋靴', icon: 'bi-lightning-fill' },
  { id: 4, name: '箱包', icon: 'bi-bag-fill' },
  { id: 5, name: '数码', icon: 'bi-phone-fill' },
  { id: 6, name: '美妆', icon: 'bi-droplet-fill' },
  { id: 7, name: '家居', icon: 'bi-lamp-fill' },
  { id: 8, name: '更多', icon: 'bi-grid-3x3-gap-fill' }
]

// 轮播图数据
export const banners = [
  { id: 1, image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=750&h=300&fit=crop', link: '/product/1' },
  { id: 2, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=750&h=300&fit=crop', link: '/product/2' },
  { id: 3, image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=750&h=300&fit=crop', link: '/product/3' }
]

// 根据ID获取商品
export function getProductById(id) {
  return products.find(p => p.id === Number(id))
}

// 根据分类获取商品
export function getProductsByCategory(category) {
  if (!category || category === '全部') {
    return products
  }
  return products.filter(p => p.category === category)
}
