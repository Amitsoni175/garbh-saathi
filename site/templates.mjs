/**
 * HTML templates for the Wombtales website pages. Pure string functions, used by the
 * build script (Node) and the edge function (Deno).
 */
import {
  SITE,
  TOPICS,
  articleUrl,
  escapeXml as esc,
  modifiedOf,
  publishedArticles,
} from './lib.mjs';

export const DISCLAIMER = {
  en: 'General information only, not medical advice. Wombtales is not a healthcare provider, and every pregnancy is different. Please consult your doctor before making any health decision. In an emergency, call 108 or 102, or go to the nearest hospital.',
  hi: 'यह केवल सामान्य जानकारी है, चिकित्सा सलाह नहीं। Wombtales कोई स्वास्थ्य सेवा प्रदाता नहीं है, और हर प्रेग्नेंसी अलग होती है। कोई भी स्वास्थ्य निर्णय लेने से पहले कृपया अपने डॉक्टर से सलाह लें। आपात स्थिति में 108 या 102 पर कॉल करें, या नज़दीकी अस्पताल जाएँ।',
};

export function disclaimerBox() {
  return `<aside class="disclaimer" role="note" aria-label="Disclaimer">
  <strong>⚕️ Please note</strong>
  <p data-lang="en">${esc(DISCLAIMER.en)}</p>
  <p data-lang="hi" lang="hi">${esc(DISCLAIMER.hi)}</p>
</aside>`;
}

const NAV = [
  ['/start-here/', 'Start here'],
  ['/articles/', 'Articles'],
  ['/pregnancy-week/', 'Week by week'],
  ['/calendar/', 'Calendar'],
  ['/stories/', 'Stories'],
  ['/thoughts/', 'Thoughts'],
  ['/about/', 'Our story'],
];

export function header(active) {
  const links = NAV.map(
    ([href, label]) =>
      `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`,
  ).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"><span></span></div>
<header class="site-header">
  <a class="brand" href="/"><img src="/icons/icon.svg" alt="" width="34" height="34" /><span>Wombtales</span></a>
  <nav aria-label="Main">${links}</nav>
  <a class="btn btn-small" href="/">Open app</a>
</header>`;
}

export function footer() {
  return `<footer class="site-footer">
  <div class="cta-card">
    <p><strong>Wombtales</strong> is a free, private pregnancy companion: a daily shloka, story, gentle game, raga and talk-to-baby idea. No login, no ads, works offline.</p>
    <a class="btn" href="/">🌸 Open the app</a>
  </div>
  <nav aria-label="Footer">
    <a href="/start-here/">Start here</a><a href="/articles/">Articles</a><a href="/hi/articles/" lang="hi">हिंदी लेख</a><a href="/pregnancy-week/">Week by week</a><a href="/calendar/">Calendar</a><a href="/stories/">Stories</a><a href="/thoughts/">Thoughts</a><a href="/about/">Our story</a><a href="/privacy/">Privacy</a><a href="/feed.xml">RSS</a>
  </nav>
  <p class="small">${esc(DISCLAIMER.en)}</p>
</footer>`;
}

/**
 * Full page shell.
 * @param {{ path: string, title: string, description: string, body: string, active?: string,
 *   jsonLd?: object[], ogType?: string, published?: string, modified?: string, bilingual?: boolean,
 *   noindex?: boolean, lang?: 'en' | 'hi', alternates?: { hreflang: string, href: string }[],
 *   ogImage?: string }} p
 */
export function page(p) {
  const url = SITE + p.path;
  const lang = p.lang ?? 'en';
  const alts = (p.alternates ?? [])
    .map((l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${esc(l.href)}" />`)
    .join('\n    ');
  const ld = (p.jsonLd ?? [])
    .map(
      (o) =>
        `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`,
    )
    .join('\n    ');
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    ${p.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`}
    ${alts}
    <link rel="icon" type="image/svg+xml" href="/icons/icon.svg" />
    <link rel="alternate" type="application/rss+xml" title="Wombtales articles" href="/feed.xml" />
    <meta property="og:type" content="${p.ogType ?? 'website'}" />
    <meta property="og:site_name" content="Wombtales" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE}${p.ogImage ?? '/og-image.png'}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="${lang === 'hi' ? 'hi_IN' : 'en_IN'}" />
    ${p.alternates ? `<meta property="og:locale:alternate" content="${lang === 'hi' ? 'en_IN' : 'hi_IN'}" />` : ''}
    ${p.published ? `<meta property="article:published_time" content="${p.published}" />` : ''}
    ${p.modified ? `<meta property="article:modified_time" content="${p.modified}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="theme-color" content="#FFF8F3" />
    <link rel="stylesheet" href="/site.css" />
    ${ld}
  </head>
  <body${p.bilingual ? ' class="bilingual"' : ''}>
    ${header(p.active)}
    <main id="main">
${p.body}
    </main>
    ${footer()}
    <script src="/site.js" defer></script>
  </body>
</html>
`;
}

export const langToggle = (
  hiLabel = 'हिंदी',
) => `<div class="lang-toggle" role="group" aria-label="Language">
  <button type="button" data-set-lang="en" aria-pressed="true">English</button>
  <button type="button" data-set-lang="hi" aria-pressed="false">${esc(hiLabel)}</button>
</div>`;

export const shareBar = (
  title,
  lang = 'en',
) => `<div class="share" data-share-title="${esc(title)}">
  <a class="btn btn-whatsapp" data-whatsapp href="https://wa.me/" target="_blank" rel="noopener">${lang === 'hi' ? 'WhatsApp पर भेजें' : 'Share on WhatsApp'}</a>
  <button type="button" class="btn btn-ghost" data-share>📤 ${lang === 'hi' ? 'शेयर' : 'Share'}</button>
  <button type="button" class="btn btn-ghost" data-copy>🔗 ${lang === 'hi' ? 'लिंक कॉपी करें' : 'Copy link'}</button>
</div>`;

/** Small floating WhatsApp button for phones, shown on article pages. */
export const waFloat = (lang = 'en') =>
  `<a class="wa-float" data-whatsapp href="https://wa.me/" target="_blank" rel="noopener" aria-label="${lang === 'hi' ? 'WhatsApp पर भेजें' : 'Share on WhatsApp'}"><svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4Z"/></svg></a>`;

export const searchBox = (placeholder) => `<label class="search">
  <span class="sr-only">${esc(placeholder)}</span>
  <input type="search" placeholder="🔎 ${esc(placeholder)}" data-filter />
</label>`;

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });

