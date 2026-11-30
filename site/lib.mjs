/**
 * Website logic shared by the build script (Node) and the Netlify edge function (Deno).
 * Pure functions only: no file system, no network.
 */

export const SITE = 'https://wombtales.in';
export const IST_OFFSET = '+05:30';
/** Two articles a day, India time. */
export const SLOTS = ['09:30', '18:30'];

/**
 * Publish time of the n-th article (0-based) in the queue.
 * @param {number} index
 * @param {{ startDate: string, startSlot: number }} cfg startDate 'YYYY-MM-DD' (IST), startSlot 0 or 1
 * @returns {string} ISO time with the IST offset, e.g. 2026-11-24T18:30:00+05:30
 */
export function slotTime(index, cfg) {
  const total = cfg.startSlot + index;
  const day = Math.floor(total / SLOTS.length);
  const slot = SLOTS[total % SLOTS.length];
  const [y, m, d] = cfg.startDate.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + day));
  const iso = date.toISOString().slice(0, 10);
  return `${iso}T${slot}:00${IST_OFFSET}`;
}

export const isPublished = (item, now) => Date.parse(item.publishAt) <= now.getTime();

export function publishedArticles(articles, now) {
  return articles
    .filter((a) => isPublished(a, now))
    .sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));
}

/** '/articles/x', '/articles/x/', '/articles/x/index.html' → 'x'. '/articles/' → ''. */
export function articleSlugFromPath(pathname) {
  return articlePathInfo(pathname)?.slug ?? null;
}

/**
 * Article paths in either language: '/articles/x/' → { lang: 'en', slug: 'x' },
 * '/hi/articles/x/' → { lang: 'hi', slug: 'x' }, '/hi/articles/' → { lang: 'hi', slug: '' }.
 */
export function articlePathInfo(pathname) {
  const m = /^(\/hi)?\/articles\/?([^/]*)(?:\/(?:index\.html)?)?$/.exec(pathname);
  return m ? { lang: m[1] ? 'hi' : 'en', slug: decodeURIComponent(m[2] ?? '') } : null;
}

/** Address of an article (or the list, with slug '') in a language. */
export const articleUrl = (slug, lang = 'en') =>
  `${lang === 'hi' ? '/hi' : ''}/articles/${slug ? `${slug}/` : ''}`;

/** Topics that group the articles on the "Start here" page and link related reading. */
export const TOPICS = [
  {
    id: 'garbh-sanskar',
    en: 'Garbh Sanskar basics',
    hi: 'गर्भ संस्कार की शुरुआत',
    emoji: '🌸',
    intro: 'What Garbh Sanskar is, and how Wombtales helps you practise it gently every day.',
  },
  {
    id: 'trimesters',
    en: 'Trimesters and check-ups',
    hi: 'तिमाही और जाँच',
    emoji: '🗓️',
    intro: 'What to expect month by month, and which check-ups and tests come when.',
  },
  {
    id: 'food',
    en: 'Food and nutrition',
    hi: 'खान-पान',
    emoji: '🥗',
    intro: 'Simple Indian food, water, iron and the nutrients that matter in pregnancy.',
  },
  {
    id: 'body',
    en: 'Body and comfort',
    hi: 'शरीर और आराम',
    emoji: '🤰',
    intro: 'Everyday relief for nausea, back pain, sleep, exercise and the seasons.',
  },
  {
    id: 'baby',
    en: 'Your baby',
    hi: 'आपका बच्चा',
    emoji: '👣',
    intro: "Your baby's growth and movements, and how to get to know them.",
  },
  {
    id: 'safety',
    en: 'Warning signs and safety',
    hi: 'ख़तरे के संकेत और सुरक्षा',
    emoji: '🚑',
    intro: 'Signs that mean you should call your doctor or go to the hospital straight away.',
  },
  {
    id: 'mind',
    en: 'Mind, calm and bonding',
    hi: 'मन, शांति और जुड़ाव',
    emoji: '💗',
    intro: 'Calm breathing, worries and moods, and ways to bond with your baby.',
  },
  {
    id: 'stories',
    en: 'Stories, shlokas and culture',
    hi: 'कहानियाँ, श्लोक और संस्कृति',
    emoji: '🪷',
    intro: "Stories from our scriptures, shlokas, music and Haryana's festivals and folk arts.",
  },
];

