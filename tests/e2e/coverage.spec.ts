import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('toast 覆盖 · 底部定位、实例与悬停/触屏暂停恢复', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');

  await page.locator('#toast-read').click();
  await expect(page.locator('#toast-expose')).toContainText('|');

  await page.locator('#toast-open-bottom').click();
  const bottom = page.locator('.u-toast').filter({ hasText: '底部定位提示' });
  await expect(bottom).toHaveCount(1);
  const marginBottom = await bottom.evaluate(
    (element) => (element as HTMLElement).style.marginBottom,
  );
  expect(marginBottom).toContain('var(--uilo-safe-area-bottom)');
  await captureStep(page, testInfo, '01-bottom', { selector: '.u-toast', kind: 'after' });
  await bottom.locator('.u-toast__close').click();
  await expect(bottom).toHaveCount(0);

  await page.locator('#toast-open-hover').click();
  const hoverToast = page.locator('.u-toast').filter({ hasText: '悬停暂停提示' });
  await hoverToast.hover();
  await page.waitForTimeout(700);
  await expect(hoverToast).toHaveCount(1);
  await page.mouse.move(5, 700);
  await expect(hoverToast).toHaveCount(0, { timeout: 3000 });

  await page.locator('#toast-open-no-pause').click();
  const noPauseToast = page.locator('.u-toast').filter({ hasText: '不暂停提示' });
  await noPauseToast.hover();
  await page.mouse.move(5, 700);
  await expect(noPauseToast).toHaveCount(0, { timeout: 3000 });

  await page.locator('#toast-open-watch').click();
  await expect(page.locator('#toast-pause-state')).toHaveText('false');
  const watchToast = page.locator('.u-toast').filter({ hasText: '切换暂停提示' });
  await expect(watchToast).toHaveCount(1);
  await expect(watchToast).toHaveCount(0, { timeout: 3000 });

  await page.evaluate(() => {
    document.documentElement.setAttribute('data-uilo-touch', '');
  });
  await page.locator('#toast-open-pointer').click();
  const pointerContent = page.locator('.u-toast__content').filter({ hasText: '触屏按压提示' });
  await expect(pointerContent).toHaveCount(1);
  await pointerContent.dispatchEvent('pointerdown');
  await pointerContent.dispatchEvent('pointerup');
  await pointerContent.dispatchEvent('pointerup');
  await expect(pointerContent).toHaveCount(1);

  await captureStep(page, testInfo, '02-toast-coverage', {
    selector: '#toast-coverage',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});
