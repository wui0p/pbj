/**
 * robots.txt (2026-12-17): every page may be crawled, and where the sitemap is.
 * Note: search engines only read robots.txt at the very top of a domain (https://wui0p.github.io/robots.txt).
 * While the site lives under /pbj/ this copy (/pbj/robots.txt) is not read; the sitemap is given to Google in
 * Search Console instead. It takes effect by itself if the site ever moves to the domain's top (BASE_PATH "/").
 */
import type { APIRoute } from 'astro';
import { url } from '../utils';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(url('/sitemap.xml'), site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
