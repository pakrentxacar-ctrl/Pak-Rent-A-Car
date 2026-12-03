import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import CTA from '@/components/CTA';
import RelatedLinks from '@/components/RelatedLinks';
import { OWNER, ALL_DRIVER } from '@/lib/data';
export const metadata = {
  alternates: { canonical: '/about' }, title: 'About Us', description: 'PAK Rent A Car & Tours rents cars, vans and coasters in Lahore for weddings, events and tours. 24-hour service.' };

export default function About() {
  return (
    <>
      <PageHead crumb="About" title="About PAK Rent A Car & Tours" text="Cars for weddings, events and tours, any time of day." />
      <Sec tone="light">
        <div className="max-w-2xl space-y-4 text-lg text-ink/80">
          <h2 className="h text-3xl text-ink">The right vehicle for the occasion</h2>
          <p>PAK Rent A Car & Tours is based in Lahore and provides vehicles for <Link href="/weddings" className="font-semibold text-reddk underline underline-offset-4">weddings</Link>, other events and sightseeing <Link href="/tours" className="font-semibold text-reddk underline underline-offset-4">tours</Link>: luxury cars like the Mercedes S Class, G Wagon and Range Rover, SUVs such as the Land Cruiser, Prado and Fortuner, everyday sedans, and Hiace Grand Cabins and Coasters for group trips to the northern areas.</p>
          <p>{ALL_DRIVER}, and the service runs 24 hours a day. Pick your vehicle from the <Link href="/fleet" className="font-semibold text-reddk underline underline-offset-4">fleet</Link>, check the <Link href="/rates" className="font-semibold text-reddk underline underline-offset-4">rates</Link>, then book with a quick call or WhatsApp message to {OWNER} and the team.</p>
        </div>
      </Sec>
      <RelatedLinks paths={['/fleet', '/weddings', '/tours']} tone="dark" />
      <CTA />
    </>
  );
}
