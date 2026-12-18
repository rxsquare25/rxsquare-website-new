"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpenCheck, Check, Code2, GraduationCap } from "lucide-react";
import { SmartImage } from "@/components/SmartImage";
import { NeoButton } from "@/components/NeoButton";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/src/lib/types";

interface PillarVisualMeta {
  id: string;
  tabLabel: string;
  image: string;
  imageAlt: string;
  metricValue: string;
  metricLabel: string;
}

const PILLAR_VISUALS: PillarVisualMeta[] = [
  {
    id: "training",
    tabLabel: "Insurance Training",
    image: "/images/training-classroom.jpg",
    imageAlt: "Interactive IC-38 and POSP insurance training session",
    metricValue: "1,000+",
    metricLabel: "Certified advisors trained across classroom & live-online batches",
  },
  {
    id: "software",
    tabLabel: "Custom Software",
    image: "/images/software-engineering.jpg",
    imageAlt: "Insurance policy administration and agent portal software engineering",
    metricValue: "8–12 Wks",
    metricLabel: "Average delivery timeline from discovery to production MVP",
  },
  {
    id: "exam",
    tabLabel: "Exam Preparation",
    image: "/images/exam-preparation.jpg",
    imageAlt: "Candidate completing timed IRDAI and IC-38 mock tests",
    metricValue: "95%",
    metricLabel: "First-attempt pass rate with our 10,000+ question bank",
  },
];

const TAB_ICONS = [GraduationCap, Code2, BookOpenCheck];

export function PlatformShowcase({ services }: { services: ServiceItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentService = services[activeIdx] ?? services[0];
  const currentVisual = PILLAR_VISUALS[activeIdx] ?? PILLAR_VISUALS[0];

  return (
    <div className="space-y-8">
      {/* Horizontal pillar switcher */}
      <div
        role="tablist"
        aria-label="RX Square service pillars"
        className="flex flex-wrap items-center justify-center gap-2 rounded-full bg-navy/[0.04] p-1.5 max-w-2xl mx-auto border border-navy/[0.06]"
      >
        {services.map((service, idx) => {
          const active = idx === activeIdx;
          const Icon = TAB_ICONS[idx] ?? GraduationCap;
          const label = PILLAR_VISUALS[idx]?.tabLabel ?? service.title;
          return (
            <button
              key={service.title}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-ring",
                active
                  ? "bg-gold text-navy shadow-[0_6px_18px_rgb(var(--brand-primary)/0.28)]"
                  : "text-navy/70 hover:text-navy hover:bg-white/70",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Split Preview Card */}
      <div className="rounded-3xl bg-white border border-navy/[0.08] p-6 sm:p-10 shadow-[0_12px_40px_rgb(var(--brand-secondary)/0.06)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentService.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-10 lg:grid-cols-12 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-ink">
                  0{activeIdx + 1}. Core Practice
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-navy">
                  {currentService.title}
                </h3>
                <p className="mt-3 text-base text-navy/70 leading-relaxed">
                  {currentService.description}
                </p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {currentService.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm font-medium text-navy/85"
                  >
                    <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-gold/20 text-navy shrink-0">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-navy/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-display text-2xl font-bold text-navy tabular-nums">
                    {currentVisual.metricValue}
                  </span>
                  <p className="text-xs text-navy/60 max-w-[28ch]">
                    {currentVisual.metricLabel}
                  </p>
                </div>

                <NeoButton href={currentService.href} variant="gold">
                  Explore {PILLAR_VISUALS[activeIdx]?.tabLabel ?? currentService.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </NeoButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-64 sm:h-80 lg:h-[360px] w-full rounded-2xl overflow-hidden shadow-lg">
                <SmartImage
                  src={currentVisual.image}
                  alt={currentVisual.imageAlt}
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-semibold text-gold">RX Square Practice</span>
                  <Link
                    href={currentService.href}
                    className="inline-flex items-center gap-1 font-medium text-white/90 hover:text-white underline underline-offset-4"
                  >
                    Learn more
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
