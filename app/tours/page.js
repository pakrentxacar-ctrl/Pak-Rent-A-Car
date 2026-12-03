import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import Reveal from '@/components/Reveal';
import FleetCarousel from '@/components/FleetCarousel';
import TourForm from '@/components/TourForm';
import CTA from '@/components/CTA';
import RelatedLinks from '@/components/RelatedLinks';
import FaqList from '@/components/FaqList';
import VideoBlock from '@/components/VideoBlock';
import { cars, waLink, FAQS } from '@/lib/data';
export const metadata = {
  alternates: { canonical: '/tours' }, title: 'Northern Areas Tours from Lahore', description: 'Per-seat group tours, private vehicles, couple tours and school trips to Naran Kaghan, Swat Kalam, Gilgit, Hunza, Skardu, Kashmir and the northern areas from Lahore.' };

const wa = (t) => waLink(`Hello PAK Rent A Car & Tours, ${t}`);
const types = [
  ['Per-seat group tours', 'Cannot afford a whole vehicle? Join a group in our 19-seater Coaster and pay per seat. Hotel, food and meals, and transport are all included. You just pay for your seat.', 'Ask about per-seat tours', wa("I'd like to join a per-seat group tour.")],
  ['Private tour, full vehicle', 'Take a full car, Hiace Grand Cabin, Coaster or any vehicle in our fleet for your family or group, to Naran Kaghan, Swat Kalam, Gilgit, Hunza, Skardu or Kashmir.', 'Ask about a private tour', wa("I'd like a private tour with a full vehicle.")],
  ['Couple tours', 'A private trip for two people (a couple), in a vehicle of your own. Choose Naran Kaghan, Swat Kalam, Gilgit, Hunza, Skardu or Kashmir.', 'Ask about couple tours', wa("I'd like a tour for a couple.")],
  ['Rent without fuel', 'Only the vehicle. You pay for hotels, food and everything else yourself. Fuel is not included.', 'Ask about car-only rental', wa("I'd like to rent a vehicle without fuel for a tour.")],
  ['School & university trips', 'Group transport for school and university trips. Tell us the group size and where you are going.', 'Ask about group trips', wa("I'd like transport for a school or university trip.")],
];
const tourVideos = [['DNi2foift78', 'PAK Rent A Car & Tours: tour 1'], ['BaY_PNbAOEg', 'PAK Rent A Car & Tours: tour 2'], ['FmeUrMkrtHM', 'PAK Rent A Car & Tours: tour 3']];
const places = ['Naran Kaghan', 'Swat Kalam', 'Gilgit', 'Hunza', 'Skardu', 'Kashmir', 'Northern areas all over Pakistan'];
const steps = [
  ['Tell us about the trip', 'Share the destination, start date, number of days and group size.'],
  ['Choose your style', 'Per seat, private vehicle, couple tour or car only without fuel.'],
  ['We send you a quote', 'Message or call us and we confirm the vehicle and the rate.'],
  ['Travel in comfort', 'Your vehicle arrives on time and the journey is taken care of.'],
];

export default function Tours() {
  const tour = cars.filter((c) => c.tour && c.images.length);
  return (
    <>
      <PageHead crumb="Tours" title="Tours across Pakistan" text="From Naran Kaghan to Hunza, Skardu and Kashmir. Choose a per-seat group package or take a vehicle of your own. Message us on WhatsApp for a quote." />
      <Sec tone="light" title="Choose how you want to travel">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {types.map(([t, d, cta, href], i) => (
            <Reveal key={t} delay={(i % 3) * 0.08} dir="scale" className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <p className="h text-3xl text-red">0{i + 1}</p>
              <h3 className="h mt-2 text-2xl">{t}</h3>
              <p className="mt-2 flex-1 text-sm text-ink/70">{d}</p>
              <a href={href} target="_blank" rel="noreferrer" className="mt-5 rounded-md bg-red px-5 py-3 text-center font-semibold text-white transition hover:bg-ink">{cta}</a>
            </Reveal>
          ))}
        </div>
      </Sec>
      <Sec title="Where we go" intro="Tell us where you want to go and we will plan it.">
        <div className="flex flex-wrap content-start gap-3">
          {places.map((p) => (
            <a key={p} href={wa(`I'd like a tour to ${p}.`)} target="_blank" rel="noreferrer" className="group rounded-md border border-white/20 bg-navy px-5 py-3 font-semibold transition hover:border-red hover:text-redhi">{p} <span className="inline-block transition group-hover:translate-x-1">&rarr;</span></a>
          ))}
        </div>
        <h3 className="h mt-14 text-2xl md:text-3xl">Watch our tours</h3>
        <div className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {tourVideos.map(([id, t]) => (
            <div key={id} className="w-[72vw] max-w-[300px] shrink-0 snap-center md:mx-auto md:w-full"><VideoBlock id={id} title={t} /></div>
          ))}
        </div>
      </Sec>
      <Sec tone="light" title="Vehicles for tours" intro="Roomy vans and coasters for groups, and tough 4x4s for rough roads. Swipe to browse.">
        <FleetCarousel items={tour} noPrice light />
      </Sec>
      <Sec title="How it works">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="rounded-2xl border border-white/10 bg-navy p-6">
              <p className="h text-4xl text-redhi">0{i + 1}</p><h3 className="h mt-3 text-xl">{t}</h3><p className="mt-2 text-sm text-white/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </Sec>
      <Sec tone="light" title="Plan your tour" intro="Fill in the details and send them on WhatsApp. We will reply with a quote.">
        <TourForm />
      </Sec>
      <Sec tone="dark" title="Frequently asked questions"><FaqList faqs={FAQS.tours} light={false} /></Sec>
      <RelatedLinks paths={['/fleet', '/rates', '/faq']} tone="light" />
      <CTA />
    </>
  );
}
