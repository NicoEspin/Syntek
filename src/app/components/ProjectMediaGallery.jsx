"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";

export default function ProjectMediaGallery({ images, labels, title, frames = [] }) {
  const dialogRef = useRef(null);
  const [selected, setSelected] = useState(null);
  if (!images.length) return null;

  const caption = (index) => frames[index] || {
    title: labels.frameTitle.replace("{index}", String(index + 1)),
    body: "",
    alt: labels.imageAlt.replace("{title}", title).replace("{index}", String(index + 1)),
  };
  const move = (step) => setSelected((index) => (index + step + images.length) % images.length);

  return (
    <div className="py-8 md:py-12">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-3 border-t border-white/15 pt-5">
        <h2 className="text-xs uppercase tracking-[0.2em] text-primary1">{labels.gallery}</h2>
        <p className="text-xs text-white/60">{labels.expandHint}</p>
      </div>
      <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-20">
        {images.map((src, index) => {
          const frame = caption(index);
          const featured = index % 3 === 0;
          return (
            <figure key={src} className={`case-media-reveal min-w-0 ${featured ? "md:col-span-12" : index % 3 === 1 ? "md:col-span-7" : "md:col-span-5 md:pt-24"}`}>
              <button
                type="button"
                aria-label={`${labels.expand}: ${frame.alt}`}
                aria-haspopup="dialog"
                onClick={() => { setSelected(index); dialogRef.current.showModal(); }}
                className="group relative block w-full cursor-zoom-in bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary1"
              >
                <Image
                  src={src}
                  alt={frame.alt}
                  width={1920}
                  height={960}
                  sizes={featured ? "(max-width: 1536px) 90vw, 1344px" : "(max-width: 767px) 100vw, 60vw"}
                  className="aspect-[2/1] h-auto w-full object-contain transition-opacity duration-500 ease-premium group-hover:opacity-85"
                />
                <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-neutral-950 text-primary1 transition-transform duration-300 ease-premium motion-safe:group-hover:-translate-y-1">
                  <ArrowUpRight size={18} />
                </span>
              </button>
              <figcaption className={`mt-5 grid gap-4 ${featured ? "md:grid-cols-[3rem_1fr_1fr]" : "grid-cols-[2rem_1fr]"}`}>
                <span className="pt-1 font-mono text-xs text-primary1">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-medium tracking-tight md:text-xl">{frame.title}</h3>
                {frame.body ? <p className={`max-w-lg text-sm leading-relaxed text-white/65 ${featured ? "" : "col-start-2"}`}>{frame.body}</p> : null}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <dialog
        ref={dialogRef}
        aria-label={labels.gallery}
        onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        }}
        className="case-media-dialog fixed inset-0 m-auto max-h-[94dvh] w-[96vw] max-w-[1600px] overflow-auto border border-white/15 bg-neutral-950 p-4 text-white backdrop:bg-black/95 md:p-8"
      >
        {selected !== null ? (
          <>
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-sm text-white/75" aria-live="polite">{caption(selected).title} <span className="ml-3 font-mono text-primary1">{selected + 1} / {images.length}</span></p>
              <button type="button" autoFocus onClick={() => dialogRef.current.close()} aria-label={labels.close} className="case-media-control"><X size={20} /></button>
            </div>
            <Image src={images[selected]} alt={caption(selected).alt} width={1920} height={1080} sizes="96vw" className="max-h-[70dvh] w-full object-contain" />
            <div className="mt-4 flex items-center justify-between gap-5">
              <p className="max-w-2xl text-sm leading-relaxed text-white/65">{caption(selected).body}</p>
              {images.length > 1 ? <div className="flex shrink-0 gap-2">
                <button type="button" className="case-media-control" aria-label={labels.previous} onClick={() => move(-1)}><ChevronLeft size={20} /></button>
                <button type="button" className="case-media-control" aria-label={labels.next} onClick={() => move(1)}><ChevronRight size={20} /></button>
              </div> : null}
            </div>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
