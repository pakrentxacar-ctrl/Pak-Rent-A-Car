import Link from 'next/link';
import { WA, TEL, PHONE_DISPLAY } from '@/lib/data';
export const metadata = { title: 'Page not found', robots: { index: false } };
export default function NotFound() {
  const link = 'rounded-md border border-white/20 bg-navy px-5 py-3 font-semibold transition hover:border-red hover:text-redhi';
  return (
    <section className="flex min-h-[60vh] items-center bg-night px-5 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="h text-7xl text-redhi md:text-9xl">404</p>
        <h1 className="h mt-2 text-3xl md:text-4xl">This page has taken a wrong turn</h1>
        <p className="mt-3 text-white/70">The page you are looking for does not exist or has moved. Try one of these, or call us and we will help you directly.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className={link}>Home</Link><Link href="/fleet" className={link}>Our fleet</Link><Link href="/weddings" className={link}>Weddings</Link><Link href="/tours" className={link}>Tours</Link><Link href="/contact" className={link}>Contact</Link>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={WA} target="_blank" rel="noreferrer" className="rounded-md bg-red px-6 py-3 font-semibold text-white">WhatsApp us</a>
          <a href={TEL} className="rounded-md border border-white/30 px-6 py-3 font-semibold">Call {PHONE_DISPLAY}</a>
        </div>
      </div>
    </section>
  );
}
