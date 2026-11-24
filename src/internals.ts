/** 内部组件透传清单。 */
export const internals = {
  popup: {
    component: 'UPopup',
    events: ['update:open', 'close', 'opened', 'closed'],
    slots: [],
    protectedProps: [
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
    ],
    protectedSlots: ['default'],
  },
} as const;
