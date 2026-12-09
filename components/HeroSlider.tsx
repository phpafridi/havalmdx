"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "./icons";

export type Slide = {
  image: string;
  eyebrow: string;
  title: string;
  accent?: string;
  badge?: string;
  text: string;
  href: string;
  cta: string;
};

const DURATION = 7000;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, go]);

  return (
    <section
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink"
      aria-roledescription="carousel"
    >
      {slides.map((s, n) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ${n === i ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          aria-hidden={n !== i}
        >
          <Image
            src={s.image}
            alt=""
            fill
            priority={n === 0}
            sizes="100vw"
            className={`object-cover object-[72%_center] md:object-center ${n === i ? "animate-kenburns" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />

          {n === i && (
            <div className="container-x relative flex h-full flex-col justify-end pb-36 md:pb-44">
              <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.3em] text-white/70">{s.eyebrow}</p>
              {s.badge ? (
                <Image
                  src={s.badge}
                  alt={s.title}
                  width={1200}
                  height={68}
                  className="animate-fade-up mt-5 h-auto w-full max-w-[min(90vw,640px)] [animation-delay:120ms]"
                />
              ) : (
                <h2 className="display animate-fade-up mt-4 text-6xl text-white [animation-delay:120ms] sm:text-8xl lg:text-9xl">
                  {s.title} {s.accent && <span className="text-haval-gradient">{s.accent}</span>}
                </h2>
              )}
              <p className="animate-fade-up mt-5 max-w-md text-lg text-white/80 [animation-delay:240ms] md:text-xl">{s.text}</p>
              <div className="animate-fade-up mt-8 flex flex-wrap gap-3 [animation-delay:360ms]">
                <Link
                  href={s.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-ink transition hover:bg-haval hover:text-white"
                >
                  {s.cta}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/test-drive"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-ink"
                >
                  Book a Test Drive
                </Link>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="container-x flex items-end gap-6 pb-5 pr-20 md:pb-8 md:pr-24">
          <div className="no-scrollbar flex flex-1 gap-4 overflow-x-auto">
            {slides.map((s, n) => (
              <button
                key={s.image}
                onClick={() => go(n)}
                className="group min-w-[56px] flex-1 py-3 text-left"
                aria-label={`Show ${s.title}`}
                aria-current={n === i}
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/25">
                  {n === i && (
                    <span
                      key={i}
                      className="absolute inset-0 origin-left bg-white"
                      style={{ animation: `progress ${DURATION}ms linear forwards` }}
                    />
                  )}
                  {n < i && <span className="absolute inset-0 bg-white/70" />}
                </span>
                <span className={`mt-3 hidden text-xs uppercase tracking-[0.15em] transition md:block ${n === i ? "text-white" : "text-white/45 group-hover:text-white/80"}`}>
                  {s.title} {s.accent}
                </span>
              </button>
            ))}
          </div>
          <div className="hidden gap-2 md:flex">
            <button onClick={() => go(i - 1)} aria-label="Previous slide" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-ink">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(i + 1)} aria-label="Next slide" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-ink">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
