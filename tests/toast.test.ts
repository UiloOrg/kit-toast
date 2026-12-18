import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h, nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { UToast, showToast } from '../src';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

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

  it('默认悬停暂停，移出后按剩余时间继续', async () => {
    vi.useFakeTimers();
    const wrapper = mount(UToast, {
      global: { stubs: { teleport: true } },
      props: { open: true, message: '提示', duration: 1000 },
    });
    await nextTick();
    vi.advanceTimersByTime(600);
    await wrapper.find('.u-toast__content').trigger('mouseenter');
    vi.advanceTimersByTime(5000);
    expect(wrapper.emitted('update:open')).toBeUndefined();
    await wrapper.find('.u-toast__content').trigger('mouseleave');
    vi.advanceTimersByTime(399);
    expect(wrapper.emitted('update:open')).toBeUndefined();
    vi.advanceTimersByTime(1);
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
    wrapper.unmount();
    vi.useRealTimers();
  });

  it('支持类型图标、plain 与自定义图标插槽', async () => {
    const wrapper = mount(UToast, {
      props: { open: true, message: '已保存', showIcon: true, plain: true, type: 'success' },
    });
    await nextTick();
    const panel = document.body.querySelector('.u-toast');
    expect(panel?.classList.contains('is-plain')).toBe(true);
    expect(document.body.querySelector('.u-toast__icon')?.textContent).toBe('✓');
    wrapper.unmount();

    const custom = mount(UToast, {
      props: { open: true, message: '提示', showIcon: true },
      slots: { icon: () => h('span', { class: 'custom-toast-icon' }, '!') },
    });
    await nextTick();
    expect(document.body.querySelector('.custom-toast-icon')).not.toBeNull();
    custom.unmount();
  });

  it('pauseOnHover=false 时悬停不暂停', async () => {
    vi.useFakeTimers();
    const wrapper = mount(UToast, {
      global: { stubs: { teleport: true } },
      props: { open: true, message: '提示', duration: 1000, pauseOnHover: false },
    });
    await nextTick();
    await wrapper.find('.u-toast__content').trigger('mouseenter');
    vi.advanceTimersByTime(1000);
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
    wrapper.unmount();
    vi.useRealTimers();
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

  it('底部位置使用底部安全区偏移并暴露根节点', async () => {
    const wrapper = mount(UToast, {
      props: {
        open: true,
        inline: true,
        position: 'bottom',
        offset: 4,
        duration: 0,
        message: '底部',
      },
    });
    await nextTick();
    const panel = wrapper.find('.u-popup__panel').element as HTMLElement;
    expect(panel.style.marginBottom).toContain('var(--uilo-safe-area-bottom)');
    const exposed = wrapper.vm as unknown as { root: HTMLElement | null };
    expect(exposed.root).toBeTruthy();
    wrapper.unmount();
  });

  it('粗指针下按压暂停、抬起恢复并显示关闭按钮', async () => {
    document.documentElement.setAttribute('data-uilo-touch', '');
    try {
      const wrapper = mount(UToast, {
        props: { open: true, message: '提示', duration: 0, inline: true },
      });
      await nextTick();
      const content = wrapper.find('.u-toast__content');
      await content.trigger('pointerdown');
      await content.trigger('pointerup');
      expect(wrapper.find('.u-toast__close').exists()).toBe(true);
      wrapper.unmount();
    } finally {
      document.documentElement.removeAttribute('data-uilo-touch');
    }
  });

  it('pauseOnHover 关闭时取消悬停暂停并恢复计时', async () => {
    vi.useFakeTimers();
    const wrapper = mount(UToast, {
      global: { stubs: { teleport: true } },
      props: { open: true, message: '提示', duration: 1000 },
    });
    await nextTick();
    await wrapper.find('.u-toast__content').trigger('mouseenter');
    expect(wrapper.emitted('update:open')).toBeUndefined();
    await wrapper.setProps({ pauseOnHover: false });
    vi.advanceTimersByTime(1000);
    expect(wrapper.emitted('update:open')?.[0]).toEqual([false]);
    wrapper.unmount();
    vi.useRealTimers();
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

  it('无 requestAnimationFrame 时用定时器测量并暴露根节点', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    vi.stubGlobal('requestAnimationFrame', undefined);
    let measured = false;
    const originalRect = HTMLElement.prototype.getBoundingClientRect;
    const rectSpy = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: HTMLElement) {
        if (this.classList.contains('u-toast')) measured = true;
        return originalRect.call(this);
      });
    try {
      const handle = showToast({ message: '测量', duration: 0, appendTo: target, inline: true });
      vi.unstubAllGlobals();
      expect(handle.root).not.toBeNull();
      await vi.waitFor(
        () => {
          expect(target.querySelector('.u-toast')).not.toBeNull();
          expect(measured).toBe(true);
        },
        { timeout: 3000 },
      );
      handle.destroy();
      await vi.waitFor(() => expect(target.querySelector('.u-toast')).toBeNull(), {
        timeout: 3000,
      });
    } finally {
      rectSpy.mockRestore();
      vi.unstubAllGlobals();
      target.remove();
    }
  });
});

