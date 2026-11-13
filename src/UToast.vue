<script setup lang="ts">
import { resolveOverlayContainer } from '@uilo/kit-overlay';
import { computed, onBeforeUnmount, watch } from 'vue';

import type { Emits, Props, Slots } from './toast.types';

const props = withDefaults(defineProps<Props>(), {
  open: false,
  message: '',
  type: 'info',
  duration: 3000,
  closable: false,
  closeLabel: '',
});
const emit = defineEmits<Emits>();
const to = computed(() => resolveOverlayContainer('toast', props.appendTo));
defineSlots<Slots>();

let timer: ReturnType<typeof setTimeout> | undefined;

const clear = (): void => {
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
};

const close = (): void => {
  clear();
  emit('update:open', false);
  emit('close');
};

watch(
  () => [props.open, props.duration] as const,
  ([open, duration]) => {
    clear();
    if (open && duration > 0) timer = setTimeout(close, duration);
  },
  { immediate: true },
);

onBeforeUnmount(clear);
</script>

<template>
  <Teleport :to="to">
    <div v-if="open" class="u-toast" :class="`u-toast--${type}`" role="status" aria-live="polite">
      <span class="u-toast__message"
        ><slot>{{ message }}</slot></span
      >
      <button
        v-if="closable"
        type="button"
        class="u-toast__close"
        :aria-label="closeLabel || undefined"
        @click="close"
      >
        ×
      </button>
    </div>
  </Teleport>
</template>

<style scoped>
.u-toast {
  position: fixed;
  right: var(--uilo-space-6);
  bottom: var(--uilo-space-6);
  z-index: 3000;
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  max-width: 420px;
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
}

.u-toast--success {
  border-color: var(--uilo-color-state-success);
}

.u-toast--warning {
  border-color: var(--uilo-color-state-warning);
}

.u-toast--danger {
  border-color: var(--uilo-color-state-danger);
}

.u-toast__close {
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-none);
}
</style>
