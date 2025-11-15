<template>
  <div v-if="visible" class="modal-overlay" @click="handleOverlayClick">
    <div 
      class="modal-container" 
      :class="['modal-type-' + type, containerClass]"
      @click.stop
      ref="container"
    >
      <div 
        class="modal-content" 
        :class="contentClass"
        ref="content"
      >
        <slot name="header"></slot>
        <slot></slot>
        <slot name="footer"></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Modal',
  props: {
    // 是否显示弹窗
    visible: {
      type: Boolean,
      default: false
    },
    // 弹窗类型: center(居中), full(全屏)
    type: {
      type: String,
      default: 'center'
    },
    // 点击遮罩是否关闭
    closeOnOverlay: {
      type: Boolean,
      default: true
    },
    // 按ESC键是否关闭
    closeOnEsc: {
      type: Boolean,
      default: true
    },
    // 容器类名
    containerClass: {
      type: [String, Object, Array],
      default: ''
    },
    // 内容类名
    contentClass: {
      type: [String, Object, Array],
      default: ''
    },
    // 动画持续时间(ms)
    duration: {
      type: Number,
      default: 200
    }
  },
  data() {
    return {
      // 内部显示状态，用于控制动画
      innerVisible: false
    }
  },
  watch: {
    visible(val) {
      if (val) {
        this.openModal()
      } else {
        this.closeModal()
      }
    }
  },
  mounted() {
    if (this.closeOnEsc) {
      document.addEventListener('keydown', this.handleKeyDown)
    }
  },
  beforeDestroy() {
    if (this.closeOnEsc) {
      document.removeEventListener('keydown', this.handleKeyDown)
    }
  },
  methods: {
    openModal() {
      // 确保DOM已渲染
      this.$nextTick(() => {
        this.innerVisible = true
        // 添加动画类
        if (this.$refs.container) {
          this.$refs.container.classList.add('modal-animate-enter')
        }
        if (this.$refs.content) {
          this.$refs.content.classList.add('modal-animate-enter')
        }
        
        // 移除动画类，准备下次动画
        setTimeout(() => {
          if (this.$refs.container) {
            this.$refs.container.classList.remove('modal-animate-enter')
          }
          if (this.$refs.content) {
            this.$refs.content.classList.remove('modal-animate-enter')
          }
        }, this.duration)
      })
    },
    closeModal() {
      // 添加离开动画类
      if (this.$refs.container) {
        this.$refs.container.classList.add('modal-animate-leave')
      }
      if (this.$refs.content) {
        this.$refs.content.classList.add('modal-animate-leave')
      }
      
      // 动画结束后隐藏
      setTimeout(() => {
        this.innerVisible = false
        if (this.$refs.container) {
          this.$refs.container.classList.remove('modal-animate-leave')
        }
        if (this.$refs.content) {
          this.$refs.content.classList.remove('modal-animate-leave')
        }
        this.$emit('close')
        this.$emit('update:visible', false)
      }, this.duration)
    },
    handleOverlayClick() {
      if (this.closeOnOverlay) {
        this.closeModal()
      }
    },
    handleKeyDown(e) {
      if (e.key === 'Escape') {
        this.closeModal()
      }
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  opacity: 0;
  transition: opacity 200ms ease;
}

.modal-overlay.modal-animate-enter {
  opacity: 1;
}

.modal-overlay.modal-animate-leave {
  opacity: 0;
}

.modal-container {
  position: relative;
  width: 100%;
  max-width: 500px;
  margin: 20px;
  transform: scale(0.8);
  transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-container.modal-animate-enter {
  transform: scale(1);
}

.modal-container.modal-animate-leave {
  transform: scale(0.8);
}

.modal-container.modal-type-full {
  max-width: 100%;
  height: 100%;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.modal-container.modal-type-full .modal-content {
  width: 100%;
  height: 100%;
  border-radius: 0;
}

/* 移动端适配 */
@media (max-width: 768px) {
  .modal-container {
    margin: 10px;
    max-width: calc(100% - 20px);
  }
}

.modal-container.modal-type-full {
  margin: 0;
}
  
  .modal-content {
    border-radius: 4px;
  }
</style>