/** Does an article (weeks "16-28") suit a pregnancy week? */
export function coversWeek(a, week) {
  const m = /^(\d+)\s*-\s*(\d+)$/.exec(String(a.weeks ?? ''));
  return m ? week >= Number(m[1]) && week <= Number(m[2]) : false;
}
const weekSpan = (a) => {
  const m = /^(\d+)\s*-\s*(\d+)$/.exec(String(a.weeks ?? ''));
  return m ? Number(m[2]) - Number(m[1]) : 99;
};

/** Published articles for a pregnancy week, the most specific first. */
export function articlesForWeek(articles, week, now, max = 4) {
  return publishedArticles(articles, now)
    .filter((a) => coversWeek(a, week))
    .sort((a, b) => weekSpan(a) - weekSpan(b))
    .slice(0, max);
}

/** Published articles from a list of slugs (in that order), at most `max`. */
export function pickPublished(articles, slugs, now, max = 3) {
  const bySlug = new Map(articles.map((a) => [a.slug, a]));
  return slugs
    .map((s) => bySlug.get(s))
    .filter((a) => a && isPublished(a, now))
    .slice(0, max);
}

/** Last change date of an article: its update date if it was refreshed, else publish date. */
export const modifiedOf = (a) =>
  a.updated && a.updated > a.publishAt.slice(0, 10) ? a.updated : a.publishAt.slice(0, 10);

export const escapeXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** hreflang links for a page that has English and Hindi versions. */
export const altLinks = (enPath, hiPath) => [
  { hreflang: 'en-IN', href: SITE + enPath },
  { hreflang: 'hi-IN', href: SITE + hiPath },
  { hreflang: 'x-default', href: SITE + enPath },
];

export function sitemapXml(staticUrls, articles, now) {
  const pub = publishedArticles(articles, now);
  const urls = [
    ...staticUrls.map((u) => ({ loc: SITE + u.path, lastmod: u.lastmod })),
    ...(pub.length
      ? [
          { loc: `${SITE}/hi/articles/`, lastmod: modifiedOf(pub[0]) },
          { loc: `${SITE}/start-here/`, lastmod: modifiedOf(pub[0]) },
        ]
      : []),
    ...pub.flatMap((a) => {
      const en = articleUrl(a.slug, 'en');
      const hi = articleUrl(a.slug, 'hi');
      const alt = a.title_hi ? altLinks(en, hi) : null;
      return [
        { loc: SITE + en, lastmod: modifiedOf(a), alt },
        ...(alt ? [{ loc: SITE + hi, lastmod: modifiedOf(a), alt }] : []),
      ];
    }),
  ];
  const body = urls
    .map(
      (u) =>
        `  <url><loc>${escapeXml(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${(u.alt ?? []).map((l) => `<xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${escapeXml(l.href)}"/>`).join('')}</url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
}

export function rssXml(articles, now) {
  const items = publishedArticles(articles, now)
    .slice(0, 30)
    .map(
      (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${SITE}/articles/${a.slug}/</link>
      <guid>${SITE}/articles/${a.slug}/</guid>
      <pubDate>${new Date(a.publishAt).toUTCString()}</pubDate>
      <description>${escapeXml(a.description)}</description>
    </item>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Wombtales articles</title>
    <link>${SITE}/articles/</link>
    <description>Calm, honest reading for mothers-to-be, in English and Hindi. General information only, not medical advice.</description>
    <language>en-IN</language>
${items}
  </channel>
</rss>
`;
}

/** llms.txt: a plain map of the site for AI assistants and answer engines. */
export function llmsTxt(staticUrls, articles, now) {
  const pub = publishedArticles(articles, now);
  const lines = [
    '# Wombtales',
    '',
    "> Wombtales (https://wombtales.in) is a free, private pregnancy companion web app from India, in English and Hindi. It offers a daily shloka, story, gentle game, raga and talk-to-baby idea. No login, no ads, and all personal data stays on the user's phone. Content is general information only, not medical advice; readers should consult their doctor.",
    '',
    '## Key pages',
    `- [Start here: articles by topic](${SITE}/start-here/)`,
    `- [Articles in Hindi (हिंदी लेख)](${SITE}/hi/articles/)`,
    ...staticUrls.filter((u) => u.title).map((u) => `- [${u.title}](${SITE}${u.path})`),
    '',
    '## Articles',
    ...pub.map(
      (a) =>
        `- [${a.title}](${SITE}/articles/${a.slug}/): ${a.description}${a.title_hi ? ` Hindi: [${a.title_hi}](${SITE}/hi/articles/${a.slug}/)` : ''}`,
    ),
    '',
  ];
  return lines.join('\n');
}
