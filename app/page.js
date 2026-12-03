import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Sec from '@/components/Sec';
import Parallax from '@/components/Parallax';
import CountUp from '@/components/CountUp';
import Social from '@/components/Social';
import FleetCarousel from '@/components/FleetCarousel';
import CTA from '@/components/CTA';
import VideoBlock from '@/components/VideoBlock';
import FaqList from '@/components/FaqList';
import { PHONE_DISPLAY, TEL, ALL_DRIVER, cars, reviews, waLink, FAQS, GOOGLE_RATING, GOOGLE_REVIEW_COUNT , ADDRESS, MAP, MAP_QUERY, DIRECTIONS } from '@/lib/data';

const problems = [
  ['Surprise costs', 'Not knowing what a trip really costs until you are already on the road.'],
  ['Late cars, unfamiliar drivers', 'Waiting for a ride that is late, or a driver who does not know the route.'],
  ['Too many bookings', 'Sorting out transport, hotels and food separately for a group tour.'],
  ['A full vehicle is out of budget', 'You want to see the north, but a whole vehicle costs more than you planned.'],
];
const values = [
  ['Pay per seat', 'Join a 19-seater Coaster group tour. Hotel, food and transport are all included in your seat.'],
  ['Private vehicle, any size', 'Take a full car, Grand Cabin, Coaster or any vehicle in our fleet, with a driver.'],
  ['Rent without fuel', 'Only the vehicle. You pay for hotels, food and everything else yourself. Fuel is not included.'],
  ['Couple & family trips', 'Private trips for two or for the whole family: Naran Kaghan, Swat Kalam, Gilgit, Hunza, Skardu, Kashmir and the northern areas across Pakistan.'],
  ['School & university trips', 'Group transport for school and university trips.'],
  ['Wedding cars', 'Day (12 to 5) and night (6 to 10) slots. Car only, or a full wedding package.'],
];
const steps = [
  ['Choose', 'Pick a car, a tour or a wedding slot.'],
  ['Message or call us', 'WhatsApp or call, any time. We are available 24 hours.'],
  ['We confirm the rate', 'Rates depend on the vehicle, dates and distance. Call to confirm the rate.'],
  ['Travel', 'Your vehicle arrives on time and you enjoy the ride.'],
];

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  const fleet = cars.filter((c) => c.images.length).slice(0, 12); // cars is already sorted high to low
  return (
    <>
      {/* 1. HERO */}
      <section className="relative isolate overflow-hidden bg-night">
        <div className="fade-d absolute inset-y-0 right-0 -z-10 hidden w-[58%] md:block"><Parallax className="h-full"><img src="/hero.jpg" alt="White Mercedes G Wagon for rent in Lahore" className="h-full w-full object-cover object-center" /></Parallax></div>
        <div className="fade-m md:hidden"><Parallax className="h-[190px]"><img src="/hero-mobile.jpg" alt="White Mercedes G Wagon for rent in Lahore" className="h-full w-full object-cover" /></Parallax></div>
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-6 md:py-32">
          <div className="max-w-xl">
            <div className="rise" style={{ animationDelay: '0.1s' }}><p className="mb-3 text-sm font-semibold uppercase tracking-widest text-redhi">Lahore &middot; 24-hour service</p></div>
            <div className="rise" style={{ animationDelay: '0.2s' }}><h1 className="h text-4xl sm:text-6xl md:text-7xl">Cars, tours and wedding rides, <span className="text-redhi">across Pakistan.</span></h1></div>
            <div className="rise" style={{ animationDelay: '0.35s' }}><p className="mt-5 max-w-md text-lg text-white/75">{ALL_DRIVER}. Pay per seat on group tours, take a private vehicle, or book your wedding car.</p></div>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '0.5s' }}>
              <a href={waLink("Hello PAK Rent A Car & Tours, I'd like to book a vehicle.")} target="_blank" rel="noreferrer" className="rounded-md bg-red px-7 py-4 font-semibold text-white transition hover:bg-ice hover:text-ink">Book on WhatsApp</a>
              <a href={TEL} className="rounded-md border border-white/30 px-7 py-4 transition hover:border-red hover:text-redhi">Call {PHONE_DISPLAY}</a>
            </div>
            <div className="rise mt-6" style={{ animationDelay: '0.6s' }}><Social label="Follow us" /></div>
            <div className="rise" style={{ animationDelay: '0.7s' }}><p className="mt-5 text-sm text-white/70"><span className="text-redhi">★★★★★</span> {GOOGLE_RATING} on Google &middot; {GOOGLE_REVIEW_COUNT} reviews</p></div>
          </div>
        </div>
      </section>

      {/* 2. PROOF */}
      <section className="border-y border-white/10 bg-navy">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-5 py-8 text-center md:grid-cols-4">
          <li><p className="h text-4xl text-redhi md:text-5xl"><CountUp to={Number(GOOGLE_RATING)} decimals={1} /></p><p className="mt-1 text-sm text-white/70">Google rating</p></li>
          <li><p className="h text-4xl text-redhi md:text-5xl"><CountUp to={GOOGLE_REVIEW_COUNT} /></p><p className="mt-1 text-sm text-white/70">Google reviews</p></li>
          <li><p className="h text-4xl text-redhi md:text-5xl">24/7</p><p className="mt-1 text-sm text-white/70">Service, any time</p></li>
          <li><p className="h text-4xl text-redhi md:text-5xl"><CountUp to={cars.length} /></p><p className="mt-1 text-sm text-white/70">Vehicles to choose from</p></li>
        </ul>
      </section>
      <Sec tone="light" title="What our customers say" intro="Real reviews from Google.">
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {reviews.slice(0, 3).map((r) => (
            <figure key={r.name} className="w-[82vw] max-w-sm shrink-0 snap-center rounded-2xl border border-ink/10 bg-white p-6 md:w-auto md:max-w-none">
              <div className="mb-3 text-red" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote className="text-ink/80">{r.text}</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
        <Link href="/reviews" className="mt-8 inline-block rounded-md bg-ink px-7 py-3 font-semibold text-white transition hover:bg-reddk">Read more reviews</Link>
      </Sec>

      {/* 3. PROBLEM */}
      <Sec title="Planning a trip or a wedding ride should not be a headache.">
        <div className="grid gap-4 sm:grid-cols-2">
          {problems.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.07} dir={i % 2 ? 'right' : 'left'} className="flex gap-4 rounded-2xl border border-white/10 bg-navy p-5">
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red/15 font-bold text-redhi">✕</span>
              <div><h3 className="h text-xl">{t}</h3><p className="mt-1 text-sm text-white/70">{d}</p></div>
            </Reveal>
          ))}
        </div>
      </Sec>

      {/* 4. SOLUTION / VALUE */}
      <Sec tone="light" title="One team for every way you travel." intro="A car for a day, a seat on a group tour or a ride for your wedding. There is a way to fit your budget.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.08} dir="scale" className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <p className="h text-3xl text-red">0{i + 1}</p><h3 className="h mt-2 text-xl">{t}</h3><p className="mt-2 text-sm text-ink/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </Sec>

      <Sec title="Where to next?" intro="Pick a path. Each has its own page with all the details.">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            ['/tours', 'Tours', 'Naran Kaghan, Hunza, Skardu, Kashmir and more. Per-seat packages or a private vehicle.', '/cars/coaster.jpg', 'Toyota Coaster Saloon 5C for tours from Lahore', 'Explore tours'],
            ['/weddings', 'Weddings', 'Day or night slots. Rent just the car, or book a full wedding package.', '/cars/fortuner-wedding.jpg', 'Toyota Fortuner decorated with roses for a wedding in Lahore', 'Plan your wedding'],
          ].map(([href, t, d, img, alt, cta], i) => (
            <Reveal key={t} delay={i * 0.1} dir={i ? 'right' : 'left'}>
              <Link href={href} className="group relative block overflow-hidden rounded-2xl border border-white/10">
                <Parallax className="aspect-[4/3] sm:aspect-[16/10]"><img src={img} alt={alt} loading="lazy" className="h-full w-full object-cover" /></Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="h text-3xl md:text-4xl">{t}</h3>
                  <p className="mt-2 max-w-sm text-sm text-white/80">{d}</p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-md bg-red px-5 py-2.5 font-semibold text-white">{cta}<span className="transition group-hover:translate-x-1">&rarr;</span></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Sec>

      <Sec tone="light" title="Browse our fleet" intro="Swipe through the vehicles. Call to confirm the rate for your dates.">
        <FleetCarousel items={fleet} light />
        <Link href="/fleet" className="mt-4 inline-block rounded-md bg-ink px-7 py-3 font-semibold text-white transition hover:bg-reddk">See all {cars.length} vehicles</Link>
      </Sec>

      <Sec title="Watch us in action" intro="A short look at our vehicles on the road.">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="max-w-md text-white/75">Cars, vans and coasters for weddings, tours and everyday travel. Message us on WhatsApp for availability and to confirm the rate.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink("Hello PAK Rent A Car & Tours, I'd like to book a vehicle.")} target="_blank" rel="noreferrer" className="rounded-md bg-red px-7 py-3 font-semibold text-white transition hover:bg-ice hover:text-ink">Book on WhatsApp</a>
              <Link href="/fleet" className="rounded-md border border-white/30 px-7 py-3 font-semibold transition hover:border-red hover:text-redhi">See the fleet</Link>
            </div>
          </div>
          <VideoBlock id="Pi2t0piBVTI" title="PAK Rent A Car & Tours" />
        </div>
      </Sec>

      {/* 5. HOW IT WORKS */}
      <Sec tone="light" title="How it works">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="rounded-2xl border border-ink/10 bg-white p-6">
              <p className="h text-4xl text-red">0{i + 1}</p><h3 className="h mt-3 text-xl">{t}</h3><p className="mt-2 text-sm text-ink/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </Sec>

      <Sec title="Frequently asked questions"><FaqList faqs={FAQS.home} /></Sec>

      <Sec tone="light" title="Find us in Lahore" intro={ADDRESS}>
        <div className="overflow-hidden rounded-2xl border border-ink/10 shadow-lg">
          <iframe title="PAK Rent A Car & Tours on Google Maps" src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[4/3] w-full md:aspect-[21/9]" />
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="rounded-md bg-red px-7 py-3 font-semibold text-white transition hover:bg-ink">Get directions</a>
          <a href={MAP} target="_blank" rel="noreferrer" className="rounded-md border border-ink/25 px-7 py-3 font-semibold transition hover:border-red hover:text-reddk">Open in Google Maps</a>
        </div>
      </Sec>

      {/* 6. CTA */}
      <CTA />
    </>
  );
}
