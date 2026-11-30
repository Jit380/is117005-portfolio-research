const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const base = 'https://jit380.github.io/is117005-portfolio-research/portfolio/';
async function review() {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    const page = await browser.newPage();
    for (const width of [320, 375, 1280]) {
      await page.setViewportSize({width,height:850});
      for (const path of ['index.html','eko.html','group.html','hero-guide.html','contact.html']) {
        const response = await page.goto(base + path);
        assert.equal(response.status(), 200);
        assert.equal(await page.locator('main h1').count(), 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
        await page.keyboard.press('Enter');
        assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').evaluate(el => getComputedStyle(el).outlineStyle),'solid');
        await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
        const violations = await page.evaluate(async () => (await axe.run()).violations.map(v => v.id));
        assert.deepEqual(violations, []);
        console.log(width,path,'passed reflow, focus, skip and axe');
      }
    }
  } finally { await browser.close(); }
}
review().catch(error => { console.error(error); process.exitCode = 1; });
