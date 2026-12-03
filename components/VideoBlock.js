// YouTube Short embed (vertical). Loads lazily, so it never slows the first screen on a phone.
export default function VideoBlock({ id, title }) {
  return (
    <div className="mx-auto w-full max-w-[300px]">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
        <div className="aspect-[9/16]">
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`} title={title} loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="h-full w-full" />
        </div>
      </div>
      <a href={`https://www.youtube.com/shorts/${id}`} target="_blank" rel="noreferrer" className="mt-3 block text-center text-sm font-semibold text-redhi hover:underline">Watch on YouTube</a>
    </div>
  );
}
