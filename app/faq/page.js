import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import CTA from '@/components/CTA';
import RelatedLinks from '@/components/RelatedLinks';
import { ALL_DRIVER, OWNER, RESPONSE_NOTE } from '@/lib/data';
export const metadata = {
  alternates: { canonical: '/faq' }, title: 'FAQs: Car Rental in Lahore', description: 'Answers to common questions about renting a car, van or coaster from PAK Rent A Car & Tours in Lahore.' };

// Only things already stated on the site are answered here. Add the rest once the owner confirms them.
const faqs = [
  ['Do your vehicles come with a driver?', `Yes. ${ALL_DRIVER}.`],
  ['What are your service hours?', 'We operate 24 hours a day. Call or WhatsApp at any time to book.'],
  ['How do I book?', `Choose a vehicle on the site, then call or send a WhatsApp message to ${OWNER} and the team. The enquiry forms open WhatsApp with your details ready to send.`],
  ['Is fuel included in the price?', 'Fuel is not included unless the vehicle page says "fuel included" (for example the Range Rover and the black limousine).'],
  ['Do you rent vehicles outside Lahore?', 'Yes. Many vehicles have a separate per-day rate outside Lahore, shown on the vehicle page and the Rates page. We also run trips to the northern areas.'],
  ['Which vehicle is best for a group trip?', 'The Toyota Hiace Grand Cabin and the Toyota Coaster suit groups, and the Prado, Fortuner and Hilux suit families and rough roads.'],
  ['How fast do you reply?', RESPONSE_NOTE],
  ['Are the prices final?', 'Rates are per day and can change with your dates and route. We confirm the final price when you book.'],
];

export default function FAQ() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead crumb="FAQ" title="Frequently asked questions" text="Quick answers before you book." />
      <Sec tone="light">
        <div className="max-w-3xl space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-ink/10 bg-white p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<span className="text-xl text-red transition group-open:rotate-45" aria-hidden="true">+</span></summary>
              <p className="mt-3 text-ink/70">{a}</p>
            </details>
          ))}
        </div>
      </Sec>
      <RelatedLinks paths={['/fleet', '/tours', '/contact']} tone="dark" />
      <CTA />
    </>
  );
}
