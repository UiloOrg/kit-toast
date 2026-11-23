<script setup lang="ts">
import { useUiloLocale } from '@uilo/kit-config';
import { useZIndex } from '@uilo/kit-overlay';
import { UPopup, type PopupExpose, type PopupProps } from '@uilo/kit-popup';
import { computed, onBeforeUnmount, ref, watch } from 'vue';

import { mergeSubEvents, mergeSubProps } from './sub-components';

import type { Emits, Props, Slots } from './toast.types';

const props = withDefaults(defineProps<Props>(), {
  open: false,
  message: '',
  type: 'info',
  position: 'top',
  duration: 3000,
  pauseOnHover: true,
  offset: 0,
  closable: false,
  closeLabel: '',
  inline: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();
defineSlots<Slots>();

let timer: ReturnType<typeof setTimeout> | undefined;
let startedAt = 0;
let remaining = 0;
let paused = false;
let hovered = false;

const panelClass = computed(
  () => `u-toast u-toast--${props.type}${props.inline ? ' is-inline' : ''}`,
);
const managedZIndex = useZIndex(
  'feedback',
  computed(() => !props.inline && props.open),
);
const offsetStyle = computed<Record<string, string | number> | undefined>(() => {
  if (!props.offset) return undefined;
  const style: Record<string, string | number> = {};
  if (props.position === 'bottom') style.marginBottom = `${props.offset}px`;
  else style.marginTop = `${props.offset}px`;
  return style;
});
const popupRef = ref<PopupExpose | null>(null);

const popupProps = computed<PopupProps>(() => {
  const inner = props.subComponents?.popup;
  const { panelClass: innerPanelClass, ...rest } = inner?.props ?? {};
  const own: PopupProps = {
    open: props.open || props.inline === true,
    appendTo: props.appendTo,
    position: props.position ?? 'top',
    zIndex: props.inline ? undefined : (managedZIndex.value ?? 'var(--uilo-z-feedback, 4000)'),
    panelStyle: offsetStyle.value,
    size: 'auto',
    mask: false,
    closeOnBackdrop: false,
    closeOnEscape: false,
    lockScroll: false,
    trapFocus: false,
    inline: props.inline ?? false,
  };
  const merged = mergeSubProps(rest, own, [
    'open',
    'appendTo',
    'position',
    'size',
    'mask',
    'closeOnBackdrop',
    'closeOnEscape',
    'lockScroll',
    'trapFocus',
    'inline',
    'panelStyle',
  ]);
  return {
    ...merged,
    panelClass: [panelClass.value, innerPanelClass].filter(Boolean).join(' '),
  };
});

const popupEvents = computed(() =>
  mergeSubEvents(props.subComponents?.popup?.events, {
    'update:open': (open: boolean) => emit('update:open', open),
    close: () => emit('close'),
    closed: () => emit('closed'),
  }),
);

const clear = (): void => {
  if (timer) {
    clearTimeout(timer);
    timer = undefined;
  }
};

const schedule = (ms: number): void => {
  clear();
  if (ms <= 0) return;
  remaining = ms;
  startedAt = Date.now();
  timer = setTimeout(close, ms);
};

const pause = (): void => {
  if (!timer) return;
  clear();
  remaining = Math.max(0, remaining - (Date.now() - startedAt));
  paused = true;
};

const resume = (): void => {
  if (!paused) return;
  paused = false;
  if (props.open && !props.inline && remaining > 0) schedule(remaining);
};

const restart = (): void => {
  clear();
  paused = false;
  remaining = props.duration;
  if (props.inline || !props.open || props.duration <= 0 || hovered) return;
  schedule(props.duration);
};

const close = (): void => {
  clear();
  paused = false;
  emit('update:open', false);
  emit('close');
};

const onEnter = (): void => {
  if (!props.pauseOnHover) return;
  hovered = true;
  pause();
};

const onLeave = (): void => {
  if (!props.pauseOnHover) return;
  hovered = false;
  resume();
};

watch(() => [props.open, props.duration] as const, restart, { immediate: true });

watch(
  () => props.pauseOnHover,
  (enabled) => {
    if (!enabled) {
      hovered = false;
      resume();
    }
  },
);

onBeforeUnmount(clear);

defineExpose({
  get root(): HTMLElement | null {
    return popupRef.value?.root ?? null;
  },
  get subComponents() {
    return { popup: popupRef.value };
  },
  close,
});
</script>

<template>
  <UPopup ref="popupRef" v-bind="popupProps" role="status" aria-live="polite" v-on="popupEvents">
    <div class="u-toast__content" @mouseenter="onEnter" @mouseleave="onLeave">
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
    </div>
  </UPopup>
</template>

<style scoped>
:global(.u-popup__panel.u-toast) {
  display: block;
  width: auto;
  min-height: var(--uilo-control-height-sm);
  min-width: calc(var(--uilo-space-10) * 4);
  max-width: min(420px, 100%);
  border: 1px solid var(--uilo-color-border-subtle);
  border-left: 2px solid var(--uilo-color-state-info);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-lg);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

:global(.u-popup__panel.u-toast.is-inline) {
  width: 100%;
  min-width: 0;
}

:global(.u-toast__content) {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: var(--uilo-space-2);
  width: 100%;
  padding: var(--uilo-space-1) var(--uilo-space-3);
}

:global(.u-popup__panel.u-toast--success) {
  border-left-color: var(--uilo-color-state-success);
}

:global(.u-popup__panel.u-toast--warning) {
  border-left-color: var(--uilo-color-state-warning);
}

:global(.u-popup__panel.u-toast--danger) {
  border-left-color: var(--uilo-color-state-danger);
}

:global(.u-toast__message) {
  flex: 1;
  min-width: 0;
}

:global(.u-toast__close) {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-space-6);
  height: var(--uilo-space-6);
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-sm);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-none);
}

:global(.u-toast__close:hover) {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

:global(.u-toast__close:focus-visible) {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
