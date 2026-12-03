import Link from 'next/link';
import PhotoSoon from './PhotoSoon';
import Price from './Price';

export default function CarCard({ car, light = false, noPrice = false }) {
  const cover = car.images[0];
  const accent = light ? 'text-reddk' : 'text-redhi';
  const dim = light ? 'text-ink/50' : 'text-white/50';
  return (
    <Link href={`/fleet/${car.slug}`} className={`group block overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[.98] ${light ? 'border-ink/10 bg-white' : 'border-white/10 bg-navy'}`}>
      <div className="aspect-[4/3] overflow-hidden bg-panel">
        {cover ? <img src={cover[0]} alt={cover[1]} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <PhotoSoon name={car.name} />}
      </div>
      <div className="p-5">
        <p className={`text-xs font-semibold uppercase tracking-wider ${accent}`}>{car.type}</p>
        <h3 className={`h mt-1 text-xl ${light ? 'text-ink' : 'text-white'}`}>{car.name}</h3>
        <p className={`mt-1 text-sm ${light ? 'text-ink/65' : 'text-white/65'}`}>{car.blurb}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          {noPrice ? <p className={`text-sm font-semibold ${accent}`}>Message for a quote</p> : (
            <div>
              <Price car={car} light={light} note={false} />
              {car.city && <p className={`text-xs ${dim}`}>In Lahore{car.fuel === 'included' ? ' · fuel included' : ''} · call to confirm the rate</p>}
            </div>
          )}
          <span className={`shrink-0 text-sm font-semibold ${accent}`}>View <span className="inline-block transition group-hover:translate-x-1">&rarr;</span></span>
        </div>
      </div>
    </Link>
  );
}
