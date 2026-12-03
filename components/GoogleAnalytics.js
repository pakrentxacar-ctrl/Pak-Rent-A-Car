'use client';
import { useEffect, useState } from 'react';
import Script from 'next/script';
import { readConsent } from '@/lib/consent';

// Google Analytics 4 loads only when NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) is set AND the visitor accepted cookies.
// Also tracks call / WhatsApp / email clicks.
export default function GoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const sync = () => setOk(readConsent() === 'accepted');
    sync();
    window.addEventListener('cookie-consent', sync);
    return () => window.removeEventListener('cookie-consent', sync);
  }, []);
  useEffect(() => { if (id) window['ga-disable-' + id] = !ok; }, [ok, id]);
  if (!id || !ok) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
if(h.indexOf('wa.me')>-1)gtag('event','whatsapp_click',{link_url:h.split('?')[0]});else if(h.indexOf('tel:')===0)gtag('event','call_click',{link_url:h});else if(h.indexOf('mailto:')===0)gtag('event','email_click');});`}</Script>
    </>
  );
}