const topicOf = (a) => TOPICS.find((t) => t.id === a.topic);

export function articleCard(a, lang = 'en') {
  const t = topicOf(a);
  if (lang === 'hi' && a.title_hi)
    return `<a class="card article-card" href="${articleUrl(a.slug, 'hi')}" lang="hi" data-search="${esc(`${a.title_hi} ${a.title} ${a.description_hi ?? ''}`.toLowerCase())}">
  <span class="chip">${t ? `${t.emoji} ${esc(t.hi)}` : a.emoji}</span>
  <h2>${esc(a.title_hi)}</h2>
  <p lang="en" class="muted">${esc(a.title)}</p>
  <p>${esc(a.description_hi || a.description)}</p>
  <span class="meta">${fmtDate(a.publishAt)} · ${a.readingMin} मिनट</span>
</a>`;
  return `<a class="card article-card" href="/articles/${a.slug}/" data-search="${esc(`${a.title} ${a.title_hi} ${a.description} ${a.category} ${t?.en ?? ''}`.toLowerCase())}">
  <span class="chip">${t ? `${t.emoji} ${esc(t.en)}` : `${a.emoji} ${esc(a.category)}`}</span>
  <h2>${esc(a.title)}</h2>
  <p lang="hi" class="muted">${esc(a.title_hi)}</p>
  <p>${esc(a.description)}</p>
  <span class="meta">${modifiedOf(a) > a.publishAt.slice(0, 10) ? `Updated ${fmtDate(modifiedOf(a))}` : fmtDate(a.publishAt)} · ${a.readingMin} min read</span>
</a>`;
}

/** Small link list used for "Read next" and week pages. */
export function miniList(list, lang = 'en') {
  return `<ul class="mini-list">${list
    .map((a) => {
      const t = topicOf(a);
      const hi = lang === 'hi' && a.title_hi;
      return `<li><a href="${articleUrl(a.slug, hi ? 'hi' : 'en')}"${hi ? ' lang="hi"' : ''}><span aria-hidden="true">${t?.emoji ?? a.emoji}</span> <span>${esc(hi ? a.title_hi : a.title)}</span></a></li>`;
    })
    .join('')}</ul>`;
}

