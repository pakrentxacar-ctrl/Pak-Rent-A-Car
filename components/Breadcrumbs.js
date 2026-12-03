import Link from 'next/link';
import { SITE } from '@/lib/data';
// Visible breadcrumb trail + BreadcrumbList structured data.
export default function Breadcrumbs({ items, className = 'mb-4 text-white/60', current = 'text-white/90' }) {
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(href ? { item: SITE + href } : {}) })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
        <ol className="flex flex-wrap items-center gap-2">
          {items.map(([name, href], i) => (
            <li key={name} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {href ? <Link href={href} className="transition hover:text-redhi">{name}</Link> : <span aria-current="page" className={current}>{name}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
