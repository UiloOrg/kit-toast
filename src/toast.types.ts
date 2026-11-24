import type { OverlayTarget } from '@uilo/kit-overlay';
import type { PopupEmits, PopupExpose, PopupProps } from '@uilo/kit-popup';
import type { EventHandlers } from '@uilo/kit-sub-components';

/** 轻提示类型。 */
export type ToastType = 'info' | 'success' | 'warning' | 'danger';

/** 轻提示位置。 */
export type ToastPosition = 'top' | 'bottom' | 'center';

/** 内部弹层配置。 */
export interface ToastPopupPart {
  /** 弹层 props。 */
  props?: Partial<PopupProps>;
  /** 弹层事件。 */
  events?: EventHandlers<PopupEmits>;
}

/** 内部组件配置。 */
export interface SubComponents {
  /** 内部弹层。 */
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
  /** 关闭按钮的可访问名称。
   * @default 内置“关闭”（随 locale）
   * @en Accessible name for the close button; defaults to the current locale label. */
  closeLabel?: string;
  /** 堆叠偏移（px）；`showToast` 自动维护，手动渲染时可覆盖。
   * @default 0
   * @en Stack offset in pixels; managed by `showToast`, overridable when rendering manually. */
  offset?: number;
  /** 内部组件配置。 */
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
