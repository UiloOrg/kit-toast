export { default as UToast } from './UToast.vue';
export type { Props as ToastProps, Emits as ToastEmits, Slots as ToastSlots } from './toast.types';
export type { ToastType } from './toast.types';

import { openOverlay } from '@uilo/kit-overlay';

import UToast from './UToast.vue';
import type { Props } from './toast.types';

/** 函数式显示轻提示，自动关闭或手动关闭后卸载。 */
export const showToast = (props: Props = {}) =>
  openOverlay({
    component: UToast,
    kind: 'toast',
    appendTo: props.appendTo,
    props: { ...props, open: true },
  });
