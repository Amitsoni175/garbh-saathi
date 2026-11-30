import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import {
  faqFromMd,
  hindiSummary,
  loadArticles,
  parseFrontMatter,
  relatedSlugs,
  splitLanguages,
} from './build.mjs';
import { fillPlaceholders, handle } from './gate.mjs';
import {
  TOPICS,
  articlePathInfo,
  articleSlugFromPath,
  articlesForWeek,
  llmsTxt,
  modifiedOf,
  rssXml,
  sitemapXml,
  slotTime,
} from './lib.mjs';
import { DISCLAIMER } from './templates.mjs';

const cfg = { startDate: '2026-11-24', startSlot: 1 };
const art = (slug, publishAt, extra = {}) => ({
  slug,
  publishAt,
  title: `T ${slug}`,
  title_hi: `हि ${slug}`,
  topic: 'body',
  weeks: '',
  updated: '',
  ...extra,
  description: `D ${slug}`,
  category: 'Guide',
  emoji: '📘',
  readingMin: 3,
});
const data = {
  staticUrls: [{ path: '/', title: 'Home' }],
  articles: [
    art('old', '2026-11-24T18:30:00+05:30', { weeks: '16-28' }),
    art('soon', '2026-11-25T09:30:00+05:30', { weeks: '20-22' }),
  ],
};
const before = new Date('2026-11-25T09:29:00+05:30');
const after = new Date('2026-11-25T09:30:00+05:30');
const next = () => new Response('STATIC');

describe('publishing schedule', () => {
  it('uses 9:30 AM and 6:30 PM India time, two a day, forever', () => {
    expect(slotTime(0, cfg)).toBe('2026-11-24T18:30:00+05:30');
    expect(slotTime(1, cfg)).toBe('2026-11-25T09:30:00+05:30');
    expect(slotTime(2, cfg)).toBe('2026-11-25T18:30:00+05:30');
    expect(slotTime(3, cfg)).toBe('2026-11-26T09:30:00+05:30');
    expect(slotTime(2 * 365, cfg)).toBe('2027-11-24T18:30:00+05:30');
    // 09:30 IST is 04:00 UTC
    expect(new Date(slotTime(1, cfg)).toISOString()).toBe('2026-11-25T04:00:00.000Z');
  });

  it('reads article paths', () => {
    expect(articleSlugFromPath('/articles/')).toBe('');
    expect(articleSlugFromPath('/articles')).toBe('');
    expect(articleSlugFromPath('/articles/abc/')).toBe('abc');
    expect(articleSlugFromPath('/articles/abc')).toBe('abc');
    expect(articleSlugFromPath('/articles/abc/index.html')).toBe('abc');
    expect(articleSlugFromPath('/stories/x/')).toBeNull();
    expect(articlePathInfo('/hi/articles/abc/')).toEqual({ lang: 'hi', slug: 'abc' });
    expect(articlePathInfo('/hi/articles/')).toEqual({ lang: 'hi', slug: '' });
    expect(articlePathInfo('/articles/abc/')).toEqual({ lang: 'en', slug: 'abc' });
  });
});

