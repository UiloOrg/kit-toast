import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('toast：默认显示并挂到类型容器', async ({ page }, testInfo) => {
  await page.goto('/');
  const container = page.locator('.uilo-overlay-container--toast');
  await expect(container).toHaveCount(1);
  await expect(container.locator('.u-toast')).toHaveCount(1);
  await captureStep(page, testInfo, '01-entry', { selector: '.u-toast', kind: 'focus' });
});
