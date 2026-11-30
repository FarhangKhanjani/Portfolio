/**
 * Renders the social preview images (Open Graph, 1200x630) and the Apple touch icon.
 *
 *   node scripts/render-og.mjs
 *
 * Output: public/og/en.jpg, public/og/de.jpg, public/apple-touch-icon.png
 * Re-run after changing the hero headline or the hero image.
 *
 * Needs Playwright with Chromium (a dev-time tool, not a site dependency):
 *   npx playwright install chromium
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { en } from '../src/i18n/translations/en.ts';
import { de } from '../src/i18n/translations/de.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
// Inline fonts and image as data URLs: a page created with setContent() may not load local files.
const dataUrl = (p, type) => `data:${type};base64,${readFileSync(root + p).toString('base64')}`;
const file = (p) =>
  dataUrl(p, p.endsWith('.woff2') ? 'font/woff2' : p.endsWith('.jpg') ? 'image/jpeg' : 'application/octet-stream');

const template = (t) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: 'Instrument Serif'; src: url('${file('public/fonts/instrument-serif-latin-400-normal.woff2')}'); }
  @font-face { font-family: 'Instrument Serif'; font-style: italic; src: url('${file('public/fonts/instrument-serif-latin-400-italic.woff2')}'); }
  @font-face { font-family: 'Inter'; font-weight: 100 900; src: url('${file('public/fonts/inter-latin-wght-normal.woff2')}'); }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; background: #0e1710; color: #ece8dc; font-family: Inter, sans-serif; position: relative; overflow: hidden; }
  .photo { position: absolute; top: 0; right: 0; width: 700px; height: 630px;
    background: url('${file('src/assets/images/hero-rising-light.jpg')}') 22% 55% / cover no-repeat; }
  .photo::after { content: ''; position: absolute; inset: 0;
    background: linear-gradient(to right, #0e1710 0%, rgba(14,23,16,0.55) 22%, transparent 50%); }
  .copy { position: absolute; left: 64px; top: 56px; bottom: 56px; width: 560px; display: flex; flex-direction: column; }
  .name { font-family: 'Instrument Serif', serif; font-size: 36px; }
  h1 { margin-top: auto; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: 54px; line-height: 1.04; letter-spacing: -0.01em; text-wrap: balance; }
  h1 em { color: #ecdcab; }
  .caption { margin-top: 36px; font-size: 20px; color: #a3a893; letter-spacing: 0.01em; }
  .rule { width: 64px; height: 2px; margin-top: 28px; background: linear-gradient(90deg, #ecdcab, #9ad4c8, #bfb0ea); }
</style></head><body>
  <div class="photo"></div>
  <div class="copy">
    <div class="name">${t.hero.name}</div>
    <h1>${t.hero.headlineStart} <em>${t.hero.headlineEnd}</em></h1>
    <div class="rule"></div>
    <div class="caption">${t.hero.caption}</div>
  </div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, t] of [['en', en], ['de', de]]) {
  await page.setContent(template(t), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}public/og/${lang}.jpg`, type: 'jpeg', quality: 86 });
  console.log(`public/og/${lang}.jpg`);
}

// Apple touch icon from the SVG favicon.
const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
const svg = readFileSync(`${root}public/favicon.svg`, 'utf8');
await icon.setContent(`<body style="margin:0">${svg.replace('<svg ', '<svg width="180" height="180" ')}</body>`);
await icon.screenshot({ path: `${root}public/apple-touch-icon.png` });
console.log('public/apple-touch-icon.png');
await browser.close();
