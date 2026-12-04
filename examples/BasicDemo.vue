<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
const closableOpen = ref(false);
</script>

<template>
  <div class="toast-demo">
    <UButton variant="secondary" @click="open = true">显示提示</UButton>
    <UButton variant="secondary" @click="closableOpen = true">可关闭提示</UButton>
    <UToast v-model:open="open" message="已保存" type="success" show-icon />
    <UToast
      v-model:open="closableOpen"
      message="文件已上传"
      :pause-on-hover="true"
      :offset="0"
      type="info"
      show-icon
      closable
      close-label="关闭"
    />
  </div>
</template>

<style scoped>
.toast-demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}
</style>
