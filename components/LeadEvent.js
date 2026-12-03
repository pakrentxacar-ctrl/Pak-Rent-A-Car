'use client';
import { useEffect } from 'react';
// Fires a GA4 "generate_lead" conversion on the thank-you page (does nothing if analytics is off).
export default function LeadEvent() {
  useEffect(() => { if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead'); }, []);
  return null;
}
