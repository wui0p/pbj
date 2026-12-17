/**
 * sitemap.xml (2026-12-17): every page of the site, for Google (submitted in Google Search Console). Worked out
 * from the posts at every build with the same rules as the pages themselves, so a new post is listed by itself:
 * the home page, the five category pages, every post that has a page (not outside links, button blocks, pop-up
 * jobs or placeholders) and every trip album. Each page is listed in English with its /zh/ copy as the
 * Chinese alternate (and the other way round). The 404 page is left out.
 */
import type { APIRoute } from 'astro';
import { CATEGORY_SLUGS } from '../consts';
import { getPosts, hasPage, lurl } from '../utils';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const paths = [
    '/',
    ...CATEGORY_SLUGS.map((slug) => `/category/${slug}/`),
    ...posts.filter((p) => hasPage(p) && !p.data.trip).map((p) => `/blog/${p.id}/`),
    ...posts.filter((p) => p.data.trip && !p.data.placeholder).map((p) => `/trip/${p.data.trip}/`),
  ];
  const abs = (path: string, lang: 'en' | 'zh') => new URL(lurl(path, lang), site).href;
  const entry = (path: string, lang: 'en' | 'zh') => `  <url>
    <loc>${abs(path, lang)}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(path, 'en')}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hant-TW" href="${abs(path, 'zh')}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(path, 'en')}"/>
  </url>`;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paths.flatMap((p) => [entry(p, 'en'), entry(p, 'zh')]).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
