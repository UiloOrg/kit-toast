<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
</script>

<template>
  <div class="toast-sub">
    <UButton @click="open = true">显示提示</UButton>
    <UToast
      v-model:open="open"
      message="内部弹层配置"
      :sub-components="{ popup: { props: { panelClass: 'toast-sub-panel' } } }"
    />
  </div>
</template>

<style scoped>
.toast-sub {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}
</style>
