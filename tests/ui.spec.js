import { test, expect } from '@playwright/test';

test.describe('Positive UI Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  test('Pos_UI_0001 – Real-time output update', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator(
      'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50'
    );

    // Step 1: Type full sentence (no button click)
    await input.type('mama gedhara yanavaa');

    // Step 2: Output should update automatically
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('මම');

    // Step 3: Modify input to verify live update
    await input.fill('mama gedhara yanavaa hari lassanai');
    await expect(output).toContainText('මම');
  });

});
