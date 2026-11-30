/**
 * Publishing gate, run by the Netlify edge function on every request to the
 * article pages and search files. Articles become visible at their publish time
 * (9:30 AM and 6:30 PM IST); nothing needs to be redeployed for that.
 *
 * It also fills in the "Read next" box of each article and the reading list of each
 * pregnancy-week page at request time, so they only ever link to published articles.
 */
import {
  articlePathInfo,
  articlesForWeek,
  isPublished,
  llmsTxt,
  pickPublished,
  rssXml,
  sitemapXml,
} from './lib.mjs';
import {
  articlesIndexPage,
  comingSoonPage,
  hindiIndexPage,
  relatedBox,
  startHerePage,
  weekArticlesBox,
} from './templates.mjs';

const HEADERS = { 'cache-control': 'public, max-age=0, must-revalidate' };
const html = (body, status = 200) =>
  new Response(body, {
    status,
    headers: { ...HEADERS, 'content-type': 'text/html; charset=utf-8' },
  });
const text = (body, type) =>
  new Response(body, { headers: { ...HEADERS, 'content-type': `${type}; charset=utf-8` } });

/** Placeholders written by the build: <!--wt-related:en:a,b,c--> and <!--wt-week:12-->. */
const RELATED = /<!--wt-related:(en|hi):([^>]*?)-->/;
const WEEK = /<!--wt-week:(\d+)-->/;

/** Fills the placeholders in a page with published articles only. */
export function fillPlaceholders(body, articles, now) {
  return body
    .replace(RELATED, (_, lang, slugs) =>
      relatedBox(pickPublished(articles, slugs.split(',').filter(Boolean), now, 3), lang),
    )
    .replace(WEEK, (_, w) => weekArticlesBox(articlesForWeek(articles, Number(w), now), Number(w)));
}

async function withPlaceholders(res, articles, now) {
  if (!(res.headers.get('content-type') ?? '').includes('text/html')) return res;
  const body = await res.text();
  if (!RELATED.test(body) && !WEEK.test(body))
    return new Response(body, { status: res.status, headers: res.headers });
  const headers = new Headers(res.headers);
  headers.set('cache-control', HEADERS['cache-control']);
  headers.delete('content-length');
  return new Response(fillPlaceholders(body, articles, now), { status: res.status, headers });
}

/**
 * @param {Request} req
 * @param {Date} now
 * @param {() => Promise<Response> | Response} next  serve the static file
 * @param {{ articles: any[], staticUrls: any[] }} data
 */
export async function handle(req, now, next, data) {
  const { pathname } = new URL(req.url);
  if (pathname === '/sitemap.xml')
    return text(sitemapXml(data.staticUrls, data.articles, now), 'application/xml');
  if (pathname === '/feed.xml') return text(rssXml(data.articles, now), 'application/rss+xml');
  if (pathname === '/llms.txt')
    return text(llmsTxt(data.staticUrls, data.articles, now), 'text/plain');
  if (/^\/start-here\/?(?:index\.html)?$/.test(pathname))
    return html(startHerePage(data.articles, now));

  const info = articlePathInfo(pathname);
  if (info === null) return withPlaceholders(await next(), data.articles, now);
  if (info.slug === '')
    return html(
      info.lang === 'hi'
        ? hindiIndexPage(data.articles, now)
        : articlesIndexPage(data.articles, now),
    );
  const article = data.articles.find((a) => a.slug === info.slug);
  if (!article || !isPublished(article, now) || (info.lang === 'hi' && !article.title_hi))
    return html(comingSoonPage(pathname), 404);
  return withPlaceholders(await next(), data.articles, now);
}
