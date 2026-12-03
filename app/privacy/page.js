import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import { BUSINESS, EMAIL, ADDRESS, PHONES } from '@/lib/data';
export const metadata = { title: 'Privacy Policy', description: 'How PAK Rent A Car & Tours collects, uses and protects your information when you contact us or use this website.', alternates: { canonical: '/privacy' } };

const H = ({ children }) => <h2 className="h mt-10 text-2xl text-ink first:mt-0">{children}</h2>;

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy Policy" crumb="Privacy Policy" text="How we handle your information. Last updated: December 2026." cta={false} />
      <Sec tone="light">
        <div className="max-w-3xl space-y-3 text-ink/80">
          <H>Who we are</H>
          <p>{BUSINESS} is a car, van and coaster rental and tour service based in Lahore, Pakistan. Address: {ADDRESS}. In this policy, &quot;we&quot; and &quot;us&quot; mean {BUSINESS}.</p>

          <H>Information we collect</H>
          <p><strong>Information you give us.</strong> When you call us, message us on WhatsApp or use the enquiry forms on this website, you may share your name, phone number and trip details such as the vehicle, dates, destination, group size and any notes you write.</p>
          <p><strong>Enquiry forms.</strong> The forms on this website do not send your details to our servers. They open WhatsApp with your message already written, and nothing is sent until you press send in WhatsApp. WhatsApp&apos;s own privacy policy applies to messages sent through it.</p>
          <p><strong>Website usage.</strong> We may use Google Analytics to understand how the site is used, for example which pages are viewed, the type of device, your approximate location and whether the call or WhatsApp buttons are tapped. This only happens if you accept analytics cookies in the cookie banner. The information is not used to identify you personally.</p>

          <H>How we use your information</H>
          <p>We use your information to reply to your enquiries, confirm availability, vehicles and rates, arrange and carry out your booking or tour, contact you about it, and improve this website and our service.</p>

          <H>Third-party services</H>
          <p>This website uses services from other companies, which may set their own cookies or collect technical information under their own privacy policies: WhatsApp (messaging), Google Maps (the map on our Contact page), YouTube (embedded videos, loaded through the privacy-enhanced youtube-nocookie.com domain) and Google Analytics (when enabled).</p>

          <H>Sharing your information</H>
          <p>We do not sell your personal information. We share it only where needed to provide the service you asked for, for example with the driver assigned to your trip, or where the law requires it.</p>

          <H>Cookies</H>
          <p>Cookies are small files stored on your device. When you first visit, we ask whether you accept analytics cookies. Analytics only runs if you accept. We save your choice in your browser, and you can change it at any time with &quot;Cookie settings&quot; in the footer of every page.</p>
          <p>Embedded content from other companies, such as the Google map and YouTube videos, may set their own cookies when it loads or plays. You can also block or delete cookies in your browser settings, and opt out of Google Analytics with Google&apos;s browser add-on. The site will still work if you do.</p>

          <H>How long we keep information</H>
          <p>We keep booking messages and related details for as long as needed to provide our service and keep our records, and then delete or anonymise them.</p>

          <H>Your choices</H>
          <p>You can ask us to tell you what information we hold about you, to correct it or to delete it, by contacting us using the details below.</p>

          <H>Children</H>
          <p>This website is not aimed at children. Trips for school and university groups are arranged with the school, institution, parent or guardian.</p>

          <H>Security</H>
          <p>We take reasonable steps to protect your information, but no method of transmission or storage is completely secure.</p>

          <H>Changes to this policy</H>
          <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>

          <H>Contact us</H>
          <p>Email: <a href={`mailto:${EMAIL}`} className="font-semibold text-reddk underline underline-offset-4">{EMAIL}</a>. Phone / WhatsApp: {PHONES.map((p) => p.display).join(' or ')}.</p>
        </div>
      </Sec>
    </>
  );
}
