import { PHONE_DISPLAY, TEL, WA } from '@/lib/data';
import Parallax from './Parallax';
import Social from './Social';
export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-night px-5 py-24 text-center md:py-28">
      <Parallax className="absolute inset-0 -z-10"><img src="/cta.jpg" alt="" loading="lazy" className="cta-img h-full w-full object-cover object-center" /></Parallax>
      <div className="mx-auto max-w-2xl">
        <h2 className="h text-3xl md:text-5xl">Book your car today</h2>
        <p className="mt-3 text-white/80">24-hour service. Call or WhatsApp to check availability and confirm your booking and the rate.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href={TEL} className="rounded-md bg-red px-7 py-4 font-semibold text-white transition hover:bg-ice hover:text-ink">Call {PHONE_DISPLAY}</a>
          <a href={WA} className="rounded-md border border-white/40 px-7 py-4 font-semibold transition hover:border-red hover:text-redhi">WhatsApp us</a>
        </div>
        <Social className="mt-6 justify-center" label="Follow us" />
      </div>
    </section>
  );
}
