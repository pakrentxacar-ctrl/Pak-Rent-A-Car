import Link from 'next/link';
import Sec from './Sec';
const pool = {
  '/fleet': ['Our fleet', 'Cars, SUVs, vans and coasters.'],
  '/weddings': ['Wedding cars', 'Day and night slots, car only or full package.'],
  '/tours': ['Tours', 'Naran Kaghan, Swat Kalam, Hunza, Skardu, Kashmir and more.'],
  '/rates': ['Rental rates', 'Per-day prices. Call to confirm.'],
  '/reviews': ['Reviews', 'What customers say about us on Google.'],
  '/faq': ['FAQs', 'Quick answers before you book.'],
  '/contact': ['Contact & map', 'Call, WhatsApp and find us in Lahore.'],
};
export default function RelatedLinks({ paths, tone = 'dark', title = 'Explore more' }) {
  const light = tone === 'light';
  return (
    <Sec tone={tone} title={title}>
      <div className="grid gap-4 sm:grid-cols-3">
        {paths.map((p) => (
          <Link key={p} href={p} className={`group rounded-2xl border p-5 transition hover:-translate-y-1 hover:border-red active:scale-[.98] ${light ? 'border-ink/10 bg-white' : 'border-white/10 bg-navy'}`}>
            <h3 className="h text-xl">{pool[p][0]} <span className="inline-block text-redhi transition group-hover:translate-x-1">&rarr;</span></h3>
            <p className={`mt-1 text-sm ${light ? 'text-ink/70' : 'text-white/70'}`}>{pool[p][1]}</p>
          </Link>
        ))}
      </div>
    </Sec>
  );
}
