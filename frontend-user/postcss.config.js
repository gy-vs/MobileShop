module.exports = {
  plugins: {
    'postcss-pxtorem': {
      rootValue: 37.5,  // 设计稿宽度375px / 10
      propList: ['*'],
      selectorBlackList: ['.norem']  // 不转换的类名
    }
  }
}
