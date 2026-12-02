export { default as UToast } from './UToast.vue';
export type {
  Emits as ToastEmits,
  Expose as ToastExpose,
  Props as ToastProps,
  Slots as ToastSlots,
  SubComponents as ToastSubComponents,
  ToastPopupPart,
} from './UToast.vue';
export type { ToastType } from './UToast.vue';

import { openImperative, resolveOverlayContainer, type ImperativeHandle } from '@uilo/kit-overlay';

import UToast from './UToast.vue';

import type { Props, ToastPosition } from './UToast.vue';

import './components-default';
const TOAST_GAP = 8;
const DEFAULT_HEIGHT = 44;

interface ToastEntry {
  offset: number;
  height: number;
  handle: ImperativeHandle<Props> | null;
}

const stacks: Record<ToastPosition, ToastEntry[]> = {
  top: [],
  bottom: [],
  center: [],
};

const reflow = (position: ToastPosition): void => {
  let offset = 0;
  for (const entry of stacks[position]) {
    entry.offset = offset;
    entry.handle?.update({ offset });
    offset += entry.height + TOAST_GAP;
  }
};

const remove = (position: ToastPosition, entry: ToastEntry): void => {
  const index = stacks[position].indexOf(entry);
  if (index < 0) return;
  stacks[position].splice(index, 1);
  reflow(position);
};

/** 函数式显示轻提示，自动关闭或手动关闭后卸载。 */
export const showToast = (props: Props = {}) => {
  const position = props.position ?? 'top';
  const entry: ToastEntry = { offset: 0, height: DEFAULT_HEIGHT, handle: null };
  stacks[position].push(entry);
  reflow(position);

  const handle = openImperative({
    component: UToast,
    container: resolveOverlayContainer('toast', props.appendTo),
    props: { ...props, position, offset: entry.offset, open: true },
    events: {
      closed: () => remove(position, entry),
    },
  });
  entry.handle = handle;
  reflow(position);

  const measure = (): void => {
    const panel = handle.root?.querySelector<HTMLElement>('.u-toast');
    if (!panel) return;
    entry.height = panel.getBoundingClientRect().height || DEFAULT_HEIGHT;
    reflow(position);
  };
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => requestAnimationFrame(measure));
  } else {
    setTimeout(measure, 0);
  }

  return {
    get root() {
      return handle.root;
    },
    update: (next: Partial<Props>) => handle.update(next),
    close: () => handle.close(),
    destroy: () => {
      remove(position, entry);
      handle.destroy();
    },
  };
};
