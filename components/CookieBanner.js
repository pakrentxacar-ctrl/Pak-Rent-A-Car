'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { readConsent, saveConsent } from '@/lib/consent';

// Asks once. Nothing optional (analytics) runs until the visitor accepts. "Cookie settings" in the footer reopens it.
export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let t;
    if (!readConsent()) t = setTimeout(() => setShow(true), 1500);
    const open = () => setShow(true);
    window.addEventListener('open-cookie-banner', open);
    return () => { clearTimeout(t); window.removeEventListener('open-cookie-banner', open); };
  }, []);
  if (!show) return null;
  const choose = (v) => { saveConsent(v); setShow(false); };
  return (
    <div role="dialog" aria-modal="false" aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-[76px] z-[55] rounded-2xl border border-white/15 bg-ink/95 p-5 text-sm text-white shadow-2xl backdrop-blur md:inset-x-auto md:bottom-5 md:left-5 md:max-w-sm">
      <p className="h text-lg">We use cookies</p>
      <p className="mt-1 text-white/75">We use analytics cookies to see how the site is used and to improve it. You can accept or decline. Read our <Link href="/privacy" className="font-semibold text-redhi underline underline-offset-2">Privacy Policy</Link>.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => choose('declined')} className="rounded-md border border-white/30 py-2.5 font-semibold transition hover:border-red">Decline</button>
        <button type="button" onClick={() => choose('accepted')} className="rounded-md bg-red py-2.5 font-semibold text-white transition hover:bg-ice hover:text-ink">Accept</button>
      </div>
    </div>
  );
}
