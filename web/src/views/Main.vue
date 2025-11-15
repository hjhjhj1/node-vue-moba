<template>
  <div id="main-container">
    <div class="topbar">
      <div class="container">
        <div class="topbar-left">
          <h1 class="logo">
            <img src="/logo.png" alt="Logo">
            <span class="logo-text">Node-Vue-Moba</span>
          </h1>
        </div>
        <div class="topbar-right">
          <button class="btn bg-primary" @click="showDownloadModal = true">立即下载</button>
        </div>
      </div>
    </div>
    <div class="container main-content">
      <router-view />
    </div>

    <!-- 下载弹窗 -->
    <Modal
      :visible="showDownloadModal"
      @close="closeDownloadModal"
    >
      <div slot="header">
        <h3>下载通用弹窗组件示例</h3>
      </div>
      <div>
        <p>点击下方按钮下载示例文件：</p>
        <p>示例文件包含完整的Modal组件实现和使用示例</p>
      </div>
      <div slot="footer">
        <button class="btn btn-default" @click="closeDownloadModal">关闭</button>
        <button class="btn btn-primary" @click="downloadExample">立即下载</button>
      </div>
    </Modal>
  </div>
</template>

<script>
import Modal from '@/components/Modal.vue'

export default {
  components: {
    Modal
  },
  data() {
    return {
      showDownloadModal: false
    }
  },
  methods: {
    closeDownloadModal() {
      this.showDownloadModal = false
    },
    downloadExample() {
      console.log('downloadExample called');
      // 在新窗口中打开文件，让用户手动下载
      window.open('/modal-example.html', '_blank');
      this.closeDownloadModal();
    }
  }
}
</script>

<style lang="scss">
.topbar {
  position: sticky;
  top: 0;
  z-index: 999;
}
</style>
