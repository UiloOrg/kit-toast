<script setup lang="ts">
import { ref } from 'vue';

import { UToast } from '@uilo/kit-toast';

const open = ref(true);
</script>

<template>
  <UToast v-model:open="open" message="Saved" type="success" closable close-label="Close" />
</template>
