<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { showToast } from '@uilo/kit-toast';

const show = (): void => {
  for (const message of ['已保存', '已同步', '已完成']) {
    showToast({ message, type: 'success', position: 'bottom', duration: 2500 });
  }
};
</script>

<template>
  <UButton variant="secondary" @click="show">显示三个提示</UButton>
</template>
