const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const base = process.env.PORTFOLIO_BASE_URL || 'https://jit380.github.io/is117005-portfolio-research/portfolio/';
const projectLinks = {
  eko: [
    'https://jit380.github.io/is117-brand-studio/',
    'https://github.com/Jit380/is117-brand-studio',
    'eko.html',
    'https://github.com/Jit380/is117-brand-studio/issues?q=is%3Aissue',
  ],
  autoclarity: [
    'https://jit380.github.io/autoclarity/',
    'https://github.com/Jit380/autoclarity',
    'https://github.com/Jit380/autoclarity-research/issues/?q=is%3Aissue',
    'autoclarity.html',
  ],
};
const imageCounts = { 'index.html': 4, 'eko.html': 3, 'autoclarity.html': 2 };
async function review() {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: 'chrome' }),
  });
  try {
    const page = await browser.newPage();
    await page.goto(new URL('../', base).href);
    if (new URL(base).pathname !== '/') {
      const nameColor = await page.locator('.VPHero .name').evaluate(el => getComputedStyle(el).getPropertyValue('--vp-home-hero-name-color').trim());
      assert.ok(['#086b62', '#65dbbf'].includes(nameColor), nameColor);
    } else {
      assert.match(await page.locator('main h1').innerText(), /Hi, I’m Jit Patel/);
    }
    for (const width of [320, 375, 1280]) {
      await page.setViewportSize({width,height:850});
      for (const path of ['index.html', 'eko.html', 'autoclarity.html', 'contact.html', 'group.html', 'hero-guide.html']) {
        const response = await page.goto(base + path);
        assert.equal(response.status(), 200);
        assert.equal(await page.locator('main h1').count(), 1);
        const images = page.locator('main img');
        assert.equal(await images.count(), imageCounts[path] ?? 1);
        for (const image of await images.all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate(element => element.decode());
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        assert.ok(await images.evaluateAll(elements => elements.every(image => image.naturalWidth > 0 && image.clientWidth > 0)));
        const headingColor = await page.locator('main h1').evaluate(el => getComputedStyle(el).color);
        assert.equal(headingColor, 'rgb(105, 43, 178)');
        assert.equal(await page.locator('header .resume-link').count(), 0);
        assert.equal(await page.locator('header').getByRole('link', { name: 'GitHub profile' }).count(), 1);
        assert.equal(await page.locator('header').getByRole('link', { name: 'LinkedIn profile' }).count(), 1);
        assert.equal(await page.locator('footer').getByRole('link', { name: 'Back to top' }).getAttribute('href'), '#top');
        if (path === 'index.html') {
          assert.match(await page.locator('.home-intro').innerText(), /Forward Deployed Engineering and Applied AI Engineering/);
          assert.deepEqual(await page.locator('main > section').evaluateAll(sections =>
            sections.map(section => section.id)), ['work', 'skills', 'about', 'contact']);
          assert.equal(await page.getByRole('region', { name: 'Skills & Tools' }).getByRole('listitem').count(), 10);
          assert.equal(await page.locator('.home-intro img').getAttribute('src'), 'eko-lotus.webp');
          assert.equal(await page.locator('#about img').getAttribute('src'), 'jit-patel-portrait.webp');
          assert.equal(await page.locator('#work .showcase-reverse img').getAttribute('src'), 'autoclarity-vehicle.webp');
          const contact = page.getByRole('region', { name: 'Get in touch with me.' });
          assert.equal(await contact.getByRole('link', { name: 'Request my résumé' }).getAttribute('href'),
            'https://github.com/Jit380/is117005-portfolio-research/issues/new?template=resume.md');
          assert.match(await contact.locator('#contact-privacy').innerText(), /public and require sign-in/);
          assert.equal(await contact.locator(':scope > h2').evaluate(heading =>
            heading.getBoundingClientRect().right > heading.nextElementSibling.getBoundingClientRect().left), width <= 760);
          assert.deepEqual(await page.locator('#work .project-actions').evaluateAll(groups =>
            groups.map(group => [...group.querySelectorAll('a')].map(link => link.getAttribute('href')))),
          Object.values(projectLinks));
          assert.equal(await page.getByRole('link', { name: 'AutoClarity Collaboration (opens in a new tab)' }).getAttribute('target'), '_blank');
          assert.equal(await page.locator('footer a[href="group.html"]').count(), 1);
          assert.deepEqual(await page.locator('#work h3 a').evaluateAll(links =>
            links.map(link => link.getAttribute('href'))), ['eko.html', 'autoclarity.html']);
        }
        if (path === 'autoclarity.html') {
          const evidence = page.getByRole('region', { name: 'Team Collaboration & Development Evidence' });
          assert.equal(await evidence.getByRole('link', { name: 'Contribution verification issue #8' }).count(), 1);
          assert.equal(await evidence.getByRole('link', { name: 'Original feedback' }).count(), 1);
          assert.equal(await evidence.getByRole('link', { name: 'Dashboard implementation commit' }).count(), 1);
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
        await page.keyboard.press('Enter');
        assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').evaluate(el => getComputedStyle(el).outlineStyle),'solid');
        const nextLink = await page.locator(':focus').getAttribute('href');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Shift+Tab');
        assert.equal(await page.locator(':focus').getAttribute('href'), nextLink);
        if (path === 'index.html') {
          await page.keyboard.press('Enter');
          assert.equal(new URL(page.url()).hash, '#work');
          await page.keyboard.press('Tab');
          assert.equal(await page.locator(':focus').getAttribute('href'), 'eko.html');
        }
        await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
        const violations = await page.evaluate(async () => (await axe.run()).violations.map(v => v.id));
        assert.deepEqual(violations, []);
        console.log(width,path,'passed reflow, focus, skip and axe');
      }
    }
  } finally { await browser.close(); }
}
review().catch(error => { console.error(error); process.exitCode = 1; });
