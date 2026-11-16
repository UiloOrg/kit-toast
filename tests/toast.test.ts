import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import { UToast, showToast } from '../src';

describe('UToast', () => {
  it('显示内容', async () => {
    const wrapper = mount(UToast, { props: { open: true, message: '已保存' } });
    await nextTick();
    expect(document.body.textContent).toContain('已保存');
    wrapper.unmount();
  });

  it('关闭按钮使用内置本地化名称', async () => {
    const zh = mount(UToast, { props: { open: true, closable: true } });
    await nextTick();
    expect(document.body.querySelector('.u-toast__close')?.getAttribute('aria-label')).toBe('关闭');
    zh.unmount();

    const en = mount(UiloConfigProvider, {
      props: { config: { locale: enUS, localeName: 'en-US' } },
      slots: { default: () => h(UToast, { open: true, closable: true }) },
    });
    await nextTick();
    expect(document.body.querySelector('.u-toast__close')?.getAttribute('aria-label')).toBe(
      'Close',
    );
    en.unmount();
  });

  it('关闭时回传状态', async () => {
    const wrapper = mount(UToast, { props: { open: true, closable: true, closeLabel: '关闭' } });
    await nextTick();
    const button = document.body.querySelector<HTMLButtonElement>('.u-toast__close');
    expect(button).not.toBeNull();
    button!.click();
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
    wrapper.unmount();
  });
});

describe('showToast', () => {
  it('函数式显示并可关闭', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const handle = showToast({ message: '已保存', duration: 0, appendTo: target });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(target.querySelector('.u-toast')).not.toBeNull();
    handle.close();
    await vi.waitFor(() => expect(target.querySelector('.u-toast')).toBeNull(), {
      timeout: 3000,
    });
  });
});

describe('inline 预览', () => {
  it('内联渲染在文档流中而非 body', async () => {
    document.body.innerHTML = '';
    const wrapper = mount(UToast, { props: { inline: true, open: false, message: '已保存' } });
    await nextTick();
    expect(wrapper.find('.u-toast.is-inline').exists()).toBe(true);
    expect(document.body.querySelector('.u-toast')).toBeNull();
    wrapper.unmount();
  });
});
