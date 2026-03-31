<template>
  <div class="address-edit-page">
    <!-- 导航栏 -->
    <NavBar :title="isEdit ? '编辑地址' : '新增地址'" :show-back="true" />
    
    <!-- 表单 -->
    <div class="form-content">
      <div class="form-section">
        <div class="form-item">
          <label>收货人</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="请输入收货人姓名"
            maxlength="20"
          />
        </div>
        
        <div class="form-item">
          <label>手机号码</label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="请输入手机号码"
            maxlength="11"
          />
        </div>
        
        <div class="form-item">
          <label>所在地区</label>
          <div class="region-select" @click="showRegionPicker = true">
            <span v-if="regionText" class="region-value">{{ regionText }}</span>
            <span v-else class="region-placeholder">请选择省/市/区</span>
            <i class="bi bi-chevron-right"></i>
          </div>
        </div>
        
        <div class="form-item form-item-textarea">
          <label>详细地址</label>
          <textarea
            v-model="form.detail"
            placeholder="请输入详细地址，如街道、门牌号等"
            maxlength="200"
            rows="3"
          ></textarea>
        </div>
      </div>
      
      <div class="form-section">
        <div class="form-item form-item-switch">
          <label>设为默认地址</label>
          <div
            class="switch"
            :class="{ active: form.isDefault }"
            @click="form.isDefault = !form.isDefault"
          >
            <div class="switch-thumb"></div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 保存按钮 -->
    <div class="form-footer safe-area-bottom">
      <button class="btn-save" :disabled="saving" @click="handleSave">
        <Loading v-if="saving" size="small" />
        <span v-else>保存</span>
      </button>
    </div>
    
    <!-- 地区选择器 -->
    <div v-if="showRegionPicker" class="picker-mask" @click="showRegionPicker = false">
      <div class="picker-container" @click.stop>
        <div class="picker-header">
          <span class="picker-cancel" @click="showRegionPicker = false">取消</span>
          <span class="picker-title">选择地区</span>
          <span class="picker-confirm" @click="confirmRegion">确定</span>
        </div>
        <div class="picker-content">
          <div class="picker-columns">
            <div class="picker-column">
              <div
                v-for="province in provinces"
                :key="province"
                class="picker-option"
                :class="{ active: tempRegion.province === province }"
                @click="selectProvince(province)"
              >
                {{ province }}
              </div>
            </div>
            <div class="picker-column">
              <div
                v-for="city in cities"
                :key="city"
                class="picker-option"
                :class="{ active: tempRegion.city === city }"
                @click="selectCity(city)"
              >
                {{ city }}
              </div>
            </div>
            <div class="picker-column">
              <div
                v-for="district in districts"
                :key="district"
                class="picker-option"
                :class="{ active: tempRegion.district === district }"
                @click="selectDistrict(district)"
              >
                {{ district }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import Loading from '@/components/Loading.vue'
import { mapGetters, mapActions } from 'vuex'

// 模拟地区数据
const regionData = {
  '北京市': {
    '北京市': ['东城区', '西城区', '朝阳区', '丰台区', '石景山区', '海淀区', '顺义区', '通州区', '大兴区', '昌平区']
  },
  '上海市': {
    '上海市': ['黄浦区', '徐汇区', '长宁区', '静安区', '普陀区', '虹口区', '杨浦区', '闵行区', '宝山区', '嘉定区', '浦东新区']
  },
  '广东省': {
    '广州市': ['越秀区', '荔湾区', '海珠区', '天河区', '白云区', '黄埔区', '番禺区', '花都区', '南沙区'],
    '深圳市': ['罗湖区', '福田区', '南山区', '宝安区', '龙岗区', '盐田区', '龙华区', '坪山区', '光明区'],
    '东莞市': ['东城街道', '南城街道', '万江街道', '莞城街道', '虎门镇', '长安镇', '塘厦镇']
  },
  '浙江省': {
    '杭州市': ['上城区', '下城区', '江干区', '拱墅区', '西湖区', '滨江区', '萧山区', '余杭区'],
    '宁波市': ['海曙区', '江北区', '北仑区', '镇海区', '鄞州区', '奉化区'],
    '温州市': ['鹿城区', '龙湾区', '瓯海区', '洞头区', '瑞安市', '乐清市']
  },
  '江苏省': {
    '南京市': ['玄武区', '秦淮区', '建邺区', '鼓楼区', '浦口区', '栖霞区', '雨花台区', '江宁区'],
    '苏州市': ['虎丘区', '吴中区', '相城区', '姑苏区', '吴江区', '昆山市', '常熟市'],
    '无锡市': ['锡山区', '惠山区', '滨湖区', '梁溪区', '新吴区', '江阴市', '宜兴市']
  }
}

export default {
  name: 'AddressEdit',
  components: {
    NavBar,
    Loading
  },
  data() {
    return {
      isEdit: false,
      addressId: null,
      saving: false,
      showRegionPicker: false,
      form: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        detail: '',
        isDefault: false
      },
      tempRegion: {
        province: '',
        city: '',
        district: ''
      }
    }
  },
  computed: {
    ...mapGetters('address', ['allAddresses']),
    
    // 检查必填项是否都已填写（不验证格式）
    isFormValid() {
      return this.form.name.trim() && 
             this.form.phone.trim() && 
             this.form.province && 
             this.form.city && 
             this.form.district && 
             this.form.detail.trim()
    },
    
    regionText() {
      if (this.form.province && this.form.city && this.form.district) {
        return `${this.form.province} ${this.form.city} ${this.form.district}`
      }
      return ''
    },
    
    provinces() {
      return Object.keys(regionData)
    },
    
    cities() {
      if (this.tempRegion.province && regionData[this.tempRegion.province]) {
        return Object.keys(regionData[this.tempRegion.province])
      }
      return []
    },
    
    districts() {
      if (this.tempRegion.province && this.tempRegion.city) {
        return regionData[this.tempRegion.province]?.[this.tempRegion.city] || []
      }
      return []
    }
  },
  created() {
    this.initForm()
  },
  
  // 监听路由变化，处理从编辑返回新增的情况
  watch: {
    '$route.query.id': {
      handler() {
        this.initForm()
      }
    }
  },
  methods: {
    ...mapActions('address', ['addAddress', 'updateAddress']),
    
    // 初始化表单
    initForm() {
      const id = this.$route.query.id
      if (id) {
        this.isEdit = true
        this.addressId = id
        this.loadAddress(id)
      } else {
        // 新增模式：重置表单
        this.isEdit = false
        this.addressId = null
        this.resetForm()
      }
    },
    
    // 重置表单数据
    resetForm() {
      this.form = {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        detail: '',
        isDefault: false
      }
      this.tempRegion = {
        province: '',
        city: '',
        district: ''
      }
      this.saving = false
    },
    
    // 验证手机号格式
    validatePhone() {
      const phone = this.form.phone.trim()
      if (!phone) {
        return { valid: false, message: '请输入手机号码' }
      }
      if (!/^\d+$/.test(phone)) {
        return { valid: false, message: '手机号只能包含数字' }
      }
      if (phone.length !== 11) {
        return { valid: false, message: '请输入11位手机号' }
      }
      if (!/^1[3-9]\d{9}$/.test(phone)) {
        return { valid: false, message: '请输入正确的手机号格式' }
      }
      return { valid: true, message: '' }
    },
    
    loadAddress(id) {
      const address = this.allAddresses.find(a => a.id === id)
      if (address) {
        this.form = { ...address }
        this.tempRegion = {
          province: address.province,
          city: address.city,
          district: address.district
        }
      }
    },
    
    selectProvince(province) {
      this.tempRegion.province = province
      this.tempRegion.city = ''
      this.tempRegion.district = ''
      // 自动选择第一个城市
      const cities = Object.keys(regionData[province] || {})
      if (cities.length > 0) {
        this.tempRegion.city = cities[0]
        // 自动选择第一个区
        const districts = regionData[province][cities[0]] || []
        if (districts.length > 0) {
          this.tempRegion.district = districts[0]
        }
      }
    },
    
    selectCity(city) {
      this.tempRegion.city = city
      this.tempRegion.district = ''
      // 自动选择第一个区
      const districts = regionData[this.tempRegion.province]?.[city] || []
      if (districts.length > 0) {
        this.tempRegion.district = districts[0]
      }
    },
    
    selectDistrict(district) {
      this.tempRegion.district = district
    },
    
    confirmRegion() {
      if (this.tempRegion.province && this.tempRegion.city && this.tempRegion.district) {
        this.form.province = this.tempRegion.province
        this.form.city = this.tempRegion.city
        this.form.district = this.tempRegion.district
        this.showRegionPicker = false
      } else {
        this.showToast('请选择完整的地区', 'warning')
      }
    },
    
    async handleSave() {
      // 逐个验证字段并提示
      if (!this.form.name.trim()) {
        this.showToast('请输入收货人姓名', 'warning')
        return
      }
      
      // 验证手机号
      const phoneValidation = this.validatePhone()
      if (!phoneValidation.valid) {
        this.showToast(phoneValidation.message, 'warning')
        return
      }
      
      if (!this.form.province || !this.form.city || !this.form.district) {
        this.showToast('请选择所在地区', 'warning')
        return
      }
      
      if (!this.form.detail.trim()) {
        this.showToast('请输入详细地址', 'warning')
        return
      }
      
      this.saving = true
      
      try {
        if (this.isEdit) {
          await this.updateAddress({
            ...this.form,
            id: this.addressId
          })
          this.showToast('地址更新成功', 'success')
        } else {
          await this.addAddress(this.form)
          this.showToast('地址添加成功', 'success')
        }
        
        setTimeout(() => {
          this.$router.back()
        }, 500)
      } catch (error) {
        this.showToast(error.message || '保存失败', 'danger')
      } finally {
        this.saving = false
      }
    },
    
    showToast(message, variant = 'success') {
      this.$bvToast.toast(message, {
        variant: variant,
        solid: true,
        autoHideDelay: 1500,
        toaster: 'b-toaster-top-center',
        noCloseButton: true
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.address-edit-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: 100px;
}

.form-content {
  padding: $space-base;
  padding-top: #{$navbar-height + $space-base};
}

.form-section {
  background-color: $color-white;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  margin-bottom: $space-base;
  overflow: hidden;
}

// 使用固定行高实现垂直居中对齐
.form-item {
  display: flex;
  padding: 0 $space-lg;
  height: 56px;
  line-height: 56px; // 统一行高，确保左右对齐
  border-bottom: 1px solid $color-gray-100;
  
  &:last-child {
    border-bottom: none;
  }
  
  label {
    width: 72px;
    height: 56px;
    line-height: 56px; // 与容器一致
    font-size: $font-size-sm;
    color: $color-gray-700;
    flex-shrink: 0;
  }
  
  input {
    flex: 1;
    height: 56px;
    line-height: 56px; // 与容器一致
    border: none;
    font-size: $font-size-sm;
    color: $color-gray-900;
    background: transparent;
    padding: 0;
    margin: 0;
    
    &::placeholder {
      color: $color-gray-400;
    }
    
    &:focus {
      outline: none;
    }
  }
}

.form-item-textarea {
  flex-direction: column;
  align-items: flex-start;
  height: auto !important; // 覆盖固定高度
  line-height: normal !important; // 覆盖固定行高
  padding: $space-base $space-lg;
  
  label {
    height: 24px;
    line-height: 24px;
    margin-bottom: $space-sm;
  }
  
  textarea {
    width: 100%;
    min-height: 72px;
    border: none;
    font-size: $font-size-sm;
    color: $color-gray-900;
    background: transparent;
    resize: none;
    line-height: 1.5;
    padding: 0;
    
    &::placeholder {
      color: $color-gray-400;
    }
    
    &:focus {
      outline: none;
    }
  }
}

.form-item-switch {
  display: flex;
  align-items: center; // 垂直居中
  justify-content: space-between;
  height: 56px;
  line-height: normal !important; // 覆盖固定行高，让 align-items 生效
  
  label {
    width: auto;
    height: auto;
    line-height: 1.4;
  }
}

.region-select {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  line-height: 56px; // 与容器一致
  
  .region-value {
    font-size: $font-size-sm;
    color: $color-gray-900;
    line-height: 56px;
  }
  
  .region-placeholder {
    font-size: $font-size-sm;
    color: $color-gray-400;
    line-height: 56px;
  }
  
  .bi-chevron-right {
    font-size: 14px;
    color: $color-gray-400;
    line-height: 56px;
  }
}

// 开关
.switch {
  width: 50px;
  height: 30px;
  background-color: $color-gray-300;
  border-radius: $radius-full;
  position: relative;
  transition: all $transition-base;
  
  &.active {
    background: $gradient-primary;
  }
  
  .switch-thumb {
    width: 26px;
    height: 26px;
    background-color: $color-white;
    border-radius: 50%;
    position: absolute;
    top: 2px;
    left: 2px;
    box-shadow: $shadow-sm;
    transition: all $transition-base;
  }
  
  &.active .switch-thumb {
    left: 22px;
  }
}

// 底部按钮
.form-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: $space-base;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: $blur-md;
  -webkit-backdrop-filter: $blur-md;
  box-shadow: $shadow-up-md;
}

.btn-save {
  width: 100%;
  height: 50px;
  background: $gradient-primary;
  color: $color-white;
  border: none;
  border-radius: $radius-lg;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all $transition-fast;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:active {
    transform: scale(0.98);
  }
  
  &:disabled {
    background: $color-gray-300;
    box-shadow: none;
  }
}

// 地区选择器
.picker-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
}

.picker-container {
  width: 100%;
  background-color: $color-white;
  border-radius: $radius-xl $radius-xl 0 0;
  overflow: hidden;
}

.picker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $space-base $space-lg;
  border-bottom: 1px solid $color-gray-100;
}

.picker-cancel, .picker-confirm {
  font-size: $font-size-base;
  padding: $space-sm;
}

.picker-cancel {
  color: $color-gray-500;
}

.picker-confirm {
  color: $color-gray-900;
  font-weight: $font-weight-medium;
}

.picker-title {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-900;
}

.picker-content {
  height: 250px;
}

.picker-columns {
  display: flex;
  height: 100%;
}

.picker-column {
  flex: 1;
  height: 100%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  
  &:not(:last-child) {
    border-right: 1px solid $color-gray-100;
  }
}

.picker-option {
  padding: $space-md $space-base;
  font-size: $font-size-sm;
  color: $color-gray-600;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all $transition-fast;
  
  &.active {
    color: $color-gray-900;
    font-weight: $font-weight-medium;
    background-color: $color-gray-50;
  }
  
  &:active {
    background-color: $color-gray-100;
  }
}
</style>
