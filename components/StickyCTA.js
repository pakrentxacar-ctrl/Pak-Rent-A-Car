import { TEL, WA } from '@/lib/data';
// Always-visible Call / WhatsApp bar on phones.
export default function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-3 pt-2 backdrop-blur md:hidden" style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}>
      <div className="grid grid-cols-2 gap-2">
        <a href={TEL} className="flex items-center justify-center rounded-md border border-white/25 py-3 font-semibold text-white">Call now</a>
        <a href={WA} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-md bg-[#25D366] py-3 font-semibold text-ink">WhatsApp</a>
      </div>
    </div>
  );
}
