import './globals.css';
import Link from 'next/link';
import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';
import Nav from '@/components/Nav';
import FloatingButtons from '@/components/FloatingButtons';
import ScrollProgress from '@/components/ScrollProgress';
import Motion from '@/components/Motion';
import Social from '@/components/Social';
import StickyCTA from '@/components/StickyCTA';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import CookieBanner from '@/components/CookieBanner';
import CookieSettings from '@/components/CookieSettings';
import { PHONES, WA, EMAIL, ADDRESS, STREET, BUSINESS, SOCIAL, SITE, MAP } from '@/lib/data';

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-display' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  metadataBase: new URL('https://pakrentacar.com.pk'),
  openGraph: {
    siteName: 'PAK Rent A Car & Tours', type: 'website', locale: 'en_PK',
    title: 'PAK Rent A Car & Tours | Car Rental in Lahore',
    description: 'Cars, tours and wedding rides across Pakistan. Per-seat tours, private vehicles and wedding cars. 24-hour service.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'PAK Rent A Car & Tours, Lahore' }],
  },
  twitter: { card: 'summary_large_image', title: 'PAK Rent A Car & Tours | Car Rental in Lahore', description: 'Cars, tours and wedding rides across Pakistan. 24-hour service.', images: ['/og.jpg'] },
  other: { 'geo.region': 'PK-PB', 'geo.placename': 'Lahore' },
  title: { default: 'PAK Rent A Car & Tours | Car Rental in Lahore', template: '%s | PAK Rent A Car & Tours' },
  description: 'Rent Land Cruiser, Range Rover, G Wagon, Mercedes, Prado, Fortuner, Hilux, Civic, Grand Cabin and Coaster in Lahore. Weddings, events and tours. 24-hour service.',
};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['AutoRental', 'LocalBusiness'], '@id': `${SITE}/#business`, name: BUSINESS, url: SITE, logo: `${SITE}/logo.png`, image: [`${SITE}/og.jpg`],
      description: 'Car, van and coaster rental in Lahore with driver. Per-seat and private tours to Naran Kaghan, Swat Kalam, Gilgit, Hunza, Skardu and Kashmir, and wedding cars. 24-hour service.',
      email: EMAIL, telephone: PHONES.map((p) => '+' + p.intl), hasMap: MAP,
      address: { '@type': 'PostalAddress', streetAddress: STREET, addressLocality: 'Lahore', addressRegion: 'Punjab', postalCode: '54000', addressCountry: 'PK' },
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: '00:00', closes: '23:59' }],
      areaServed: [{ '@type': 'City', name: 'Lahore' }, { '@type': 'Country', name: 'Pakistan' }],
      contactPoint: PHONES.map((p) => ({ '@type': 'ContactPoint', telephone: '+' + p.intl, contactType: 'customer service', areaServed: 'PK' })),
      sameAs: Object.values(SOCIAL).filter(Boolean),
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: BUSINESS, inLanguage: 'en', publisher: { '@id': `${SITE}/#business` } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Motion><SmoothScroll /><Preloader /><ScrollProgress />
        <div className="border-b border-white/10 bg-ink"><div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-1.5"><span className="hidden text-xs text-white/60 sm:block">Lahore &middot; 24-hour service</span><Social compact label="Follow us" /></div></div>
        <Nav />
        <main className="overflow-x-clip">{children}</main>
        <footer className="bg-night px-5 pb-24 pt-12 text-sm text-white/60 md:pb-12">
          <div className="mx-auto grid max-w-6xl gap-8 border-t border-white/10 pt-10 md:grid-cols-3">
            <div>
              <p className="h text-xl text-white">PAK <span className="text-redhi">Rent A Car</span> &amp; Tours</p>
              <p className="mt-2">{ADDRESS}</p>
            </div>
            <div className="space-y-1"><Link href="/fleet" className="block hover:text-redhi">Our Fleet</Link><Link href="/weddings" className="block hover:text-redhi">Weddings</Link><Link href="/tours" className="block hover:text-redhi">Tours</Link><Link href="/rates" className="block hover:text-redhi">Rates</Link><Link href="/faq" className="block hover:text-redhi">FAQ</Link><Link href="/reviews" className="block hover:text-redhi">Reviews</Link><Link href="/about" className="block hover:text-redhi">About</Link><Link href="/contact" className="block hover:text-redhi">Contact</Link><Link href="/privacy" className="block hover:text-redhi">Privacy Policy</Link><Link href="/terms" className="block hover:text-redhi">Terms &amp; Conditions</Link><CookieSettings /></div>
            <div className="space-y-1">
              {PHONES.map((p) => <a key={p.intl} href={`tel:+${p.intl}`} className="block hover:text-redhi">{p.display}</a>)}
              <a href={`mailto:${EMAIL}`} className="block hover:text-redhi">{EMAIL}</a>
              <a href={WA} className="block hover:text-redhi">WhatsApp</a>
              <Social className="pt-3" />
            </div>
          </div>
        </footer>
        <FloatingButtons />
        <StickyCTA />
        <GoogleAnalytics />
        <CookieBanner />
      </Motion>
      </body>
    </html>
  );
}
