<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(false);
const closableOpen = ref(false);
</script>

<template>
  <div class="toast-demo">
    <UButton variant="secondary" @click="open = true">Show toast</UButton>
    <UButton variant="secondary" @click="closableOpen = true">Closable toast</UButton>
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
.toast-demo {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}
</style>
