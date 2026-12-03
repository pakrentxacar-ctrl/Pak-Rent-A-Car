import Link from 'next/link';
import Sec from '@/components/Sec';
import LeadEvent from '@/components/LeadEvent';
import { WA, TEL, PHONE_DISPLAY, RESPONSE_NOTE } from '@/lib/data';
export const metadata = { title: 'Thank you', description: 'Thanks for your enquiry. We will reply on WhatsApp.', robots: { index: false, follow: true } };
export default function ThankYou() {
  return (
    <>
      <LeadEvent />
      <Sec tone="light">
        <div className="mx-auto max-w-xl text-center">
          <p className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red text-3xl text-white" aria-hidden="true">&#10003;</p>
          <h1 className="h mt-5 text-4xl md:text-5xl">Thank you!</h1>
          <p className="mt-3 text-lg text-ink/75">Your enquiry is ready in WhatsApp. <strong>Press send there</strong> and we will take it from there.</p>
          <p className="mt-2 text-ink/65">{RESPONSE_NOTE}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={WA} target="_blank" rel="noreferrer" className="rounded-md bg-[#25D366] px-7 py-3 font-semibold text-ink">Open WhatsApp</a>
            <a href={TEL} className="rounded-md border border-ink/25 px-7 py-3 font-semibold hover:border-red">Call {PHONE_DISPLAY}</a>
          </div>
          <p className="mt-8 text-sm text-ink/60">While you wait: <Link href="/fleet" className="font-semibold text-reddk underline underline-offset-4">browse the fleet</Link>, <Link href="/tours" className="font-semibold text-reddk underline underline-offset-4">see our tours</Link> or <Link href="/reviews" className="font-semibold text-reddk underline underline-offset-4">read reviews</Link>.</p>
        </div>
      </Sec>
    </>
  );
}
