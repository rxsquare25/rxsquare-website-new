"use client";

import { useState } from "react";
import { ArrowRight, Bot, CheckCircle2, FileText, Send, ShieldCheck, Smartphone, Users } from "lucide-react";
import { NeoButton } from "@/components/NeoButton";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const BOT_TOPICS = [
  {
    id: "ic38",
    label: "IC-38 Mock",
    userMsg: "How ready am I for IC-38?",
    botReply:
      "You scored 88% across 4 timed mock exams. Focus on Chapter 4 (Health Underwriting) for a 95%+ score.",
  },
  {
    id: "renewal",
    label: "Renewals",
    userMsg: "Show due renewals this week",
    botReply:
      "18 policies are due for renewal within 7 days. Automated WhatsApp reminders have been queued for all 18.",
  },
  {
    id: "claims",
    label: "Claim SLA",
    userMsg: "Check pending claim tickets",
    botReply:
      "3 motor claims under document review — average turnaround today is 4.2 hours with zero escalations.",
  },
];

export function DualPhoneShowcase() {
  const [selectedTopic, setSelectedTopic] = useState(BOT_TOPICS[0]);

  return (
    <section className="relative overflow-hidden bg-white py-12 md:py-16 border-t border-navy/[0.06]">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-gold-ink mb-3">
                Custom Portals &amp; Apps
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-navy leading-[1.12] text-balance">
                Advisor portals &amp; mobile apps{" "}
                <span className="text-gold">built for real insurance workflows</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-navy/70 leading-relaxed">
                Equip your agents and students with dedicated Android, iOS, and web experiences — from live policy issuance and commission tracking to instant IC-38 doubt support.
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-navy/80">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>Self-service policy download, premium reminders &amp; claim filing</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>Interactive mock tests &amp; chapter diagnostics for trainees</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>Native React Native &amp; Flutter builds integrated with your CRM</span>
              </div>
            </div>

            <div className="pt-2">
              <NeoButton href="/software-development" variant="gold" size="lg">
                Explore Custom Apps
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NeoButton>
            </div>
          </Reveal>

          {/* Right Dual Smartphone Mockups */}
          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2 items-center max-w-2xl mx-auto">
              {/* Phone 1: Advisor & Policy Dashboard */}
              <div className="rounded-[2.25rem] bg-navy p-2.5 shadow-[0_28px_60px_rgb(var(--brand-secondary)/0.18)]">
                <div className="rounded-[1.85rem] bg-white overflow-hidden">
                  {/* Top status & app bar */}
                  <div className="px-5 pt-3.5 pb-3 border-b border-navy/[0.06] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-navy/50 tabular-nums">9:41</span>
                    <span className="font-display text-xs font-bold text-navy">
                      RX Agent Hub
                    </span>
                    <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                  </div>

                  <div className="p-4 space-y-3.5 bg-mesh min-h-[340px]">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-ink">
                        Monthly Snapshot
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl bg-white p-3 border border-navy/[0.06] shadow-sm">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold/15 text-navy mb-2">
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          </div>
                          <p className="font-display text-base font-bold text-navy tabular-nums">
                            142
                          </p>
                          <p className="text-[11px] text-navy/60">Active Policies</p>
                        </div>
                        <div className="rounded-xl bg-white p-3 border border-navy/[0.06] shadow-sm">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue/10 text-blue mb-2">
                            <Users className="h-3.5 w-3.5" aria-hidden="true" />
                          </div>
                          <p className="font-display text-base font-bold text-navy tabular-nums">
                            ₹ 84,500
                          </p>
                          <p className="text-[11px] text-navy/60">Commission</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white p-3.5 border border-navy/[0.06] shadow-sm space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-navy">
                          Recent Policy Pipeline
                        </span>
                        <span className="text-[11px] font-semibold text-blue">
                          Live Sync
                        </span>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between py-1.5 border-b border-navy/[0.06]">
                          <span className="font-medium text-navy">Health Shield Plus</span>
                          <span className="font-semibold text-gold-ink tabular-nums">₹ 18,400</span>
                        </div>
                        <div className="flex items-center justify-between py-1.5 border-b border-navy/[0.06]">
                          <span className="font-medium text-navy">Term Life Secure</span>
                          <span className="font-semibold text-gold-ink tabular-nums">₹ 24,000</span>
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="font-medium text-navy">Motor Comprehensive</span>
                          <span className="font-semibold text-blue tabular-nums">₹ 11,250</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-navy text-white px-3.5 py-2.5 text-xs">
                      <span className="flex items-center gap-2 font-medium">
                        <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                        IRDAI Audit Ready
                      </span>
                      <span className="text-gold font-semibold tabular-nums">100%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone 2: Interactive Exam & Policy Support Chat */}
              <div className="rounded-[2.25rem] bg-navy p-2.5 shadow-[0_28px_60px_rgb(var(--brand-secondary)/0.18)] sm:mt-10">
                <div className="rounded-[1.85rem] bg-white overflow-hidden">
                  <div className="px-5 pt-3.5 pb-3 border-b border-navy/[0.06] flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-navy/50 tabular-nums">9:41</span>
                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-navy">
                      <Bot className="h-3.5 w-3.5 text-blue" aria-hidden="true" />
                      RX Assistant
                    </span>
                    <Smartphone className="h-3.5 w-3.5 text-navy/40" aria-hidden="true" />
                  </div>

                  <div className="p-4 space-y-3 bg-mesh min-h-[340px] flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="rounded-xl bg-white p-3 border border-navy/[0.06] shadow-sm text-xs text-navy/80 leading-relaxed">
                        Welcome! Tap any quick prompt below to preview live student &amp; agent queries.
                      </div>

                      <div className="flex justify-end">
                        <div className="rounded-2xl rounded-br-sm bg-gold text-navy px-3.5 py-2 text-xs font-semibold shadow-sm max-w-[85%]">
                          {selectedTopic.userMsg}
                        </div>
                      </div>

                      <div className="rounded-2xl rounded-bl-sm bg-white border border-navy/[0.08] p-3.5 shadow-sm text-xs text-navy leading-relaxed">
                        <p className="text-[11px] font-semibold text-blue mb-1">
                          Instant Insight
                        </p>
                        {selectedTopic.botReply}
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2">
                      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Sample prompts">
                        {BOT_TOPICS.map((t) => {
                          const active = t.id === selectedTopic.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setSelectedTopic(t)}
                              className={cn(
                                "rounded-full px-3 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-ring",
                                active
                                  ? "bg-navy text-white"
                                  : "bg-white border border-navy/15 text-navy/75 hover:border-gold",
                              )}
                            >
                              {t.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between rounded-full bg-white border border-navy/10 px-3.5 py-2 text-[11px] text-navy/50">
                        <span>Ask about exams or policies...</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-navy">
                          <Send className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
