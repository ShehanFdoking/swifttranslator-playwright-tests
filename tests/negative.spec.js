import { test, expect } from '@playwright/test';

test.describe('Negative Functional Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  test('Neg_Fun_0001 – Joined words spacing', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mamagedharayanavaa');
    await expect(output).not.toContainText('මම ගෙදර යනවා');
  });

  test('Neg_Fun_0002 – Misspelled word', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama gedhra yanavaa');
    await expect(output).not.toContainText('ගෙදර');
  });

  test('Neg_Fun_0003 – Mixed slang heavy', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('adoo machan ooka hariyata karapanko');
    await expect(output).not.toContainText('කරන්නකෝ');
  });

  test('Neg_Fun_0004 – Random symbols', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama @@@ yanavaa');
    await expect(output).not.toContainText('@@@');
  });

  test('Neg_Fun_0005 – English sentence only', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('Please submit the report');
    await expect(output).not.toContainText('කරන්න');
  });

  test('Neg_Fun_0006 – Extra long joined words', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mamagedharayanavaapassekathakarannam');
    await expect(output).not.toContainText('ගෙදර');
  });

  test('Neg_Fun_0007 – Emoji input', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama 😊 yanavaa');
    await expect(output).not.toContainText('😊');
  });

  test('Neg_Fun_0008 – Numbers only', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('12345');
    await expect(output).not.toContainText('12345');
  });

  test('Neg_Fun_0009 – Empty input', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('');
    await expect(output).toBeEmpty();
  });

  test('Neg_Fun_0010 – Unsupported shorthand', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('thx bro');
    await expect(output).not.toContainText('ස්තුති');
  });

});
