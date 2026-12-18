"use client";

import { ArrowRight } from "lucide-react";
import { NeoButton } from "@/components/NeoButton";
import { Reveal } from "@/components/Reveal";
import { useDemoModal } from "@/components/DemoModal";
import type { Cta } from "@/src/lib/types";

interface FinalCtaProps {
  title: string;
  subtitle: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
}

export function FinalCta({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: FinalCtaProps) {
  const { openDemoModal } = useDemoModal();
  const isDemoCta = secondaryCta?.label.toLowerCase().includes("demo");

  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-white">
      <div className="container-x">
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-3xl bg-mesh-dark text-white px-6 py-12 sm:px-12 sm:py-16 shadow-2xl border border-white/10">
            <div
              aria-hidden="true"
              className="blob absolute -top-20 right-10 h-64 w-64 bg-blue/25"
            />
            <div
              aria-hidden="true"
              className="blob absolute -bottom-24 left-10 h-64 w-64 bg-gold/20"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance">
                  {title}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
                  {subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <NeoButton href={primaryCta.href} variant="gold" size="lg">
                  {primaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </NeoButton>
                {secondaryCta &&
                  (isDemoCta ? (
                    <NeoButton
                      variant="glass"
                      size="lg"
                      onClick={() => openDemoModal()}
                    >
                      {secondaryCta.label}
                    </NeoButton>
                  ) : (
                    <NeoButton
                      href={secondaryCta.href}
                      variant="glass"
                      size="lg"
                    >
                      {secondaryCta.label}
                    </NeoButton>
                  ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
