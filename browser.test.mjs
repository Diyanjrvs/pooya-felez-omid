import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({ channel: 'chrome' });
try {
  await mkdir('screenshots', { recursive: true });
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 840 } });
    await page.goto(new URL('./index.html', import.meta.url).href);
    const quantity = page.locator('#qty');
    await quantity.fill('23');
    await page.locator('button').click();
    for (const lang of ['en', 'fa', 'ar', 'ckb']) {
      await page.locator('select').selectOption(lang);
      assert.equal(await page.locator('html').getAttribute('dir'), lang === 'en' ? 'ltr' : 'rtl');
      assert.equal(await quantity.inputValue(), '23');
      assert.equal(await page.locator('output').innerText(), 'ASTM A106 Gr. B · 60.3 × 3.91 mm × 23');
      for (const selector of ['bdi', 'output']) {
        const layout = await page.locator(selector).evaluate(el => {
          const positions = ['60.3', '3.91'].map(value => {
            const start = el.textContent.indexOf(value);
            const range = document.createRange();
            range.setStart(el.firstChild, start);
            range.setEnd(el.firstChild, start + value.length);
            const rect = range.getBoundingClientRect();
            return [rect.x, rect.y, rect.width];
          });
          return { dir: getComputedStyle(el).direction, positions };
        });
        assert.equal(layout.dir, 'ltr');
        const [a, b] = layout.positions;
        assert.ok(a[2] > 0 && b[2] > 0 && (a[1] < b[1] || (a[1] === b[1] && a[0] < b[0])), JSON.stringify(layout));
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.locator('select').blur();
      await page.screenshot({path: 'screenshots/' + lang + '-' + width + '.png'});
      console.log(lang, width, 'passed');
    }
    // Exercise native validation and keyboard submission in both directions.
    const preview = page.locator('output');
    for (const lang of ['ckb', 'ar', 'fa', 'en']) {
      await page.locator('select').selectOption(lang);
      for (const [value, flag] of [
        ['', 'valueMissing'], ['0', 'rangeUnderflow'], ['1.5', 'stepMismatch'],
        ['100000', 'rangeOverflow'], ['1', 'valid'], ['99999', 'valid']
      ]) {
        const context = `${lang} at ${width}px, quantity "${value}"`;
        await quantity.fill(value);
        assert.equal(await preview.textContent(), '', 'Stale preview: ' + context);
        assert.equal(await quantity.evaluate((el, key) => el.validity[key], flag), true, context);
        await quantity.press('Enter');
        const expected = flag === 'valid' ? 'ASTM A106 Gr. B · 60.3 × 3.91 mm × ' + value : '';
        assert.equal(await preview.textContent(), expected, context);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
