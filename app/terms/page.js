import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import { BUSINESS, EMAIL, PHONES } from '@/lib/data';
export const metadata = { title: 'Terms & Conditions', description: 'Terms for renting vehicles, joining tours and booking wedding cars with PAK Rent A Car & Tours in Lahore.', alternates: { canonical: '/terms' } };

const H = ({ children }) => <h2 className="h mt-10 text-2xl text-ink first:mt-0">{children}</h2>;

export default function Terms() {
  return (
    <>
      <PageHead title="Terms & Conditions" crumb="Terms & Conditions" text="Please read these terms before you book. Last updated: December 2026." cta={false} />
      <Sec tone="light">
        <div className="max-w-3xl space-y-3 text-ink/80">
          <H>About these terms</H>
          <p>These terms apply when you use this website or book a vehicle, tour or wedding car with {BUSINESS} (&quot;we&quot;, &quot;us&quot;). By booking with us you agree to them.</p>

          <H>Bookings</H>
          <p>Bookings are made by phone or WhatsApp. A booking is confirmed only when we confirm the vehicle, the date and the rate with you. Availability is not guaranteed until then.</p>

          <H>Rates</H>
          <p>Rates shown on this website are per day and are a guide. They can change with your dates, route and distance and the vehicle, so please call or message us to confirm the rate before you book. Where a vehicle shows &quot;Call for price&quot;, we will quote you on request.</p>

          <H>Driver and fuel</H>
          <p>Our vehicles are available with a driver. Fuel is not included in the price unless the vehicle page says &quot;fuel included&quot;. &quot;Rent without fuel&quot; means you rent the vehicle only and pay for fuel, hotels, food and all other trip expenses yourself.</p>

          <H>Tours</H>
          <p>Per-seat group tours include the items agreed in your package, which are hotel, food and meals, and transport, as confirmed with us when you book. Private tours use the vehicle you choose. Routes and timings can change because of weather, road conditions or safety, especially in the northern areas, and the driver may need to adjust the plan.</p>

          <H>Weddings and events</H>
          <p>Our wedding slots are day (12 pm to 5 pm) and night (6 pm to 10 pm). You can rent a car only, including for outstation weddings, or book a wedding package. Package prices depend on the car and the distance. Please confirm your slot, venue and car with us in advance.</p>

          <H>Payments, changes and cancellations</H>
          <p>Advance payment, changes, cancellations and refunds are agreed with us when you book. Please ask us before you confirm so that you know what applies to your booking.</p>

          <H>Your responsibilities</H>
          <p>Please give us accurate details, look after the vehicle, follow the driver&apos;s reasonable instructions and traffic laws, and do not use the vehicle for anything unlawful.</p>

          <H>Delays and liability</H>
          <p>We work hard to be on time, but we are not responsible for delays or changes caused by things outside our control, such as traffic, weather, road closures or security situations. To the extent the law allows, our liability is limited to the amount you paid for the booking in question.</p>

          <H>Website content</H>
          <p>Photos and descriptions on this website are for guidance. Please confirm the exact vehicle with us when you book. We may update prices, vehicles and content at any time.</p>

          <H>Governing law</H>
          <p>These terms are governed by the laws of Pakistan.</p>

          <H>Contact us</H>
          <p>Email: <a href={`mailto:${EMAIL}`} className="font-semibold text-reddk underline underline-offset-4">{EMAIL}</a>. Phone / WhatsApp: {PHONES.map((p) => p.display).join(' or ')}.</p>
        </div>
      </Sec>
    </>
  );
}
