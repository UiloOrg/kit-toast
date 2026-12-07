<script setup lang="ts">
import { UToast } from '@uilo/kit-toast';

const items = [
  { type: 'info', message: 'Syncing settings' },
  { type: 'success', message: 'Saved on all devices' },
  { type: 'warning', message: 'Downloads will resume shortly' },
  { type: 'danger', message: 'Verification failed. Try again.' },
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
