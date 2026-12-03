import { SITE } from '@/lib/data';
export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/thank-you'] }, sitemap: `${SITE}/sitemap.xml`, host: SITE };
}
