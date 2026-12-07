import { GUIDES, SITE_URL } from '../lib/site';

// lastModified is a fixed date per page (bump it when the page's content changes).
// Google ignores lastmod values that change on every request.
const UPDATED = '2026-12-07';

export default function sitemap() {
  const page = (path, priority, changeFrequency = 'monthly', lastModified = UPDATED) => ({ url: SITE_URL + path, changeFrequency, priority, lastModified });
  return [
    page('', 1),
    page('/book', 0.8),
    ...GUIDES.map((g, i) => page(g.path, i < 2 ? 0.8 : 0.7)),
    page('/fees', 0.4),
    page('/terms', 0.2, 'yearly'),
    page('/privacy', 0.2, 'yearly'),
  ];
}