/** "Read next" box filled in at request time with already-published articles only. */
export function relatedBox(list, lang = 'en') {
  if (!list.length) return '';
  return `<section class="related card" aria-label="${lang === 'hi' ? 'आगे पढ़ें' : 'Read next'}">
  <h2>${lang === 'hi' ? '📖 आगे पढ़ें' : '📖 Read next'}</h2>
  ${miniList(list, lang)}
</section>`;
}

/** Articles box for a pregnancy-week page. */
export function weekArticlesBox(list, week) {
  if (!list.length) return '';
  return `<section class="related card" aria-label="Reading for week ${week}">
  <h2>📖 Reading for week ${week}</h2>
  ${miniList(list)}
  <p class="small"><a href="/start-here/">See all articles by topic →</a></p>
</section>`;
}

const topicNav = (lang) =>
  `<nav class="topic-chips" aria-label="${lang === 'hi' ? 'विषय' : 'Topics'}">${TOPICS.map((t) => `<a class="chip" href="/start-here/#${t.id}">${t.emoji} ${esc(lang === 'hi' ? t.hi : t.en)}</a>`).join('')}</nav>`;

/** The /articles/ list: built at request time so only published articles appear. */
export function articlesIndexPage(articles, now) {
  const pub = publishedArticles(articles, now);
  const cards = pub.length
    ? pub.map(articleCard).join('\n')
    : '<p class="card">The first articles arrive soon: new reading every day at 9:30 AM and 6:30 PM (India time). 🌸</p>';
  return page({
    path: '/articles/',
    active: '/articles/',
    alternates: [
      { hreflang: 'en-IN', href: `${SITE}/articles/` },
      { hreflang: 'hi-IN', href: `${SITE}/hi/articles/` },
      { hreflang: 'x-default', href: `${SITE}/articles/` },
    ],
    title: 'Pregnancy articles in English & Hindi – Wombtales',
    description:
      'Calm, honest reading for mothers-to-be: Garbh Sanskar, week-by-week guides, Indian food, stories and shlokas. Two new articles every day. General information, not medical advice.',
    body: `      <section class="hero">
        <h1>Articles</h1>
        <p class="lead">Calm, honest reading for mothers-to-be, in English and Hindi. New every day at <strong>9:30 AM</strong> and <strong>6:30 PM</strong> (IST).</p>
        <p><a class="btn btn-ghost" href="/hi/articles/" lang="hi">हिंदी में पढ़ें →</a> <a class="btn btn-ghost" href="/start-here/">🧭 Start here: browse by topic</a></p>
        ${searchBox('Search articles')}
        ${topicNav('en')}
      </section>
      ${disclaimerBox()}
      <section class="grid" data-filter-list>
${cards}
      </section>
      <p class="empty-note" hidden data-empty>No articles match your search.</p>`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Wombtales articles',
        url: `${SITE}/articles/`,
        hasPart: pub.slice(0, 50).map((a) => ({
          '@type': 'Article',
          headline: a.title,
          url: `${SITE}/articles/${a.slug}/`,
          datePublished: a.publishAt,
        })),
      },
    ],
  });
}

