'use client';
export default function CookieSettings() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event('open-cookie-banner'))} className="block text-left hover:text-redhi">Cookie settings</button>;
}
