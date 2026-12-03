import { SOCIAL } from '@/lib/data';

// Each handle gets its own icon. Add a URL to SOCIAL in lib/data.js and it appears everywhere.
const icons = {
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  instagram: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>,
  tiktok: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />,
  youtube: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></>,
};
const names = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube' };

export default function Social({ className = '', light = false, compact = false, label }) {
  const items = Object.entries(SOCIAL).filter(([, url]) => url);
  const tone = light ? 'border-ink/20 text-ink hover:border-red hover:text-reddk' : 'border-white/25 text-white hover:border-red hover:text-redhi';
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {label && <span className={`mr-1 text-xs font-semibold uppercase tracking-widest ${light ? 'text-ink/60' : 'text-white/60'}`}>{label}</span>}
      {items.map(([k, url]) => (
        <a key={k} href={url} target="_blank" rel="noreferrer" aria-label={`PAK Rent A Car on ${names[k] || k}`}
          className={`group inline-flex items-center gap-2 rounded-md border font-semibold transition ${compact ? 'px-2.5 py-1 text-xs' : 'px-4 py-2 text-sm'} ${tone}`}>
          <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full bg-red text-white transition group-hover:scale-110 ${compact ? 'h-5 w-5' : 'h-6 w-6'}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'}>{icons[k] || <circle cx="12" cy="12" r="5" />}</svg>
          </span>{names[k] || k}
        </a>
      ))}
    </div>
  );
}
