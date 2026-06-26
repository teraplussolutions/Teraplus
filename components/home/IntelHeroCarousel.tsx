"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export type HeroSlide = {
  image: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function IntelHeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next, paused]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const slide = slides[index];

  return (
    <section
      className="relative w-full min-h-[360px] md:min-h-[520px] overflow-hidden bg-intel-midnight"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          aria-hidden={i !== index}
        >
          <Image src={s.image} alt="" fill className="object-cover" priority={i === 0} sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex h-full min-h-[360px] md:min-h-[520px] max-w-7xl items-center px-6 md:px-12 lg:px-16">
        <div className="max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight">{slide.headline}</h1>
          <p className="mt-4 text-base md:text-lg text-white/85 leading-relaxed">{slide.subcopy}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={slide.ctaHref}>{slide.ctaLabel}</Button>
            {slide.secondaryLabel && slide.secondaryHref && (
              <Button href={slide.secondaryHref} variant="secondary" className="!text-white !border-white hover:!bg-white hover:!text-intel-midnight">
                {slide.secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-intel-midnight opacity-0 hover:opacity-100 focus:opacity-100 transition-opacity min-h-11 min-w-11 hidden md:flex items-center justify-center"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-intel-midnight opacity-0 hover:opacity-100 focus:opacity-100 transition-opacity min-h-11 min-w-11 hidden md:flex items-center justify-center"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2" role="tablist">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition-colors min-h-11 min-w-11 flex items-center justify-center p-2`}
          >
            <span className={`block h-2.5 w-2.5 rounded-full ${i === index ? "bg-intel-primary" : "bg-white/50"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
