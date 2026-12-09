<script lang="ts">
import type { OverlayTarget } from '@uilo/kit-overlay';
import type { PopupEmits, PopupExpose, PopupProps } from '@uilo/kit-popup';

/**
 * 轻提示类型。
 * @en Toast type.
 */
export type ToastType = 'info' | 'success' | 'warning' | 'danger';

/**
 * 轻提示位置。
 * @en Toast placement.
 */
export type ToastPosition = 'top' | 'bottom' | 'center';

/**
 * 内部弹层配置。
 * @en Internal popup configuration.
 */
export interface ToastPopupPart {
  /**
   * 弹层 props。
   * @en Popup props.
   */
  props?: Partial<PopupProps>;
  /**
   * 弹层事件。
   * @en Popup events.
   */
  events?: EventHandlers<PopupEmits>;
}

/**
 * 内部组件配置。
 * @en Internal component configuration.
 */
export interface SubComponents {
  /**
   * 内部弹层。
   * @en Internal popup.
   */
  popup?: ToastPopupPart;
}

/** 轻提示属性。 */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /** 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   * @en Render inline in the document flow for docs or embedded previews. */
  inline?: boolean;
  /**
   * 是否显示。
   * @default false
   */
  open?: boolean;
  /** 提示内容。 */
  message?: string;
  /**
   * 出现位置。
   * @default 'top'
   */
  position?: ToastPosition;
  /**
   * 语义类型。
   * @default 'info'
   */
  type?: ToastType;
  /**
   * 自动关闭毫秒数，0 表示不自动关闭。
   * @default 3000
   */
  duration?: number;
  /**
   * 悬停时暂停自动关闭计时，移出后按剩余时间继续。
   * @default true
   * @en Pause the auto-close timer on hover and resume with the remaining time.
   */
  pauseOnHover?: boolean;
  /**
   * 是否显示关闭按钮。
   * @default false
   */
  closable?: boolean;
  /**
   * 是否显示类型图标。
   * @default false
   * @en Whether to show the type icon.
   */
  showIcon?: boolean;
  /**
   * 是否使用浅色语义背景。
   * @default false
   * @en Whether to use a tinted semantic background.
   */
  plain?: boolean;
  /** 关闭按钮的可访问名称。
   * @default 内置“关闭”（随 locale）
   * @defaultEn Built-in "Close" (locale-aware)
   * @en Accessible name for the close button; defaults to the current locale label. */
  closeLabel?: string;
  /** 堆叠偏移（px）；`showToast` 自动维护，手动渲染时可覆盖。
   * @default 0
   * @en Stack offset in pixels; managed by `showToast`, overridable when rendering manually. */
  offset?: number;
  /**
   * 内部组件配置。
   * @en Internal component configuration.
   */
  subComponents?: SubComponents;
}

/** 轻提示事件。 */
export interface Emits {
  /** 显示状态变化。 */
  'update:open': [open: boolean];
  /** 请求关闭。 */
  close: [];
  /** 离场动画结束。 */
  closed: [];
}

/** 轻提示插槽。 */
export interface Slots {
  /** 自定义内容。 */
  default: () => unknown;
  /** 自定义类型图标。
   * @en Custom type icon. */
  icon: () => unknown;
}

/** 轻提示暴露。 */
export interface Expose {
  /** 弹层根元素。 */
  root: HTMLElement | null;
  /** 内部组件实例。 */
  subComponents: { popup: PopupExpose | null };
  /** 关闭提示。 */
  close: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useInputMode, useUiloLocale } from '@uilo/kit-config';
import { useZIndex } from '@uilo/kit-overlay';
import { UPopup } from '@uilo/kit-popup';
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';
import { px } from '@uilo/kit-unit';
import { computed, onBeforeUnmount, ref, watch } from 'vue';

import type { EventHandlers } from '@uilo/kit-sub-components';

