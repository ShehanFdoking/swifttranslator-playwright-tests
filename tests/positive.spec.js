import { test, expect } from '@playwright/test';

test.describe('Positive Functional Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  test('Pos_Fun_0001 – Simple greeting', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('aayuboovan!');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('ආයුබෝවන්!');
  });

  test('Pos_Fun_0002 – Simple statement', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama vathura bonavaa.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('මම වතුර බොනවා');
  });

  test('Pos_Fun_0003 – Question form', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('oyaa nidhidha?');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('ඔයා නිදිද');
  });

  test('Pos_Fun_0004 – Imperative command', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('vahaama yanna');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('වහාම යන්න');
  });

  test('Pos_Fun_0005 – Negative sentence', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama adha yanne naehae');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('නැහැ');
  });

  test('Pos_Fun_0006 – Past tense', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama iiyee gedhara giyaa.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('ගියා');
  });

  test('Pos_Fun_0007 – Future tense', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama heta uyanavaa.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('හෙට');
  });

  test('Pos_Fun_0008 – Compound sentence', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama gedhara gihin bath kanavaa');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('ගිහින්');
  });

  test('Pos_Fun_0009 – Complex sentence', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('oya enavaanam mama balan innavaa.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('එනවානම්');
  });

  test('Pos_Fun_0010 – Polite request', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('karuNaakaralaa mata udhavvak karanna puLuvandha?');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('කරුණාකරලා');
  });

  test('Pos_Fun_0011 – Informal phrasing', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('ehema karapan.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('කරපන්');
  });

  test('Pos_Fun_0012 – Repeated words', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('hari hari yanna yanna.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('යන්න යන්න');
  });

  test('Pos_Fun_0013 – Mixed English', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('interval eka thiyennee.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('interval');
  });

  test('Pos_Fun_0014 – Place name', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama Canada yanavaa');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('Canada');
  });

  test('Pos_Fun_0015 – Abbreviations', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mage ID eka denna.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('ID');
  });

  test('Pos_Fun_0016 – Currency', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('Rs. 1500 gewanna.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('1500');
  });

  test('Pos_Fun_0017 – Time format', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('7.30 AM enna.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('7.30 AM');
  });

  test('Pos_Fun_0018 – Plural pronoun', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('api kamu.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('අපි');
  });

  test('Pos_Fun_0019 – Formatting spaces', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mama     gedhara yanavaa.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('ගෙදර');
  });

  test('Pos_Fun_0020 – Line break input', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill(`mama gedhara yanavaa.
api passe kathaa karamu.`);
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('කතා');
  });

  test('Pos_Fun_0021 – Long paragraph', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('ee dhenna hodai eth mn hithenne nae eyaala mee vaede hodhata karayi kiyalaa');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
  });

  test('Pos_Fun_0022 – Slang phrase', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('ela ban supiri..');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('බන් සුපිරි');
  });

  test('Pos_Fun_0023 – Negation pattern', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('mata kaeema epaa.');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('එපා');
  });

  test('Pos_Fun_0024 – Polite question', async ({ page }) => {
    const input = page.locator('textarea[placeholder="Input Your Singlish Text Here."]');
    const output = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

    await input.fill('puLuvandha mata kiyalaa dhenna?');
    await expect(output).not.toBeEmpty({ timeout: 7000 });
    await expect(output).toContainText('පුළුවන්ද');
  });

});
