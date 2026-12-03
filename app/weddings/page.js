import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import Reveal from '@/components/Reveal';
import CarCard from '@/components/CarCard';
import CTA from '@/components/CTA';
import RelatedLinks from '@/components/RelatedLinks';
import FaqList from '@/components/FaqList';
import VideoBlock from '@/components/VideoBlock';
import { cars, waLink, FAQS } from '@/lib/data';
export const metadata = {
  alternates: { canonical: '/weddings' }, title: 'Wedding Car Rental in Lahore', description: 'Wedding cars in Lahore for day (12 to 5) and night (6 to 10) events. Rent just the car, even outstation, or book a full wedding package.' };

const slugs = ['mercedes-s-class', 'mercedes-g-wagon', 'range-rover', 'limousine-white', 'limousine-black', 'toyota-land-cruiser-lc300', 'toyota-land-cruiser-prado', 'mercedes-c-class', 'audi-a6', 'toyota-fortuner-legender', 'honda-civic-x'];
const wa = (t) => waLink(`Hello PAK Rent A Car & Tours, ${t}`);
const slots = [['Day', '12 pm to 5 pm', 'For daytime weddings and events.'], ['Night', '6 pm to 10 pm', 'For evening weddings and receptions.']];
const options = [
  ['Wedding package', 'A complete wedding booking for your slot. The price depends on the car you choose and the distance, so message or call us for a quote.', 'Ask for a package quote', wa("I'd like a wedding package. Slot: day / night. Car: ")],
  ['Car rental only', 'Just need the car? Rent a car for your wedding and pay only for the car rental. This works for outstation weddings too.', 'Ask about car only', wa("I'd like to rent a car only for a wedding (Lahore / outstation). Date: ")],
];
const steps = [
  ['Tell us the date and slot', 'Day (12 to 5) or night (6 to 10), plus the venue and city.'],
  ['Choose your car', 'Pick from the cars below or ask us to recommend one.'],
  ['We confirm the rate', 'The price depends on the car and the distance. Call to confirm the rate.'],
];

export default function Weddings() {
  const list = cars.filter((c) => slugs.includes(c.slug)); // price order, high to low
  return (
    <>
      <PageHead crumb="Weddings" title="Wedding car rental in Lahore" text="Cars for the bride and groom, baraat and VIP guests. Day and night slots, with or without a full package." />
      <Sec tone="light" title="Our wedding timings" intro="Tell us which slot you need when you book.">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_300px]">
          <div className="grid gap-5">
            {slots.map(([t, time, d], i) => (
              <Reveal key={t} delay={i * 0.1} dir={i ? 'right' : 'left'} className="rounded-2xl border border-ink/10 bg-white p-7">
                <p className="text-sm font-semibold uppercase tracking-widest text-reddk">{t}</p>
                <p className="h mt-1 text-4xl md:text-5xl">{time}</p>
                <p className="mt-2 text-sm text-ink/70">{d}</p>
              </Reveal>
            ))}
          </div>
          <VideoBlock id="4jgv8faIg3c" title="PAK Rent A Car & Tours wedding cars" />
        </div>
      </Sec>
      <Sec title="Two ways to book">
        <div className="grid gap-5 md:grid-cols-2">
          {options.map(([t, d, cta, href], i) => (
            <Reveal key={t} delay={i * 0.1} dir="scale" className="flex flex-col rounded-2xl border border-white/10 bg-navy p-7">
              <p className="h text-4xl text-redhi">0{i + 1}</p>
              <h3 className="h mt-2 text-2xl">{t}</h3>
              <p className="mt-2 flex-1 text-white/70">{d}</p>
              <a href={href} target="_blank" rel="noreferrer" className="mt-6 rounded-md bg-red px-6 py-3 text-center font-semibold text-white transition hover:bg-ice hover:text-ink">{cta}</a>
            </Reveal>
          ))}
        </div>
      </Sec>
      <Sec tone="light" title="Wedding cars" intro="Our most popular choices. Rates are per day for car rental only. Call to confirm the rate.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CarCard key={c.slug} car={c} light />)}</div>
        <Link href="/fleet" className="mt-9 inline-block rounded-md bg-ink px-7 py-3 font-semibold text-white transition hover:bg-reddk">See the full fleet</Link>
      </Sec>
      <Sec title="How booking works">
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="rounded-2xl border border-white/10 bg-navy p-6">
              <p className="h text-4xl text-redhi">0{i + 1}</p><h3 className="h mt-3 text-xl">{t}</h3><p className="mt-2 text-sm text-white/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </Sec>
      <Sec tone="light" title="Frequently asked questions"><FaqList faqs={FAQS.weddings} light={true} /></Sec>
      <RelatedLinks paths={['/fleet', '/rates', '/contact']} tone="dark" />
      <CTA />
    </>
  );
}
