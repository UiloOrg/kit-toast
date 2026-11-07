import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, it } from 'vitest';

import { UToast, showToast } from '../src';

describe('UToast', () => {
  it('显示内容', async () => {
    const wrapper = mount(UToast, { props: { open: true, message: '已保存' } });
    await nextTick();
    expect(document.body.textContent).toContain('已保存');
    wrapper.unmount();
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
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(target.querySelector('.u-toast')).toBeNull();
  });
});
