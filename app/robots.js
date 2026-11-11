import { siteUrl } from '../lib/site-metadata.mjs';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: new URL('/sitemap.xml', siteUrl).href,
  };
}
