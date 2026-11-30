#!/usr/bin/env node
/**
 * Share images (1200×630 JPEG) for each article: the English and Hindi titles on a Wombtales
 * card, so WhatsApp, Facebook and X show a preview of that exact article.
 *
 * Drawn in Chromium (Playwright), which shapes Hindi text correctly, with the fonts bundled in
 * site/fonts. Images are saved to public/og/<slug>.jpg and committed, so the Netlify build
 * needs no browser. Run `npm run og` after writing new articles; existing images are kept.
 *
 * Usage: node site/og.mjs [--all]   (--all redraws every image)
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeXml as esc } from './lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
export const OG_DIR = join(ROOT, 'public/og');

/** Path of an article's share image on the site, or the general image if none was drawn yet. */
export const ogPathFor = (slug) =>
  existsSync(join(OG_DIR, `${slug}.jpg`)) ? `/og/${slug}.jpg` : '/og-image.png';

const LOGO = `<svg viewBox="0 0 512 512" width="72" height="72" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#F4C2C2"/><circle cx="256" cy="268" r="168" fill="#FFF8F3"/><g transform="translate(256 300)"><path d="M0 -150 C 38 -96 38 -40 0 0 C -38 -40 -38 -96 0 -150 Z" fill="#E89A9A"/><path d="M0 0 C -30 -60 -92 -92 -138 -84 C -128 -30 -72 6 0 0 Z" fill="#D8CCF0"/><path d="M0 0 C 30 -60 92 -92 138 -84 C 128 -30 72 6 0 0 Z" fill="#D8CCF0"/><path d="M0 0 C -44 -34 -100 -36 -150 -14 C -110 26 -48 30 0 0 Z" fill="#CDEBDD"/><path d="M0 0 C 44 -34 100 -36 150 -14 C 110 26 48 30 0 0 Z" fill="#CDEBDD"/></g></svg>`;

/**
 * HTML for one card.
 * @param {{ title: string, title_hi?: string, category: string }} a
 * @param {Record<string, string>} fonts  data URLs of the bundled fonts
 */
export function ogHtml(a, fonts) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Nunito;font-weight:800;src:url(${fonts.nunito800})}
@font-face{font-family:Nunito;font-weight:400;src:url(${fonts.nunito400})}
@font-face{font-family:NotoDeva;font-weight:700;src:url(${fonts.deva700})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Nunito,NotoDeva,sans-serif;color:#3B2F35;
 background:linear-gradient(135deg,#FFF8F3,#FCE7E7);position:relative}
.b1,.b2{position:absolute;border-radius:50%}
.b1{width:380px;height:380px;right:-110px;top:-110px;background:#D8CCF0;opacity:.45}
.b2{width:300px;height:300px;right:-110px;bottom:-120px;background:#CDEBDD;opacity:.55}
.wrap{position:absolute;inset:70px 120px 46px 80px;display:flex;flex-direction:column}
.chip{align-self:flex-start;background:#F4C2C2;border-radius:999px;padding:10px 24px;font-weight:800;font-size:24px;letter-spacing:2px;text-transform:uppercase}
h1{margin-top:30px;font-weight:800;font-size:62px;line-height:1.14;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
h2{margin-top:22px;font-family:NotoDeva,sans-serif;font-weight:700;font-size:38px;line-height:1.4;color:#7A5C6A;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.foot{margin-top:auto;display:flex;align-items:center;gap:18px}
.foot strong{display:block;font-size:34px;font-weight:800}
.foot span{font-size:24px;color:#7A5C6A;font-weight:400}
</style></head><body><div class="b1"></div><div class="b2"></div><div class="wrap">
<div class="chip">${esc(a.category)}</div>
<h1>${esc(a.title)}</h1>
${a.title_hi ? `<h2 lang="hi">${esc(a.title_hi)}</h2>` : ''}
<div class="foot">${LOGO}<div><strong>Wombtales</strong><span>wombtales.in · English &amp; <span lang="hi" style="font-family:NotoDeva">हिंदी</span></span></div></div>
</div></body></html>`;
}

async function loadFonts() {
  const url = async (f) =>
    `data:font/ttf;base64,${(await readFile(join(HERE, 'fonts', f))).toString('base64')}`;
  return {
    nunito800: await url('Nunito_800ExtraBold.ttf'),
    nunito400: await url('Nunito_400Regular.ttf'),
    deva700: await url('NotoSansDevanagari_700Bold.ttf'),
  };
}

async function main() {
  const all = process.argv.includes('--all');
  const { loadArticles } = await import('./build.mjs');
  const articles = await loadArticles();
  const todo = articles.filter((a) => all || !existsSync(join(OG_DIR, `${a.slug}.jpg`)));
  if (!todo.length) return console.log('og: all share images are up to date');
  await mkdir(OG_DIR, { recursive: true });
  const fonts = await loadFonts();
  const { chromium } = await import('playwright');
  const browser = await chromium.launch();
  const pageObj = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const a of todo) {
    await pageObj.setContent(ogHtml(a, fonts), { waitUntil: 'load' });
    await pageObj.evaluate(() => document.fonts.ready);
    await pageObj.screenshot({ path: join(OG_DIR, `${a.slug}.jpg`), type: 'jpeg', quality: 86 });
  }
  await browser.close();
  console.log(`og: drew ${todo.length} share image(s) in public/og/`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
