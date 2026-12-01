<script setup lang="ts">
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
const closableOpen = ref(false);
</script>

<template>
  <div class="toast-demo">
    <button type="button" @click="open = true">Show toast</button>
    <button type="button" @click="closableOpen = true">Closable toast</button>
    <UToast v-model:open="open" message="Saved" type="success" show-icon />
    <UToast
      v-model:open="closableOpen"
      message="File uploaded"
      :pause-on-hover="true"
      :offset="0"
      type="info"
      show-icon
      closable
      close-label="Close"
    />
  </div>
</template>

<style scoped>
.toast-demo button {
  padding: var(--uilo-space-2) var(--uilo-space-3);
  cursor: pointer;
  background: var(--uilo-color-bg-subtle);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
}

.toast-demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}
</style>