describe('toast 堆叠', () => {
  it('多个 showToast 按高度与层级堆叠', async () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const handles = [
      showToast({ message: '第一条', duration: 0, appendTo: target }),
      showToast({ message: '第二条', duration: 0, appendTo: target }),
      showToast({ message: '第三条', duration: 0, appendTo: target }),
    ];
    await vi.waitFor(() => expect(target.querySelectorAll('.u-toast')).toHaveLength(3), {
      timeout: 3000,
    });
    const panels = [...target.querySelectorAll<HTMLElement>('.u-toast')];
    const readOffset = (panel: HTMLElement): number => {
      const match = panel.style.marginTop.match(/calc\((-?\d+(?:\.\d+)?) \* var\(--uilo-unit\)\)/);
      return match ? Number(match[1]) : 0;
    };
    const offsets = panels.map(readOffset);
    const roots = [...target.querySelectorAll<HTMLElement>('.u-popup')].map((root) =>
      Number.parseInt(root.style.zIndex || '0', 10),
    );
    expect(offsets).toEqual([0, 52, 104]);
    expect(roots[0]).toBeGreaterThanOrEqual(4000);
    expect(roots[1]).toBeGreaterThan(roots[0]!);
    expect(roots[2]).toBeGreaterThan(roots[1]!);
    expect(roots[2]).toBeLessThan(5000);
    handles.forEach((handle) => handle.destroy());
    target.remove();
  });
});

describe('inline 预览', () => {
  it('内联渲染在文档流中而非 body', async () => {
    document.body.innerHTML = '';
    const wrapper = mount(UToast, { props: { inline: true, open: false, message: '已保存' } });
    await nextTick();
    expect(wrapper.find('.u-toast.is-inline').exists()).toBe(true);
    expect(wrapper.find('.u-popup').attributes('style') ?? '').not.toContain('z-index');
    expect(document.body.querySelector('.u-toast')).toBeNull();
    wrapper.unmount();
  });
});

describe('UToast subComponents API', () => {
  it('配置内部 popup 并暴露实例', () => {
    const wrapper = mount(UToast, {
      global: { stubs: { teleport: true } },
      props: {
        open: true,
        message: '提示',
        subComponents: { popup: { props: { panelClass: 'custom-toast-panel' } } },
      },
    });
    const panel = wrapper.find('.u-popup__panel').element as HTMLElement;
    expect(panel.classList.contains('custom-toast-panel')).toBe(true);
    const exposed = wrapper.vm as unknown as {
      subComponents: { popup: { requestClose: () => void } | null };
    };
    expect(exposed.subComponents.popup).toBeTruthy();
  });
});