/** /hi/articles/: the Hindi list, built at request time like the English one. */
export function hindiIndexPage(articles, now) {
  const pub = publishedArticles(articles, now).filter((a) => a.title_hi);
  const cards = pub.length
    ? pub.map((a) => articleCard(a, 'hi')).join('\n')
    : '<p class="card">पहले लेख जल्द आ रहे हैं: हर दिन सुबह 9:30 और शाम 6:30 बजे नया लेख। 🌸</p>';
  return page({
    path: '/hi/articles/',
    active: '/articles/',
    lang: 'hi',
    alternates: [
      { hreflang: 'en-IN', href: `${SITE}/articles/` },
      { hreflang: 'hi-IN', href: `${SITE}/hi/articles/` },
      { hreflang: 'x-default', href: `${SITE}/articles/` },
    ],
    title: 'प्रेग्नेंसी के लेख हिंदी में – गर्भ संस्कार, खान-पान, कहानियाँ | Wombtales',
    description:
      'होने वाली माँओं के लिए शांत, सच्चे लेख हिंदी में: गर्भ संस्कार, हफ़्ते-दर-हफ़्ते जानकारी, भारतीय खाना, कहानियाँ और श्लोक। हर दिन दो नए लेख। केवल सामान्य जानकारी, चिकित्सा सलाह नहीं।',
    body: `      <section class="hero" lang="hi">
        <h1>हिंदी लेख</h1>
        <p class="lead">होने वाली माँओं के लिए शांत, सच्चे लेख। हर दिन <strong>सुबह 9:30</strong> और <strong>शाम 6:30</strong> बजे नया लेख।</p>
        <p><a class="btn btn-ghost" href="/articles/" lang="en">Read in English →</a></p>
        ${searchBox('लेख खोजें')}
        ${topicNav('hi')}
      </section>
      ${disclaimerBox()}
      <section class="grid" data-filter-list>
${cards}
      </section>
      <p class="empty-note" hidden data-empty lang="hi">कोई लेख नहीं मिला।</p>`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Wombtales हिंदी लेख',
        inLanguage: 'hi',
        url: `${SITE}/hi/articles/`,
        hasPart: pub.slice(0, 50).map((a) => ({
          '@type': 'Article',
          headline: a.title_hi,
          url: `${SITE}/hi/articles/${a.slug}/`,
          datePublished: a.publishAt,
        })),
      },
    ],
  });
}

/** /start-here/: every published article grouped by topic, with the main sections of the site. */
export function startHerePage(articles, now) {
  const pub = publishedArticles(articles, now);
  const sections = TOPICS.map((t) => {
    const list = pub.filter((a) => a.topic === t.id).reverse();
    if (!list.length) return '';
    return `<section class="topic card" id="${t.id}">
  <h2>${t.emoji} ${esc(t.en)} <span class="muted" lang="hi">· ${esc(t.hi)}</span></h2>
  <p class="muted">${esc(t.intro)}</p>
  <ul class="mini-list">${list
    .map(
      (a) =>
        `<li><a href="${articleUrl(a.slug)}">${esc(a.title)}</a>${a.title_hi ? ` <a class="hi-link" href="${articleUrl(a.slug, 'hi')}" lang="hi">हिंदी</a>` : ''}</li>`,
    )
    .join('')}</ul>
</section>`;
  }).join('\n');
  return page({
    path: '/start-here/',
    active: '/start-here/',
    title: 'Start here: pregnancy guide by topic, in English & Hindi – Wombtales',
    description:
      'New to Wombtales? Every article in one place, by topic: Garbh Sanskar, trimesters and check-ups, food, body, your baby, warning signs, calm and bonding, stories and culture.',
    body: `      <section class="hero">
        <h1>Start here 🧭</h1>
        <p class="lead">Everything on Wombtales in one place, by topic, in English and Hindi. Pick what you need today; there's no right order.</p>
        ${topicNav('en')}
      </section>
      <section class="grid start-links">
        <a class="card" href="/pregnancy-week/"><strong>🍋 Week by week</strong><span>Your baby's size and growth, weeks 4–40</span></a>
        <a class="card" href="/calendar/"><strong>📅 Your calendar</strong><span>A story and thought for every day of your pregnancy</span></a>
        <a class="card" href="/stories/"><strong>📚 Stories</strong><span>Stories from our scriptures to read to your baby</span></a>
        <a class="card" href="/"><strong>🌸 The app</strong><span>Free, private, works offline. No login.</span></a>
      </section>
      ${disclaimerBox()}
${sections || '<p class="card">The first articles arrive soon. 🌸</p>'}`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Start here: Wombtales articles by topic',
        url: `${SITE}/start-here/`,
        hasPart: TOPICS.map((t) => ({
          '@type': 'ItemList',
          name: t.en,
          itemListElement: pub
            .filter((a) => a.topic === t.id)
            .map((a, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: SITE + articleUrl(a.slug),
            })),
        })).filter((l) => l.itemListElement.length),
      },
    ],
  });
}

export function comingSoonPage(path) {
  return page({
    path,
    noindex: true,
    title: 'Coming soon – Wombtales',
    description: 'This article will be published soon.',
    body: `      <section class="hero"><h1>Coming soon 🌸</h1>
      <p class="lead">This article isn't published yet. New articles arrive every day at 9:30 AM and 6:30 PM (India time).</p>
      <p><a class="btn" href="/articles/">See all articles</a></p></section>`,
  });
}
