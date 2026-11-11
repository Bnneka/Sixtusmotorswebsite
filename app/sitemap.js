import { pageSeo, siteUrl } from '../lib/site-metadata.mjs';

export default function sitemap() {
  return Object.keys(pageSeo).map((path) => ({ url: new URL(path, siteUrl).href }));
}
