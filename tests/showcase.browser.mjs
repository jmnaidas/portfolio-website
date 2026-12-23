import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { projects, getPreviewUrl } from '../data/projects.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.argv[2] || 'http://127.0.0.1:3461';
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
async function check(width, colorScheme) {
  const page = await browser.newPage({ viewport: { width, height: 920 }, colorScheme, reducedMotion: 'reduce' });
  page.setDefaultTimeout(8000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) errors.push(r.status() + ' ' + r.url().split('?')[0]); });
  const overflow = async () => assert.ok(await page.evaluate(() =>
    [document.documentElement, ...document.querySelectorAll('dialog[open], .shot-view, .project-detail')].every(el => el.scrollWidth <= el.clientWidth + 1)), 'overflow ' + width + page.url());
  await page.goto(base + '/#independent');
  await page.waitForTimeout(650);
  assert.equal(await page.locator('.project-card').count(), 10);
  assert.equal(await page.locator('.project-card img, .project-card picture, .project-card canvas, .project-card video').count(), 0);
  assert.ok(await page.locator('.project-card, .project-card *').evaluateAll(nodes =>
    nodes.every(node => ['', '::before', '::after'].every(pseudo => !getComputedStyle(node, pseudo).backgroundImage.includes('url(')))));
  assert.equal(await page.locator('#project-elemental-saga').count(), 0);
  await overflow();
  const dialog = page.locator('dialog[open]');
  for (const project of projects) {
    const slug = project.slug;
    await page.locator('#project-' + slug).click();
    await dialog.waitFor();
    assert.equal(await dialog.locator('h1').innerText(), project.title);
    await overflow();
    assert.equal(await dialog.locator('iframe').count(), 0);
    assert.equal(await dialog.locator('[id^=preview-launch]').count(), Number(!!getPreviewUrl(project)));
    assert.equal(await dialog.locator('.shot-grid button').count(), project.showcase?.shots.length || 0);
    if (project.showcase) {
      assert.equal(await dialog.locator('.showcase h2').innerText(), 'Inside ' + project.showcase.name);
      assert.equal(await dialog.locator('figcaption strong').count(), project.showcase.shots.length);
      await dialog.locator('.showcase').evaluate(el => {
        const host = el.closest('dialog');
        host.scrollTop += el.getBoundingClientRect().top - host.getBoundingClientRect().top - 84;
      });
      await dialog.locator('.showcase img').evaluateAll(images => Promise.all(images.map(img => { img.loading = 'eager'; return img.decode(); })));
      await page.screenshot({ path: 'tmp/modal/' + slug + '-' + width + '-' + colorScheme + '.png' });
      const lead = dialog.locator('.shot-grid button').first();
      await lead.scrollIntoViewIfNeeded();
      await lead.click();
      const view = page.locator('.shot-view');
      await view.waitFor();
      const scroll = await dialog.evaluate(el => el.scrollTop);
      await overflow();
      if (project.showcase.shots.length > 1) {
        await page.keyboard.press('ArrowRight');
        await view.getByText(/^2 \//).waitFor();
        await view.getByText('Previous').click();
        await view.getByText(/^1 \//).waitFor();
      }
      if (slug === 'sage') {
        await page.keyboard.press('ArrowLeft');
        await page.keyboard.press('ArrowLeft');
        await view.getByText(/^5 \//).waitFor();
        const enlarged = await view.locator('img').boundingBox();
        const compact = await dialog.locator('.compact img').first().boundingBox();
        assert.ok(enlarged.width > compact.width, 'Mini should open larger');
      }
      await page.keyboard.press('Escape');
      await view.waitFor({ state: 'hidden' });
      await page.waitForFunction(() => document.activeElement === document.querySelector('.shot-grid button'));
      assert.equal(await dialog.evaluate(el => el.scrollTop), scroll);
    }
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    if (slug === 'sage') {
      await page.goForward();
      await dialog.waitFor();
      await page.goBack();
      await dialog.waitFor({ state: 'hidden' });
    }
  }
  for (const {slug, showcase} of projects) {
    await page.goto(base + '/projects/' + slug);
    await overflow();
    if (showcase) {
      const gallery = page.locator('.showcase');
      await gallery.locator('img').evaluateAll(images => Promise.all(images.map(img => { img.loading = 'eager'; return img.decode(); })));
      await gallery.screenshot({ style: 'header, .skip-link { visibility: hidden !important }', path: 'tmp/qa/' + slug + '-' + width + '-' + colorScheme + '.png' });
      await gallery.locator('button').first().click();
      await page.locator('.shot-controls button').first().click();
      await page.locator('.shot-view').waitFor({ state: 'hidden' });
    }
  }
  if (width === 390) {
    await page.route('**/_next/image**', route => route.abort());
    await page.goto(base + '/projects/kitchain');
    await page.locator('.shot-grid button').first().scrollIntoViewIfNeeded();
    const missing = page.getByText('Screenshot unavailable');
    await missing.last().waitFor();
    assert.equal(await missing.count(), projects[0].showcase.shots.length);
  }
  console.log('passed', width, colorScheme);
  await page.close();
}
try {
  for (const scheme of ['light', 'dark']) {
    for (const width of [1440, 768, 390, 430]) await check(width, scheme);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
