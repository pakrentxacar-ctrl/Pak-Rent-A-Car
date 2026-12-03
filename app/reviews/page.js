import PageHead from '@/components/PageHead';
import Sec from '@/components/Sec';
import CTA from '@/components/CTA';
import RelatedLinks from '@/components/RelatedLinks';
import { reviews, waLink, GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEWS_URL } from '@/lib/data';
export const metadata = {
  alternates: { canonical: '/reviews' }, title: 'Customer Reviews (5.0 on Google)', description: `Rated ${GOOGLE_RATING} on Google from ${GOOGLE_REVIEW_COUNT} reviews. See what customers say about PAK Rent A Car & Tours in Lahore.` };

export default function Reviews() {
  return (
    <>
      <PageHead crumb="Reviews" title="Customer reviews" text="Real feedback from people who have travelled with us." />
      <Sec tone="light">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-ink/10 bg-white p-6">
          <div className="flex items-center gap-5">
            <p className="h text-6xl text-ink">{GOOGLE_RATING}</p>
            <div>
              <div className="flex gap-1 text-xl text-red" aria-label={`${GOOGLE_RATING} out of 5 stars`}>{'★★★★★'}</div>
              <p className="mt-1 text-sm text-ink/70">Based on {GOOGLE_REVIEW_COUNT} Google reviews</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className="rounded-md bg-ink px-6 py-3 font-semibold text-white transition hover:bg-reddk">See all reviews on Google</a>
            <a href={waLink("Hello PAK Rent A Car & Tours, I'd like to share a review of my trip:")} target="_blank" rel="noreferrer" className="rounded-md border border-ink/25 px-6 py-3 font-semibold transition hover:border-red hover:text-reddk">Share your experience</a>
          </div>
        </div>
        {reviews.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name + r.text} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6">
                <div className="mb-3 flex gap-1 text-red" aria-label="5 out of 5 stars">{'★★★★★'}</div>
                <blockquote className="flex-1 text-ink/80">{r.text}</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-ink">{r.name}{r.car ? <span className="font-normal text-ink/55"> · {r.car}</span> : null}<span className="block text-xs font-normal text-ink/45">Google review</span></figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl rounded-2xl border border-ink/10 bg-white p-8">
            <h2 className="h text-3xl text-ink">Reviews are coming soon</h2>
            <p className="mt-3 text-ink/70">We are collecting feedback from our customers and will share it here.</p>
          </div>
        )}
      </Sec>
      <RelatedLinks paths={['/fleet', '/tours', '/contact']} tone="dark" />
      <CTA />
    </>
  );
}
