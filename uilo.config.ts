import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UToast',
      slug: 'toast',
      siteId: 'kit',
      sitePath: 'components/toast',
      category: { 'zh-CN': '反馈', 'en-US': 'Feedback' },
      since: '0.1.0',
      examplesOrder: ['BasicDemo', 'StatesDemo', 'StackDemo', 'SubComponentsDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
