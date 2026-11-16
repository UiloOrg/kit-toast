<script setup lang="ts">
import { useUiloLocale } from '@uilo/kit-config';
import { UPopup } from '@uilo/kit-popup';
import { computed, onBeforeUnmount, watch } from 'vue';

import type { Emits, Props, Slots } from './toast.types';

const props = withDefaults(defineProps<Props>(), {
  open: false,
  message: '',
  type: 'info',
  position: 'top',
  duration: 3000,
  closable: false,
  closeLabel: '',
  inline: false,
});
const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();
defineSlots<Slots>();

let timer: ReturnType<typeof setTimeout> | undefined;

const panelClass = computed(
  () => `u-toast u-toast--${props.type}${props.inline ? ' is-inline' : ''}`,
);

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
    if (props.inline) return;
    if (open && duration > 0) timer = setTimeout(close, duration);
  },
  { immediate: true },
);

onBeforeUnmount(clear);
</script>

<template>
  <UPopup
    :open="open || inline === true"
    :append-to="appendTo"
    :position="position ?? 'top'"
    size="auto"
    :mask="false"
    :close-on-backdrop="false"
    :close-on-escape="false"
    :lock-scroll="false"
    :trap-focus="false"
    role="status"
    aria-live="polite"
    :inline="inline ?? false"
    :panel-class="panelClass"
    @update:open="emit('update:open', $event)"
    @close="emit('close')"
    @closed="emit('closed')"
  >
    <span class="u-toast__message"
      ><slot>{{ message }}</slot></span
    >
    <button
      v-if="closable"
      type="button"
      class="u-toast__close"
      :aria-label="closeLabel || locale.common.close"
      @click="close"
    >
      ×
    </button>
  </UPopup>
</template>

<style scoped>
.u-toast {
  flex-direction: row;
  align-items: center;
  gap: var(--uilo-space-3);
  max-width: min(420px, 100%);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border-radius: var(--uilo-radius-md);
  font-size: var(--uilo-font-size-13);
}

.u-toast.is-inline {
  max-width: none;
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
  flex: none;
  border: 0;
  background: transparent;
  color: var(--uilo-color-text-secondary);
  cursor: pointer;
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-none);
}

.u-toast__close:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
