import { cars, SITE } from '@/lib/data';
export default function sitemap() {
  const now = new Date();
  const pages = ['', '/fleet', '/weddings', '/tours', '/rates', '/faq', '/reviews', '/about', '/contact', '/privacy', '/terms'];
  return [...pages.map((p) => ({ url: SITE + p, lastModified: now, priority: p === '' ? 1 : 0.8 })), ...cars.map((c) => ({ url: `${SITE}/fleet/${c.slug}`, lastModified: now, priority: 0.7 }))];
}
