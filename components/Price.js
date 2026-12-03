import { priceText } from '@/lib/data';
export default function Price({ car, light = false, size = 'text-2xl', note = true }) {
  const ink = light ? 'text-ink' : 'text-white';
  const dim = light ? 'text-ink/60' : 'text-white/60';
  if (!car.city) return <span className={`h ${size} ${ink}`}>Call for price</span>;
  return (
    <span className={ink}>
      <span className={`h ${size}`}>{priceText(car)}</span><span className={`text-sm ${dim}`}> / day</span>
      {note && <span className={`block text-xs ${dim}`}>Call to confirm the rate</span>}
    </span>
  );
}
