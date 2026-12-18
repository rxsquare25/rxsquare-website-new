"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { NeoButton } from "@/components/NeoButton";
import { SmartImage } from "@/components/SmartImage";
import type { Cta } from "@/src/lib/types";

interface HomeHeroProps {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  image: string;
  imageAlt: string;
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
}: HomeHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-mesh-dark text-white pt-14 pb-16 md:pt-20 md:pb-24"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: blob1Y }}
        className="blob absolute -top-28 -left-24 h-96 w-96 bg-gold/20"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: blob2Y }}
        className="blob absolute -bottom-24 right-0 h-96 w-96 bg-teal/20"
      />

      <div className="container-x relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider uppercase text-teal mb-4">
              {badge}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-balance">
              <span className="text-white block">{titleLine1}</span>
              <span className="text-gradient-gold block">{titleLine2}</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <NeoButton href={primaryCta.href} variant="gold" size="lg">
                {primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NeoButton>
              <NeoButton href={secondaryCta.href} variant="glass" size="lg">
                {secondaryCta.label}
              </NeoButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[320px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <SmartImage
                src={image}
                alt={imageAlt}
                priority
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/15 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
