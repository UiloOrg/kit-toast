import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('toast：显示、图标、关闭与自动消失', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  await page.getByRole('button', { name: '显示提示' }).click();
  const toast = page.locator('.u-toast').filter({ hasText: '已保存' });
  await expect(toast).toHaveCount(1);
  await expect(toast.locator('.u-toast__icon')).toHaveText('✓');
  await captureStep(page, testInfo, '01-basic', { selector: '.u-toast', kind: 'focus' });

  await page.getByRole('button', { name: '可关闭提示' }).click();
  const closable = page.locator('.u-toast').filter({ hasText: '文件已上传' });
  await expect(closable).toHaveCount(1);
  await closable.locator('.u-toast__close').click();
  await expect(closable).toHaveCount(0);

  await expect(toast).toHaveCount(0, { timeout: 5000 });
  expect(errors).toEqual([]);
});
