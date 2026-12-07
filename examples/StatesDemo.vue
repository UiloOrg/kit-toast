<script setup lang="ts">
import { UToast } from '@uilo/kit-toast';

const items = [
  { type: 'info', message: '正在同步配置' },
  { type: 'success', message: '已保存到全部设备' },
  { type: 'warning', message: '下载将在稍后继续' },
  { type: 'danger', message: '校验未通过，请重试' },
] as const;
</script>

<template>
  <div class="toast-states">
    <UToast
      v-for="item in items"
      :key="item.type"
      inline
      show-icon
      plain
      :type="item.type"
      :message="item.message"
    />
  </div>
</template>

<style scoped>
.toast-states {
  display: grid;
  gap: var(--uilo-space-2);
  width: min(var(--uilo-size-420), 100%);
}
</style>
