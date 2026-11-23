<script setup lang="ts">
import { showToast } from '@uilo/kit-toast';

const show = (): void => {
  for (const message of ['已保存', '已同步', '已完成']) {
    showToast({ message, type: 'success', position: 'bottom', duration: 2500 });
  }
};
</script>

<template>
  <button type="button" class="stack-button" @click="show">显示三个提示</button>
</template>

<style scoped>
.stack-button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}
</style>
