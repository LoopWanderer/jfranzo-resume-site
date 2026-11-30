"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryImage } from "@/lib/projects";

export function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = images.length;
  const current = images[active];

  const go = (delta: number) => setActive((i) => (i + delta + count) % count);

  function open() {
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <div>
      <button
        type="button"
        onClick={open}
        className="group relative block aspect-4/3 w-full overflow-hidden rounded-2xl border border-border bg-card"
        aria-label={`Open image ${active + 1} of ${count} full screen: ${current.caption}`}
      >
        <Image
          src={current.src}
          alt={current.caption}
          fill
          sizes="(min-width: 768px) 720px, 100vw"
          loading="eager"
          fetchPriority={active === 0 ? "high" : "auto"}
          className="object-cover"
        />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 size={12} /> View full size
        </span>
      </button>
      <p className="mt-3 text-center text-sm text-muted">{current.caption}</p>

      {count > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}: ${img.caption}`}
              aria-current={i === active}
              className={clsx(
                "relative aspect-4/3 overflow-hidden rounded-lg border transition",
                i === active
                  ? "border-accent ring-2 ring-accent/40"
                  : "border-border opacity-70 hover:opacity-100"
              )}
            >
              <Image src={img.src} alt="" fill sizes="140px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${title} image gallery`}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="flex w-[min(94vw,1400px)] flex-col items-center gap-3 p-2">
          <div className="flex w-full items-center justify-between gap-4 text-sm">
            <span className="font-mono text-white/70">
              {active + 1} / {count}
            </span>
            <button
              type="button"
              onClick={close}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 hover:bg-white/20"
              aria-label="Close gallery"
            >
              <X size={16} /> Close
            </button>
          </div>
          <div className="relative flex w-full items-center justify-center">
            <Image
              src={current.src}
              alt={current.caption}
              width={1600}
              height={1200}
              sizes="94vw"
              className="h-auto max-h-[78vh] w-auto rounded-xl object-contain"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 hover:bg-black/80"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 hover:bg-black/80"
                  aria-label="Next image"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>
          <p className="max-w-3xl text-center text-sm text-white/80">{current.caption}</p>
        </div>
      </dialog>
    </div>
  );
}
