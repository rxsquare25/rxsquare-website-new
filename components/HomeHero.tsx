"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { NeoButton } from "@/components/NeoButton";
import { SmartImage } from "@/components/SmartImage";
import { cn } from "@/lib/utils";
import type { Cta, HeroSlide } from "@/src/lib/types";

interface HomeHeroProps {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  image: string;
  imageAlt: string;
  slides?: HeroSlide[];
}

export function HomeHero({
  badge,
  titleLine1,
  titleLine2,
  subtitle,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
  slides,
}: HomeHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const glowY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const activeSlides: HeroSlide[] =
    slides && slides.length > 0
      ? slides
      : [
          {
            image,
            alt: imageAlt,
            eyebrow: "RX Square",
            caption: badge,
          },
        ];

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused || activeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % activeSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [prefersReduced, paused, activeSlides.length]);

  const goTo = (nextIdx: number) => {
    if (nextIdx === index) return;
    setDirection(nextIdx > index ? 1 : -1);
    setIndex(nextIdx);
  };

  const step = (delta: number) => {
    setDirection(delta);
    setIndex((prev) => (prev + delta + activeSlides.length) % activeSlides.length);
  };

  const currentSlide = activeSlides[index];

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-hero-diagonal text-navy pt-10 pb-16 md:pt-16 md:pb-24"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="blob absolute -top-24 right-10 h-80 w-80 bg-gold/15"
      />

      <div className="container-x relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider uppercase text-gold-ink mb-4">
              {badge}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-balance">
              <span className="text-navy block">{titleLine1}</span>
              <span className="text-gold block">{titleLine2}</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-navy/70 leading-relaxed max-w-xl">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <NeoButton href={primaryCta.href} variant="gold" size="lg">
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NeoButton>

              <Link
                href={secondaryCta.href}
                className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-navy hover:text-gold-ink transition-colors focus-ring rounded-full py-1.5 pr-2"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/25 text-navy group-hover:border-gold group-hover:bg-gold/15 transition-colors">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>{secondaryCta.label}</span>
              </Link>
            </div>

            <div className="mt-9 pt-6 border-t border-navy/[0.08] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-navy/65 tabular-nums">
              <span>
                <strong className="font-semibold text-navy">1,000+</strong> Certified Advisors
              </span>
              <span aria-hidden="true" className="text-navy/25">·</span>
              <span>
                <strong className="font-semibold text-navy">50+</strong> Software Systems
              </span>
              <span aria-hidden="true" className="text-navy/25">·</span>
              <span>
                <strong className="font-semibold text-navy">95%</strong> Pass Rate
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white p-2 shadow-[0_24px_64px_rgb(var(--brand-secondary)/0.11)] ring-1 ring-navy/[0.06]">
              <div
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
                className="group relative h-72 sm:h-96 lg:h-[420px] rounded-2xl overflow-hidden bg-navy"
                aria-roledescription="carousel"
                aria-label="RX Square services showcase"
              >
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.div
                    key={currentSlide.image + index}
                    custom={direction}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { x: direction > 0 ? "100%" : "-100%", opacity: 0.4 }
                    }
                    animate={{ x: 0, opacity: 1 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { x: direction > 0 ? "-30%" : "30%", opacity: 0 }
                    }
                    transition={{
                      duration: prefersReduced ? 0.15 : 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <SmartImage
                      src={currentSlide.image}
                      alt={currentSlide.alt}
                      priority={index === 0}
                      className="h-full w-full"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent"
                />

                {activeSlides.length > 1 && (
                  <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous showcase slide"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-gold hover:text-navy transition-colors focus-ring"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next showcase slide"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-gold hover:text-navy transition-colors focus-ring"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {currentSlide.eyebrow}
                  </p>
                  <p className="mt-1 font-display text-sm sm:text-base font-semibold text-white">
                    {currentSlide.caption}
                  </p>

                  {activeSlides.length > 1 && (
                    <div className="mt-3.5 flex items-center gap-2" role="tablist" aria-label="Slide selector">
                      {activeSlides.map((s, i) => {
                        const active = i === index;
                        return (
                          <button
                            key={s.image}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-label={`Show slide ${i + 1}: ${s.eyebrow}`}
                            onClick={() => goTo(i)}
                            className="py-1 focus-ring rounded"
                          >
                            <span
                              className={cn(
                                "block h-1 rounded-full transition-all duration-300",
                                active
                                  ? "w-8 bg-gold"
                                  : "w-3 bg-white/35 hover:bg-blue",
                              )}
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
