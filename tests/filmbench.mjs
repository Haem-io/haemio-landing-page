import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';

const origin = 'http://127.0.0.1:3108';
const browser = await puppeteer.launch({ channel: 'chrome', headless: true });
try {
  for (const width of [1360, 770, 375]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.setViewport({ width, height: 900 });
    await page.evaluateOnNewDocument(() => localStorage.setItem('cookie-consent', 'declined'));
    await page.goto(origin, { waitUntil: 'networkidle2' });
    await page.waitForSelector('main a[href="/filmbench"]');
    if (width < 769) await page.click('button[aria-label="Open navigation"]');
    const nav = width < 769 ? '.mobile-nav' : '.desktop-nav';
    await page.waitForSelector(nav + ' a[href="/filmbench"]', { visible: true });
    if (width >= 769) {
      assert(await page.evaluate(() => {
        const rects = [...document.querySelectorAll('.site-logo a,.desktop-nav a')].map(el => el.getBoundingClientRect());
        return rects.slice(1).every((rect, i) => rect.left >= rects[i].right);
      }), 'Navigation overlaps at ' + width);
    }
    await page.click(nav + ' a[href="/filmbench"]');
    await page.waitForSelector('#method');
    assert.equal(await page.title(), 'FilmBench | Blood film AI benchmark | Haem.io');
    assert.equal(await page.$$eval('tbody tr', rows => rows.length), 5);
    for (const choice of [0, 1, 2]) {
      await page.click('main [role=group] button:nth-child(' + (choice + 1) + ')');
      await page.waitForFunction(i => document.querySelectorAll('tbody tr').length === [5, 1, 2][i], {}, choice);
      for (const button of await page.$$('tbody button')) {
        await button.click();
        await page.waitForFunction(el => document.querySelector('#method h3').textContent === el.textContent, {}, button);
      }
      assert(await page.evaluate(() => {
        const box = document.querySelector('table').getBoundingClientRect();
        return box.left >= 0 && box.right <= innerWidth && document.querySelector('#method').getBoundingClientRect().right <= innerWidth;
      }));
    }
    assert.deepEqual(errors, []);
    console.log('FilmBench navigation, layout and all methods passed', width);
    await page.close();
  }
} finally {
  await browser.close();
}