describe('edge gate', () => {
  it('hides an article until its time, then serves it', async () => {
    const r1 = await handle(new Request('https://wombtales.in/articles/soon/'), before, next, data);
    expect(r1.status).toBe(404);
    expect(await r1.text()).toContain('Coming soon');
    const r2 = await handle(new Request('https://wombtales.in/articles/soon/'), after, next, data);
    expect(await r2.text()).toBe('STATIC');
    const r3 = await handle(new Request('https://wombtales.in/articles/nope/'), after, next, data);
    expect(r3.status).toBe(404);
  });

  it('lists, maps and feeds only published articles', async () => {
    const list = await (
      await handle(new Request('https://wombtales.in/articles/'), before, next, data)
    ).text();
    expect(list).toContain('/articles/old/');
    expect(list).not.toContain('/articles/soon/');
    expect(list).toContain(DISCLAIMER.en.slice(0, 40));
    const map = await (
      await handle(new Request('https://wombtales.in/sitemap.xml'), after, next, data)
    ).text();
    expect(map).toContain('https://wombtales.in/articles/soon/');
    expect(sitemapXml(data.staticUrls, data.articles, before)).not.toContain('/articles/soon/');
    expect(rssXml(data.articles, before)).not.toContain('/articles/soon/');
    expect(llmsTxt(data.staticUrls, data.articles, after)).toContain('/articles/soon/');
  });

  it('gates the Hindi pages too, and serves the Hindi list and Start here', async () => {
    const r1 = await handle(
      new Request('https://wombtales.in/hi/articles/soon/'),
      before,
      next,
      data,
    );
    expect(r1.status).toBe(404);
    const hiList = await (
      await handle(new Request('https://wombtales.in/hi/articles/'), before, next, data)
    ).text();
    expect(hiList).toContain('<html lang="hi">');
    expect(hiList).toContain('/hi/articles/old/');
    expect(hiList).not.toContain('/hi/articles/soon/');
    const start = await (
      await handle(new Request('https://wombtales.in/start-here/'), before, next, data)
    ).text();
    expect(start).toContain('/articles/old/');
    expect(start).not.toContain('/articles/soon/');
  });

  it('pairs English and Hindi pages in the sitemap', () => {
    const map = sitemapXml(data.staticUrls, data.articles, before);
    expect(map).toContain('<loc>https://wombtales.in/hi/articles/old/</loc>');
    expect(map).toContain('hreflang="hi-IN" href="https://wombtales.in/hi/articles/old/"');
    expect(map).not.toContain('/hi/articles/soon/');
  });

  it('fills Read next and week reading with published articles only', async () => {
    const page = '<p><!--wt-related:en:soon,old--></p><!--wt-week:21-->';
    const out = fillPlaceholders(page, data.articles, before);
    expect(out).toContain('Read next');
    expect(out).toContain('/articles/old/');
    expect(out).not.toContain('/articles/soon/');
    expect(out).toContain('Reading for week 21');
    expect(articlesForWeek(data.articles, 21, after).map((a) => a.slug)).toEqual(['soon', 'old']);
    expect(fillPlaceholders('<!--wt-related:en:soon-->', data.articles, before)).toBe('');
    const served = await handle(
      new Request('https://wombtales.in/pregnancy-week/21/'),
      before,
      () => new Response(page, { headers: { 'content-type': 'text/html' } }),
      data,
    );
    expect(await served.text()).toContain('/articles/old/');
  });

  it('uses the update date when an article is refreshed', () => {
    const a = art('x', '2026-11-24T18:30:00+05:30');
    expect(modifiedOf(a)).toBe('2026-11-24');
    expect(modifiedOf({ ...a, updated: '2027-01-10' })).toBe('2027-01-10');
  });

  it('leaves other pages alone', async () => {
    const r = await handle(
      new Request('https://wombtales.in/stories/abhimanyu/'),
      before,
      next,
      data,
    );
    expect(await r.text()).toBe('STATIC');
  });
});

describe('articles', () => {
  it('parses front matter and splits English / Hindi', () => {
    const { meta, body } = parseFrontMatter(
      "---\nday: 3\ntitle: 'It''s here'\n---\n# A\n\nhello\n\n---\n\n# बी\n\nनमस्ते",
    );
    expect(meta).toEqual({ day: 3, title: "It's here" });
    const { en, hi } = splitLanguages(body);
    expect(en).toContain('hello');
    expect(hi).toContain('नमस्ते');
  });

  it('every written article is complete, scheduled in order, and medically careful', async () => {
    const list = await loadArticles();
    expect(list.length).toBeGreaterThanOrEqual(16);
    const slugs = new Set(list.map((a) => a.slug));
    expect(slugs.size).toBe(list.length);
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      expect(a.publishAt).toBe(slotTime(i, cfg));
      expect(a.title, a.file).toBeTruthy();
      expect(a.description, a.file).toBeTruthy();
      expect(a.description.length, a.file).toBeLessThanOrEqual(170);
      expect(a.en.length, a.file).toBeGreaterThan(500);
      expect(a.hi.length, a.file).toBeGreaterThan(200);
      const all = (a.en + a.hi).toLowerCase();
      for (const banned of ['putra prapti', 'boy or girl', 'guaranteed', 'cure'])
        expect(all, `${a.file}: ${banned}`).not.toContain(banned);
      expect(
        TOPICS.map((t) => t.id),
        `${a.file}: topic`,
      ).toContain(a.meta.topic);
      if (a.meta.weeks) expect(String(a.meta.weeks), a.file).toMatch(/^\d+-\d+$/);
      expect(a.description_hi.length, a.file).toBeGreaterThan(40);
      expect(a.description_hi.length, a.file).toBeLessThanOrEqual(160);
    }
    const rel = relatedSlugs(
      list.find((a) => a.slug === 'back-pain-in-pregnancy'),
      list,
    );
    expect(rel).not.toContain('back-pain-in-pregnancy');
    expect(rel.length).toBe(8);
  });

  it('makes a short Hindi description', () => {
    expect(hindiSummary('# शीर्षक\n\nपहला **वाक्य** है।\n\n## आगे')).toBe('पहला वाक्य है।');
  });

  it('reads FAQ questions for structured data', () => {
    const md =
      '## Intro\n\ntext\n\n## Frequently asked questions\n\n### Is it safe?\n\nAsk your **doctor**.\n\n### When?\n\nAround week 20.\n\n## Sources\n\nWHO';
    expect(faqFromMd(md)).toEqual([
      { q: 'Is it safe?', a: 'Ask your doctor.' },
      { q: 'When?', a: 'Around week 20.' },
    ]);
    expect(faqFromMd('## Other\n\nno faq')).toEqual([]);
  });

  it('schedule file matches the tested start', async () => {
    const s = JSON.parse(await readFile('docs/articles/schedule.json', 'utf8'));
    expect({ startDate: s.startDate, startSlot: s.startSlot }).toEqual(cfg);
  });
});
