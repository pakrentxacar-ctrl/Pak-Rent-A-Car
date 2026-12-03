'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { waLink, cars } from '@/lib/data';

export default function EnquiryForm({ carName = '', light = false }) {
  const router = useRouter();
  const [f, setF] = useState({ name: '', car: carName, from: '', to: '', note: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const today = new Date().toISOString().slice(0, 10);
  const send = (e) => {
    e.preventDefault();
    if (f.from && f.to && f.to < f.from) { alert('The return date must be on or after the pickup date.'); return; }
    const text = `Hello PAK Rent A Car & Tours, I'd like to rent a car.\nName: ${f.name}\nCar: ${f.car || 'Not sure yet'}\nPickup: ${f.from || '-'}\nReturn: ${f.to || '-'}\n${f.note ? 'Note: ' + f.note : ''}`;
    window.open(waLink(text), '_blank');
    router.push('/thank-you');
  };
  const wrap = light ? 'bg-white border border-ink/10' : 'bg-navy border border-white/10';
  const label = light ? 'text-ink/65' : 'text-white/65';
  const input = light ? 'border-ink/15 bg-white text-ink' : 'border-white/15 bg-white/5 text-white [color-scheme:dark]';
  const cls = `w-full rounded-md border px-4 py-3 outline-none focus:border-red ${input}`;
  return (
    <form onSubmit={send} className={`${wrap} grid max-w-xl gap-4 rounded-2xl p-6`}>
      <div><label htmlFor="name" className={`mb-1 block text-sm ${label}`}>Your name</label><input id="name" required value={f.name} onChange={set('name')} className={cls} /></div>
      <div><label htmlFor="car" className={`mb-1 block text-sm ${label}`}>Car</label>
        <select id="car" value={f.car} onChange={set('car')} className={cls}>
          <option value="">Not sure yet</option>
          {cars.map((c) => <option key={c.slug} value={c.name} className="text-ink">{c.name}</option>)}
        </select></div>
      <div className="grid grid-cols-2 gap-4">
        <div><label htmlFor="from" className={`mb-1 block text-sm ${label}`}>Pickup date</label><input id="from" type="date" min={today} value={f.from} onChange={set('from')} className={cls} /></div>
        <div><label htmlFor="to" className={`mb-1 block text-sm ${label}`}>Return date</label><input id="to" type="date" min={f.from || today} value={f.to} onChange={set('to')} className={cls} /></div>
      </div>
      <div><label htmlFor="note" className={`mb-1 block text-sm ${label}`}>Anything else? (optional)</label><textarea id="note" rows={3} value={f.note} onChange={set('note')} className={cls} /></div>
      <button type="submit" className="rounded-md bg-red px-6 py-3 font-semibold text-white transition hover:bg-ink hover:text-redhi">Send enquiry on WhatsApp</button>
      <p className={`text-xs ${light ? 'text-ink/45' : 'text-white/45'}`}>This opens WhatsApp with your details ready to send. Nothing is sent until you confirm.</p>
    </form>
  );
}
