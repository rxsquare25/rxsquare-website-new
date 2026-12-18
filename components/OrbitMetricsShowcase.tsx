"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { NeoButton } from "@/components/NeoButton";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface BubbleMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  sizeClass: string;
  toneClass: string;
}

const METRICS: BubbleMetric[] = [
  {
    id: "students",
    value: "1,000+",
    label: "Students Trained",
    detail: "Over 1,000 certified agents & POSP advisors trained across India.",
    sizeClass: "h-28 w-28 sm:h-32 sm:w-32",
    toneClass: "bg-gold text-navy shadow-[0_12px_28px_rgb(var(--brand-primary)/0.3)]",
  },
  {
    id: "pass",
    value: "95%",
    label: "Pass Rate",
    detail: "95% first-attempt pass rate on IC-38 & IRDAI certification exams.",
    sizeClass: "h-24 w-24 sm:h-28 sm:w-28",
    toneClass: "bg-blue text-white shadow-[0_12px_28px_rgb(var(--brand-accent)/0.28)]",
  },
  {
    id: "projects",
    value: "50+",
    label: "Apps Delivered",
    detail: "50+ policy management systems, CRMs & portals running in production.",
    sizeClass: "h-24 w-24 sm:h-28 sm:w-28",
    toneClass: "bg-navy text-white shadow-[0_12px_28px_rgb(var(--brand-secondary)/0.25)]",
  },
  {
    id: "qbank",
    value: "10K+",
    label: "Q-Bank Items",
    detail: "10,000+ curated mock questions aligned to the latest 2026 IRDAI syllabus.",
    sizeClass: "h-20 w-20 sm:h-24 sm:w-24",
    toneClass: "bg-gold/25 text-navy border border-gold/50",
  },
  {
    id: "years",
    value: "5+ Yrs",
    label: "Domain Focus",
    detail: "5+ years serving brokers, TPAs, and insurers exclusively from Chennai.",
    sizeClass: "h-20 w-20 sm:h-24 sm:w-24",
    toneClass: "bg-blue/15 text-navy border border-blue/35",
  },
];

const ORBIT_AVATARS = [
  { initials: "PD", pos: "top-6 left-2 sm:left-6", bg: "bg-gold text-navy" },
  { initials: "RI", pos: "bottom-8 left-4 sm:left-10", bg: "bg-blue text-white" },
  { initials: "AS", pos: "top-10 right-2 sm:right-6", bg: "bg-navy text-gold" },
  { initials: "MF", pos: "bottom-12 right-4 sm:right-10", bg: "bg-gold text-navy" },
];

export function OrbitMetricsShowcase() {
  const [selected, setSelected] = useState(METRICS[0]);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-x">
        <Reveal>
          <div className="relative rounded-3xl bg-gradient-to-br from-gold/[0.13] via-gold/[0.06] to-blue/[0.07] border border-gold/20 px-6 py-10 sm:px-12 sm:py-14 overflow-visible">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold tracking-wider uppercase text-gold-ink">
                  Real-Time Results
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy text-balance">
                  Track batch success &amp; software outcomes in real time
                </h2>
                <p className="text-base sm:text-lg text-navy/70 leading-relaxed max-w-lg">
                  Monitor learner mock-test readiness, advisor certification progress, and live policy portal metrics from a single structured view—click any bubble to inspect.
                </p>

                <div className="rounded-2xl bg-white/90 border border-navy/[0.08] p-4 shadow-sm max-w-lg">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue">
                    {selected.label} · {selected.value}
                  </p>
                  <p className="mt-1 text-sm text-navy/80">
                    {selected.detail}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <NeoButton href="/exam-preparation" variant="gold">
                    Try Exam Mock Tests
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </NeoButton>
                  <NeoButton href="/projects" variant="neo">
                    View Case Studies
                  </NeoButton>
                </div>
              </div>

              {/* Right Phone Breaking Out Over Concentric Orbit Rings */}
              <div className="lg:col-span-6 relative flex items-center justify-center py-4">
                {/* Concentric Orbit Rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-navy/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-56 w-56 sm:h-72 sm:w-72 rounded-full border border-gold/25"
                />

                {ORBIT_AVATARS.map((av) => (
                  <div
                    key={av.initials}
                    aria-hidden="true"
                    className={`hidden sm:flex absolute ${av.pos} h-11 w-11 items-center justify-center rounded-full font-display text-xs font-bold shadow-md ring-4 ring-white/80 ${av.bg}`}
                  >
                    {av.initials}
                  </div>
                ))}

                {/* Smartphone Mockup */}
                <div className="relative z-10 w-full max-w-[300px] sm:max-w-[320px] rounded-[2.25rem] bg-navy p-2.5 shadow-[0_28px_64px_rgb(var(--brand-secondary)/0.22)] lg:-my-10">
                  <div className="rounded-[1.85rem] bg-white overflow-hidden">
                    <div className="px-5 pt-3.5 pb-3 border-b border-navy/[0.06] flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-navy/50 tabular-nums">9:41</span>
                      <span className="font-display text-xs font-bold text-navy">
                        RX Live Metrics
                      </span>
                      <span className="h-2 w-2 rounded-full bg-blue" aria-hidden="true" />
                    </div>

                    <div className="p-4 py-6 flex flex-wrap items-center justify-center gap-3 bg-white">
                      {METRICS.map((m) => {
                        const isSelected = m.id === selected.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setSelected(m)}
                            aria-pressed={isSelected}
                            className={cn(
                              "rounded-full flex flex-col items-center justify-center p-2 text-center transition-transform duration-200 hover:scale-105 focus-ring",
                              m.sizeClass,
                              m.toneClass,
                              isSelected && "ring-4 ring-navy/15 scale-105",
                            )}
                          >
                            <span className="font-display text-sm sm:text-base font-extrabold leading-none tabular-nums">
                              {m.value}
                            </span>
                            <span className="mt-1 text-[10px] sm:text-[11px] font-medium leading-tight opacity-90">
                              {m.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
