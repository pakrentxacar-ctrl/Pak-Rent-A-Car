'use client';
import { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import Price from './Price';

// Swipeable fleet browser. Native scroll-snap (smooth on phones); each card tilts and
// scales by its distance from the centre, so the car in focus comes forward.
export default function FleetCarousel({ items, noPrice = false, light = false }) {
  const rail = useRef(null);
  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    for (const c of el.children) {
      const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / c.offsetWidth;
      const a = Math.min(Math.abs(d), 1.4);
      c.style.transform = `perspective(900px) rotateY(${Math.max(-1, Math.min(1, d)) * -24}deg) scale(${1 - a * 0.09})`;
      c.style.opacity = String(1 - Math.min(a, 1.2) * 0.4);
    }
  }, []);
  useEffect(() => {
    const el = rail.current;
    let raf;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, [update]);
  const go = (dir) => { const el = rail.current; el.scrollBy({ left: dir * el.children[0].offsetWidth * 1.05, behavior: 'smooth' }); };
  const btn = `flex h-11 w-11 items-center justify-center rounded-full border text-lg transition hover:border-red hover:text-redhi active:scale-90 ${light ? 'border-ink/25 text-ink hover:text-reddk' : 'border-white/25 text-white'}`;
  return (
    <div>
      <div className="mb-3 hidden justify-end gap-2 sm:flex">
        <button type="button" onClick={() => go(-1)} aria-label="Previous vehicle" className={btn}>&larr;</button>
        <button type="button" onClick={() => go(1)} aria-label="Next vehicle" className={btn}>&rarr;</button>
      </div>
      <div ref={rail} className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%_-_min(39vw,160px))] pb-6 pt-2 sm:-mx-0" style={{ WebkitOverflowScrolling: 'touch' }}>
        {items.map((c) => {
          const cover = c.images[0];
          return (
            <Link key={c.slug} href={`/fleet/${c.slug}`} className={`group w-[78vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-2xl border will-change-transform ${light ? 'border-ink/10 bg-white text-ink' : 'border-white/10 bg-navy text-white'}`}>
              <div className="aspect-[4/3] overflow-hidden bg-panel">
                {cover && <img src={cover[0]} alt={cover[1]} loading="lazy" draggable="false" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
              </div>
              <div className="p-4">
                <p className={`text-xs font-semibold uppercase tracking-wider ${light ? 'text-reddk' : 'text-redhi'}`}>{c.type}</p>
                <h3 className="h mt-1 text-xl">{c.name}</h3>
                <div className="mt-3 flex items-end justify-between gap-2">
                  {noPrice ? <span className={`text-sm font-semibold ${light ? 'text-reddk' : 'text-redhi'}`}>Message for a quote</span> : <Price car={c} light={light} size="text-xl" />}
                  <span className={`shrink-0 text-sm font-semibold ${light ? 'text-reddk' : 'text-redhi'}`}>View <span className="inline-block transition group-hover:translate-x-1">&rarr;</span></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
