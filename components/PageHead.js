import Breadcrumbs from './Breadcrumbs';
import { TEL, WA, PHONE_DISPLAY } from '@/lib/data';
// Inner-page header: breadcrumbs, title, and a call / WhatsApp pair above the fold.
export default function PageHead({ title, text, crumb, cta = true, crumbs }) {
  return (
    <section className="bg-navy px-5 py-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={crumbs || [['Home', '/'], [crumb || title, null]]} />
        <h1 className="h text-3xl md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-xl text-white/70">{text}</p>}
        {cta && (
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WA} target="_blank" rel="noreferrer" className="rounded-md bg-red px-6 py-3 font-semibold text-white transition hover:bg-ice hover:text-ink">WhatsApp us</a>
            <a href={TEL} className="rounded-md border border-white/30 px-6 py-3 font-semibold transition hover:border-red hover:text-redhi">Call {PHONE_DISPLAY}</a>
          </div>
        )}
      </div>
    </section>
  );
}
