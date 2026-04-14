import { test, expect } from '@playwright/test';

test.describe('AITI Personality Test E2E', () => {

  test('Complete flow: Landing -> Quiz -> Result -> Retest', async ({ page }) => {
    // 1. Visit landing page
    await page.goto('/');

    // Wait for render
    await expect(page.locator('text=AITI').first()).toBeVisible();
    await expect(page.locator('text=测测你内心是哪个 AI 模型')).toBeVisible();

    // Start testing
    await page.click('#start-btn');

    // 2. Quiz Process
    // The test has ~25-28 questions, we need to click through all of them
    // Let's use a loop until we see the "calculating" screen or result screen

    let answerCount = 0;
    while (answerCount < 30) {
      // Check if we reached calculation page
      const analyzingEl = page.locator('text=AI 正在分析你的人格');
      if (await analyzingEl.count() > 0) {
        break; // Reached calculating screen
      }

      // Wait for options to be clickable, select the first one always
      const firstOption = page.locator('.option-card').first();
      await firstOption.waitFor({ state: 'visible', timeout: 5000 });
      await firstOption.click();

      // Wait for the transition
      await page.waitForTimeout(400); // 300ms transition time built into app.js
      answerCount++;
    }

    // We should have answered all questions
    expect(answerCount).toBeGreaterThanOrEqual(25);

    // 3. Calculation Page wait
    await expect(page.locator('text=AI 正在分析你的人格')).toBeVisible();

    // Wait for the simulated network/calculation time (2.5s built into app.js)
    await page.waitForTimeout(3000);

    // 4. Result Page Verification
    await expect(page.locator('text=你的 AI 匹配结果')).toBeVisible();

    // It should show a model abbreviation like CLDE, GPT4, etc. (H1 tag)
    const modelCode = page.locator('h1.text-display');
    await expect(modelCode).toBeVisible();
    const codeText = await modelCode.innerText();
    expect(['CLDE', 'GMNI', 'GPT', 'DBAO', 'DPSK', 'GLM', 'GROK']).toContain(codeText);

    // It should display dimension charts
    await expect(page.locator('.dimension-item').first()).toBeVisible();
    const dimensions = page.locator('.dimension-item');
    await expect(dimensions).toHaveCount(5);

    // 5. Test Share Button triggers download
    // Set up a listener for the download event
    const downloadPromise = page.waitForEvent('download');
    await page.click('#share-btn');
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('AITI-我的AI人格');

    // 6. Test Retest
    await page.click('#retest-btn');
    await expect(page.locator('text=测测你内心是哪个 AI 模型')).toBeVisible();
  });

  test('Mobile viewport display check', async ({ page }) => {
    // Set viewport to a common mobile size
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto('/');

    // Landing checks
    await expect(page.locator('#start-btn')).toBeVisible();
    await page.click('#start-btn');

    // Quiz mobile checks - option cards should be visible
    const option = page.locator('.option-card').first();
    await expect(option).toBeVisible();
  });
});