const rawProps = withDefaults(defineProps<Props>(), {
  open: false,
  message: '',
  type: 'info',
  position: 'top',
  duration: 3000,
  pauseOnHover: true,
  offset: 0,
  appendTo: undefined,
  closable: false,
  showIcon: false,
  plain: false,
  closeLabel: '',
  inline: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UToast', rawProps);
const { locale } = useUiloLocale();
const inputMode = useInputMode();
const showClose = computed(() => props.closable || inputMode.value.coarsePointer);
defineSlots<Slots>();

let timer: ReturnType<typeof setTimeout> | undefined;
let startedAt = 0;
let remaining = 0;
let paused = false;
let hovered = false;

const panelClass = computed(
  () =>
    `u-toast u-toast--${props.type}${props.inline ? ' is-inline' : ''}${props.plain ? ' is-plain' : ''}`,
);
const glyph = computed(
  () =>
    ({
      info: 'i',
      success: '✓',
      warning: '!',
      danger: '×',
    })[props.type],
);
const managedZIndex = useZIndex(
  'feedback',
  computed(() => !props.inline && props.open),
);
const offsetStyle = computed<Record<string, string>>(() => {
  const offset = px(props.offset);
  const style: Record<string, string> = {};
  if (props.position === 'bottom') {
    style.marginBottom = `calc(${offset} + var(--uilo-safe-area-bottom))`;
  } else {
    style.marginTop = `calc(${offset} + var(--uilo-safe-area-top))`;
  }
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
    zIndex: props.inline ? undefined : (managedZIndex.value ?? 'var(--uilo-z-feedback)'),
    panelStyle: offsetStyle.value,
    size: 'auto',
    mask: false,
    closeOnBackdrop: false,
    closeOnEscape: false,
    lockScroll: false,
    trapFocus: false,
    inline: props.inline ?? false,
  };
  const merged = mergeSubProps(rest, own);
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

const onPointerDown = (): void => {
  if (!inputMode.value.coarsePointer) return;
  pause();
};

const onPointerUp = (): void => {
  if (!inputMode.value.coarsePointer) return;
  resume();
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
    <div
      class="u-toast__content"
      @mouseenter="onEnter"
      @mouseleave="onLeave"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @pointerleave="onPointerUp"
    >
      <span v-if="showIcon || $slots.icon" class="u-toast__icon" aria-hidden="true">
        <slot name="icon">{{ glyph }}</slot>
      </span>
      <span class="u-toast__message"
        ><slot>{{ message }}</slot></span
      >
      <button
        v-if="showClose"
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
  --u-toast-plain-bg: var(--uilo-color-state-info-bg);

  display: block;
  width: auto;
  min-height: var(--uilo-control-height-sm);
  min-width: calc(var(--uilo-space-10) * 4);
  max-width: min(var(--uilo-size-420), 100%);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
  border-left: var(--uilo-border-width-strong) solid var(--uilo-color-state-info);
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
  --u-toast-plain-bg: var(--uilo-color-state-success-bg);

  border-left-color: var(--uilo-color-state-success);
}

:global(.u-popup__panel.u-toast--warning) {
  --u-toast-plain-bg: var(--uilo-color-state-warning-bg);

  border-left-color: var(--uilo-color-state-warning);
}

:global(.u-popup__panel.u-toast--danger) {
  --u-toast-plain-bg: var(--uilo-color-state-danger-bg);

  border-left-color: var(--uilo-color-state-danger);
}

:global(.u-popup__panel.u-toast.is-plain) {
  background: var(--u-toast-plain-bg);
}

:global(.u-toast__icon) {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  color: var(--uilo-color-state-info);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-none);
}

:global(.u-toast--success .u-toast__icon) {
  color: var(--uilo-color-state-success);
}

:global(.u-toast--warning .u-toast__icon) {
  color: var(--uilo-color-state-warning);
}

:global(.u-toast--danger .u-toast__icon) {
  color: var(--uilo-color-state-danger);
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
</style>
