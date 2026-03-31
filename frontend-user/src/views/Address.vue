<template>
  <div class="address-page">
    <!-- 导航栏 -->
    <NavBar title="收货地址" :show-back="true" />
    
    <!-- 地址列表 -->
    <div class="address-content">
      <div v-if="addresses.length > 0" class="address-list">
        <div
          v-for="addr in addresses"
          :key="addr.id"
          class="address-item"
          @click="handleSelectAddress(addr)"
        >
          <div class="address-main">
            <div class="address-header">
              <span class="address-name">{{ addr.name }}</span>
              <span class="address-phone">{{ addr.phone }}</span>
              <span v-if="addr.id === defaultAddressId" class="address-tag">默认</span>
            </div>
            <div class="address-detail">
              {{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}
            </div>
          </div>
          
          <div class="address-actions">
            <div
              class="action-default"
              @click.stop="handleSetDefault(addr)"
            >
              <i :class="['bi', addr.id === defaultAddressId ? 'bi-check-circle-fill' : 'bi-circle']"></i>
              <span>默认</span>
            </div>
            <div class="action-edit" @click.stop="handleEdit(addr)">
              <i class="bi bi-pencil"></i>
              <span>编辑</span>
            </div>
            <div class="action-delete" @click.stop="handleDelete(addr)">
              <i class="bi bi-trash"></i>
              <span>删除</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 空状态 -->
      <div v-else class="address-empty">
        <Empty
          icon="bi-geo-alt"
          text="暂无收货地址"
          button-text="添加地址"
          @click="handleAdd"
        />
      </div>
    </div>
    
    <!-- 添加按钮 -->
    <div class="address-footer safe-area-bottom">
      <button class="btn-add" @click="handleAdd">
        <i class="bi bi-plus-lg"></i>
        新增收货地址
      </button>
    </div>
    
    <!-- 删除确认对话框 -->
    <ConfirmDialog
      v-model="showDeleteConfirm"
      title="删除地址"
      message="确定要删除该收货地址吗？"
      type="danger"
      icon="bi bi-trash"
      confirm-text="删除"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import Empty from '@/components/Empty.vue'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { mapGetters, mapActions, mapState } from 'vuex'

export default {
  name: 'Address',
  components: {
    NavBar,
    Empty,
    ConfirmDialog
  },
  data() {
    return {
      showDeleteConfirm: false,
      pendingDeleteId: null,
      selectMode: false  // 是否为选择模式（从结算页进入）
    }
  },
  computed: {
    ...mapGetters('address', ['allAddresses']),
    ...mapState('address', ['defaultAddressId']),
    
    addresses() {
      return this.allAddresses
    }
  },
  created() {
    // 检查是否为选择模式
    this.selectMode = this.$route.query.select === 'true'
    this.fetchAddresses()
  },
  methods: {
    ...mapActions('address', ['fetchAddresses', 'deleteAddress', 'setDefaultAddress']),
    
    handleAdd() {
      this.$router.push('/address/edit')
    },
    
    handleEdit(addr) {
      this.$router.push(`/address/edit?id=${addr.id}`)
    },
    
    handleDelete(addr) {
      this.pendingDeleteId = addr.id
      this.showDeleteConfirm = true
    },
    
    async confirmDelete() {
      if (this.pendingDeleteId) {
        await this.deleteAddress(this.pendingDeleteId)
        this.showToast('地址已删除', 'success')
        this.pendingDeleteId = null
      }
    },
    
    async handleSetDefault(addr) {
      if (addr.id !== this.defaultAddressId) {
        await this.setDefaultAddress(addr.id)
        this.showToast('已设为默认地址', 'success')
      }
    },
    
    handleSelectAddress(addr) {
      if (this.selectMode) {
        // 选择模式：返回选中的地址
        this.$router.replace({
          path: '/checkout',
          query: { addressId: addr.id }
        })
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
.address-page {
  min-height: 100vh;
  background-color: $color-gray-50;
  padding-bottom: 80px;
}

.address-content {
  padding: $space-base;
  padding-top: #{$navbar-height + $space-base};
}

.address-list {
  display: flex;
  flex-direction: column;
  gap: $space-md;
}

.address-item {
  background-color: $color-white;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  overflow: hidden;
}

.address-main {
  padding: $space-base $space-lg;
}

.address-header {
  display: flex;
  align-items: center;
  gap: $space-md;
  margin-bottom: $space-sm;
}

.address-name {
  font-size: $font-size-base;
  font-weight: $font-weight-semibold;
  color: $color-gray-900;
}

.address-phone {
  font-size: $font-size-sm;
  color: $color-gray-600;
}

.address-tag {
  font-size: $font-size-xs;
  color: $color-white;
  background: $gradient-primary;
  padding: 2px 8px;
  border-radius: $radius-sm;
}

.address-detail {
  font-size: $font-size-sm;
  color: $color-gray-600;
  line-height: 1.6;
}

.address-actions {
  display: flex;
  border-top: 1px solid $color-gray-100;
  
  > div {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $space-xs;
    padding: $space-md;
    transition: all $transition-fast;
    
    &:not(:last-child) {
      border-right: 1px solid $color-gray-100;
    }
    
    &:active {
      background-color: $color-gray-50;
    }
    
    i {
      font-size: 16px;
    }
    
    span {
      font-size: $font-size-sm;
    }
  }
}

.action-default {
  i {
    color: $color-gray-400;
    
    &.bi-check-circle-fill {
      color: $color-gray-900;
    }
  }
  
  span {
    color: $color-gray-600;
  }
}

.action-edit {
  i, span {
    color: $color-gray-600;
  }
}

.action-delete {
  i, span {
    color: $color-danger;
  }
}

.address-empty {
  padding-top: 60px;
}

// 底部按钮
.address-footer {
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

.btn-add {
  width: 100%;
  height: 50px;
  background: $gradient-primary;
  color: $color-white;
  border: none;
  border-radius: $radius-lg;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $space-sm;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: all $transition-fast;
  
  &:active {
    transform: scale(0.98);
  }
  
  i {
    font-size: 18px;
  }
}
</style>
