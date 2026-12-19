import assert from 'node:assert/strict';
import puppeteer from 'puppeteer';

const origin = 'http://127.0.0.1:' + (process.env.FILMBENCH_TEST_PORT || '3108');
const browser = await puppeteer.launch({ channel: 'chrome', headless: true });
try {
  for (const width of [1360, 770, 375]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.setViewport({ width, height: 900 });
    await page.evaluateOnNewDocument(() => localStorage.setItem('cookie-consent', 'declined'));
    await page.goto(origin, { waitUntil: 'networkidle2' });
    await page.waitForSelector('main a[href="/benchmarking"]');
    if (width < 769) await page.click('button[aria-label="Open navigation"]');
    const nav = width < 769 ? '.mobile-nav' : '.desktop-nav';
    await page.waitForSelector(nav + ' a[href="/benchmarking"]', { visible: true });
    if (width >= 769) {
      assert(await page.evaluate(() => {
        const rects = [...document.querySelectorAll('.site-logo a,.desktop-nav a')].map(el => el.getBoundingClientRect());
        return rects.slice(1).every((rect, i) => rect.left >= rects[i].right);
      }), 'Navigation overlaps at ' + width);
    }
    await page.click(nav + ' a[href="/benchmarking"]');
    await page.waitForSelector('main a[href="/classbench"]');
    await page.click('main a[href="/classbench"]');
    await page.waitForSelector('main a[href="/classbench"][aria-current]');
    assert.match(await page.$eval('main', el => el.innerText), /150 synthetic reports/);
    assert(!/CB(?:50|150)-\d{3}|cases\.jsonl|comparison\.csv/.test(await page.content()));
    assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
    await page.click('main a[href="/filmbench"]');
    await page.waitForSelector('#method');
    assert.equal(await page.title(), 'FilmBench | Blood film AI benchmark | Haem.io');
    assert(await page.$('main a[href="https://github.com/Haem-io/filmbench"]'));
    assert(await page.$('main a[href="https://github.com/Haem-io/filmbench/blob/main/LICENSE"]'));
    const download = await page.$eval('a[download][href="/filmbench-openmorph-pilot.csv"]', a => a.href);
    const csv = await page.evaluate(async url => (await fetch(url)).text(), download);
    assert.equal(csv.trim().split('\n').length, 12);
    assert(!/We show only the Haem.io specialist/.test(await page.$eval('main', el => el.innerText)));
    const headings = await page.$$eval('thead th', cells => cells.map(c => c.textContent));
    assert.deepEqual(headings, ['Model', 'Blasts found', 'Blasts missed', 'False alarms', 'Balanced accuracy']);
    const scores = await page.$$eval('tbody tr', rows => rows.map(row => [...row.cells].map(cell => cell.textContent)));
    assert.deepEqual(scores, [
      ['OpenMorph + GPT', '24/25', '1', '34/175', '88.3%'],
      ['Mantle 11 · Sensitive', '21/25', '4', '18/175', '86.9%'],
      ['Prism 9B · Sensitive', '21/25', '4', '19/175', '86.6%'],
      ['Ruby 10 · Conservative', '20/25', '5', '14/175', '86.0%'],
      ['Ruby 10 · Strict', '20/25', '5', '16/175', '85.4%'],
      ['Ruby 10 · Sensitive', '20/25', '5', '17/175', '85.1%'],
      ['Mantle 11 · Strict', '20/25', '5', '17/175', '85.1%'],
      ['Prism 9B · Strict', '20/25', '5', '18/175', '84.9%'],
      ['OpenMorph', '19/25', '6', '13/175', '84.3%'],
      ['Prism 9B · Conservative', '19/25', '6', '13/175', '84.3%'],
      ['Mantle 11 · Conservative', '19/25', '6', '14/175', '84.0%'],
      ['Relay 8C · Standalone', '19/25', '6', '16/175', '83.4%'],
      ['GPT-6.3 Astra', '20/25', '5', '24/175', '83.1%'],
      ['Claude Opus 5.5', '11/25', '14', '16/175', '67.4%'],
      ['Gemini 4 Neon', '7/25', '18', '2/175', '63.4%'],
      ['Gemini Helium', '2/25', '23', '1/175', '53.7%'],
    ]);
    for (const choice of [0, 1, 2]) {
      await page.click('main [role=group] button:nth-child(' + (choice + 1) + ')');
      await page.waitForFunction(i => document.querySelectorAll('tbody tr').length === [16, 5, 6][i] &&
        document.querySelector('thead th:last-child').textContent === ['Balanced accuracy', 'Accuracy', 'Agreement'][i], {}, choice);
      assert(!/other flags/i.test(await page.$eval('main', el => el.innerText)));
      const names = await page.$$eval('tbody button', nodes => nodes.map(n => n.textContent));
      assert.equal(names.includes('OpenMorph + GPT'), choice === 0);
      const content = await page.$eval('main', el => el.innerText);
      for (const detail of ['either model', '19.4%', '5 more blasts', '21 more false alarms', '4 more blasts', '10 more false alarms']) {
        assert.equal(content.includes(detail), choice === 0, detail);
      }
      assert.equal(names.filter(name => name === 'OpenMorph').length, choice === 0 ? 1 : 0);
      assert(!names.some(name => /Iris|Duplex|Fovea/.test(name)));
      for (const model of ['Gemini 4 Neon', 'Gemini Helium', 'GPT-6.3 Astra', 'Claude Opus 5.5']) {
        assert(names.includes(model), model + ' missing from benchmark ' + choice);
      }
      for (const button of await page.$$('tbody button')) {
        await button.click();
        if (await button.evaluate(el => el.textContent === 'OpenMorph')) {
          await page.waitForFunction(() => document.querySelector('#method').innerText.includes('Fovea 1'));
        } else if (await button.evaluate(el => el.textContent === 'OpenMorph + GPT')) {
          await page.waitForFunction(() => document.querySelector('#method h3').textContent === 'OpenMorph + GPT');
          const method = await page.$eval('#method', el => el.innerText);
          assert.match(method, /GPT-6\.3 Astra/);
          assert.match(method, /counted it once/);
          assert(!method.includes('resized to'));
        } else if (await button.evaluate(el => el.textContent.includes(' · '))) {
          await page.waitForFunction(el => document.querySelector('#method h3').textContent === el.textContent, {}, button);
          const details = await page.$eval('#method', el => el.innerText);
          assert.match(details, /Haem.io specialist/i);
          assert.match(details, /calibration|at least 0.50/);
        } else if (choice === 0) {
          await page.waitForFunction(() => document.querySelector('#method').innerText.includes('Is the central target a blast?'));
        }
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
