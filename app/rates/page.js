import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import CTA from '@/components/CTA';
import RelatedLinks from '@/components/RelatedLinks';
import { cars, pkr, priceText } from '@/lib/data';
export const metadata = {
  alternates: { canonical: '/rates' }, title: 'Car Rental Rates in Lahore', description: 'Per-day rental rates for every vehicle: Land Cruiser, Prado, Fortuner, Civic, Corolla, Grand Cabin, Coaster and more. Lahore and outside-Lahore prices.' };

export default function Rates() {
  return (
    <>
      <PageHead crumb="Rates" title="Rental rates" text="Per-day prices. Call to confirm the rates, as they can change with your dates and route. A rental without fuel means you pay for fuel yourself." />
      <Sec tone="light">
        <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-ink text-white"><tr><th className="px-4 py-3 font-semibold">Vehicle</th><th className="px-4 py-3 font-semibold">In Lahore / day</th><th className="px-4 py-3 font-semibold">Outside Lahore / day</th><th className="px-4 py-3 font-semibold">Fuel</th></tr></thead>
            <tbody className="divide-y divide-ink/10">
              {cars.map((c) => (
                <tr key={c.slug} className="hover:bg-ice/60">
                  <td className="px-4 py-3"><Link href={`/fleet/${c.slug}`} className="font-semibold hover:text-reddk">{c.name}</Link><span className="block text-xs text-ink/50">{c.type}</span></td>
                  <td className="px-4 py-3 font-semibold">{c.city ? priceText(c) : 'Call for price'}</td>
                  <td className="px-4 py-3">{c.out ? pkr(c.out) : 'Call to confirm'}</td>
                  <td className="px-4 py-3">{c.fuel === 'included' ? 'Included' : 'Not included'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>
      <RelatedLinks paths={['/fleet', '/weddings', '/contact']} tone="dark" />
      <CTA />
    </>
  );
}
