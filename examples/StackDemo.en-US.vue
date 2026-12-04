<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { showToast } from '@uilo/kit-toast';

const show = (): void => {
  for (const message of ['Saved', 'Synced', 'Done']) {
    showToast({ message, type: 'success', position: 'bottom', duration: 2500 });
  }
};
</script>

<template>
  <UButton variant="secondary" @click="show">Show three toasts</UButton>
</template>
