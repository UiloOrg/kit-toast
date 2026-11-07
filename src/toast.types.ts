import type { OverlayTarget } from '@uilo/kit-overlay';

/** 轻提示类型。 */
export type ToastType = 'info' | 'success' | 'warning' | 'danger';

/** 轻提示属性。 */
export interface Props {
  /** 挂载位置；默认使用全局 overlay 容器。 */
  appendTo?: OverlayTarget;
  /**
   * 是否显示。
   * @default false
   */
  open?: boolean;
  /** 提示内容。 */
  message?: string;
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
   * 是否显示关闭按钮。
   * @default false
   */
  closable?: boolean;
  /** 关闭按钮的可访问名称。 */
  closeLabel?: string;
}

/** 轻提示事件。 */
export interface Emits {
  /** 显示状态变化。 */
  'update:open': [open: boolean];
  /** 关闭时触发。 */
  close: [];
}

/** 轻提示插槽。 */
export interface Slots {
  /** 自定义内容。 */
  default: () => unknown;
}
