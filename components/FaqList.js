import Link from 'next/link';
// faqs: [question, answer, optionalHref, optionalLinkLabel]. Adds FAQPage structured data.
export default function FaqList({ faqs, light = false }) {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const box = light ? 'border-ink/10 bg-white' : 'border-white/10 bg-navy';
  const dim = light ? 'text-ink/70' : 'text-white/70';
  return (
    <div className="max-w-3xl space-y-3">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {faqs.map(([q, a, href, label]) => (
        <details key={q} className={`group rounded-2xl border p-5 ${box}`}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<span className="text-xl text-redhi transition group-open:rotate-45" aria-hidden="true">+</span></summary>
          <p className={`mt-3 ${dim}`}>{a}{href && <> <Link href={href} className={`font-semibold underline decoration-red underline-offset-4 ${light ? 'text-reddk' : 'text-redhi'}`}>{label}</Link></>}</p>
        </details>
      ))}
    </div>
  );
}
