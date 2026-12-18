"use client";

import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Code2,
  GraduationCap,
  Smartphone,
} from "lucide-react";
import { ScrollStack, ScrollStackItem } from "@/components/ScrollStack";
import { NeoButton } from "@/components/NeoButton";
import { Reveal } from "@/components/Reveal";

const STACK_CARDS = [
  {
    step: "01",
    eyebrow: "Certification & Onboarding",
    title: "IC-38, IRDAI & POSP Insurance Training",
    description:
      "Structured classroom and live online batches engineered around real policy wording, claims scenarios, and clear concept mastery instead of rote memorisation.",
    highlights: [
      "English, Hindi & Tamil trainer support",
      "Small-batch personal doubt clearing",
      "Corporate onboarding & refresher programs",
    ],
    metric: "95%",
    metricLabel: "First-Attempt Pass Rate",
    href: "/training",
    cta: "View Training Batches",
    icon: GraduationCap,
    accentClass: "bg-gold/15 text-navy border-gold/40",
  },
  {
    step: "02",
    eyebrow: "Practice & Readiness",
    title: "10,000+ Question Bank & Exam Simulator",
    description:
      "Full-length mock tests, chapter-wise diagnostics, and curated bilingual explanations mapped directly to the latest 2026 IRDAI exam syllabus.",
    highlights: [
      "Real exam-timer interface & section scoring",
      "Detailed answer rationales for every question",
      "Weak-chapter remediation reports",
    ],
    metric: "10K+",
    metricLabel: "Curated Mock Questions",
    href: "/exam-preparation",
    cta: "Explore Exam Prep",
    icon: BookOpenCheck,
    accentClass: "bg-blue/10 text-blue border-blue/25",
  },
  {
    step: "03",
    eyebrow: "Bespoke Engineering",
    title: "Custom Policy CRM & Claims Portals",
    description:
      "Purpose-built insurance web platforms covering lead pipelines, renewal reminders, commission ledgers, TPA claims tracking, and role-based audit controls.",
    highlights: [
      "Multi-insurer quote & policy comparison workflows",
      "Automated WhatsApp & SMS renewal alerts",
      "Dedicated QA, deployment & ongoing AMC",
    ],
    metric: "50+",
    metricLabel: "Production Apps Shipped",
    href: "/software-development",
    cta: "Explore Software Builds",
    icon: Code2,
    accentClass: "bg-gold/15 text-navy border-gold/40",
  },
  {
    step: "04",
    eyebrow: "Field Productivity",
    title: "Advisor Mobile Apps & Instant Support",
    description:
      "Android, iOS, and web self-service hubs that let agents quote policies, download certificates, and resolve policyholder queries in real time from anywhere.",
    highlights: [
      "Instant digital policy issuance & KYC capture",
      "Live commission & target tracking dashboard",
      "Unified desktop + mobile experience",
    ],
    metric: "1,000+",
    metricLabel: "Advisors & Learners Served",
    href: "/enquiry",
    cta: "Request a Custom Demo",
    icon: Smartphone,
    accentClass: "bg-navy text-gold border-navy",
  },
];

export function ProcessScrollStack() {
  return (
    <section className="relative overflow-x-clip bg-mesh py-14 md:py-20 border-t border-navy/[0.06]">
      <div className="container-x">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-12">
            <p className="text-xs font-semibold tracking-wider uppercase text-gold-ink mb-3">
              One-By-One Stack Overview
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy text-balance">
              Everything your insurance business needs, layered seamlessly
            </h2>
            <p className="mt-4 text-base sm:text-lg text-navy/70 leading-relaxed">
              Scroll smoothly through each core pillar as cards stack cleanly at the top — from advisor training to production software delivery.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto max-w-4xl">
          <ScrollStack
            useWindowScroll
            smoothScroll={false}
            stackPosition={104}
            itemDistance={100}
            itemStackDistance={22}
            itemScale={0.04}
            baseScale={0.86}
            dimAmount={0.1}
            holdDistance={56}
          >
            {STACK_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <ScrollStackItem
                  key={card.step}
                  itemClassName="border border-navy/[0.08]"
                >
                  <div className="grid gap-6 md:grid-cols-12 items-center">
                    <div className="md:col-span-8 space-y-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${card.accentClass}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="font-display text-xs font-bold uppercase tracking-wider text-gold-ink tabular-nums">
                            Stage {card.step} · {card.eyebrow}
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-navy leading-snug">
                            {card.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-navy/75 leading-relaxed">
                        {card.description}
                      </p>

                      <ul className="space-y-2 pt-1">
                        {card.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-navy/85"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-blue shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:col-span-4 flex flex-col justify-between gap-5 rounded-2xl bg-mesh border border-navy/[0.07] p-5 text-left md:text-center">
                      <div>
                        <p className="font-display text-3xl sm:text-4xl font-extrabold text-navy tabular-nums">
                          {card.metric}
                        </p>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-ink">
                          {card.metricLabel}
                        </p>
                      </div>
                      <NeoButton href={card.href} variant="gold" size="sm">
                        {card.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </NeoButton>
                    </div>
                  </div>
                </ScrollStackItem>
              );
            })}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
