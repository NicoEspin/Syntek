export default function ProjectFilm({ src, poster, title, labels, description }) {
  if (!src) return null;

  return (
    <figure className="case-media-reveal py-8 md:py-12">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-t border-white/15 pt-5">
        <span className="text-xs uppercase tracking-[0.2em] text-primary1">{labels.film}</span>
        <span className="font-mono text-xs text-white/60">{title}</span>
      </figcaption>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={labels.videoAlt}
        className="aspect-video w-full bg-neutral-900 object-contain accent-primary1"
      >
        <source src={src} type="video/webm" />
        <a href={src}>{labels.videoFallback}</a>
      </video>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60">{description || labels.filmDescription}</p>
    </figure>
  );
}
