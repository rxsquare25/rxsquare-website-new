import type { Metadata } from "next";
import { Check } from "lucide-react";
import examData from "@/src/content/exam-prep.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { Counter } from "@/components/Counter";
import { DynamicIcon } from "@/components/DynamicIcon";
import { StaggerGrid, StaggerItem } from "@/components/Reveal";
import { SampleQuestionsQuiz } from "@/components/SampleQuestionsQuiz";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(
  examData.seo,
  "/exam-preparation",
);

export default function ExamPreparationPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Exam Preparation", path: "/exam-preparation" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Exam Preparation", path: "/exam-preparation" },
        ])}
      />

      <PageHero
        eyebrow={examData.hero.eyebrow}
        title={examData.hero.title}
        subtitle={examData.hero.subtitle}
        image={examData.hero.image}
        imageAlt={examData.hero.imageAlt}
        breadcrumbs={crumbs}
      />

      {/* Results Strip */}
      <Section variant="light" className="py-12 md:py-16 border-b border-navy/10">
        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {examData.results.map((stat) => (
            <StaggerItem key={stat.label}>
              <GlassCard className="text-center h-full">
                <div className="font-display text-3xl sm:text-4xl font-bold text-navy">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-navy/65">{stat.label}</p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Offerings */}
      <Section variant="mesh">
        <SectionHeader
          eyebrow={examData.offerings.eyebrow}
          title={examData.offerings.title}
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {examData.offerings.items.map((item) => (
            <StaggerItem key={item.title}>
              <GlassCard className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold mb-4">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-navy">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-navy/75 leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Exam-Wise Packs */}
      <Section variant="dark">
        <SectionHeader
          eyebrow={examData.exams.eyebrow}
          title={examData.exams.title}
          subtitle={examData.exams.subtitle}
          dark
        />

        <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
          {examData.exams.items.map((pack) => (
            <StaggerItem key={pack.exam}>
              <GlassCard variant="dark" className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {pack.exam}
                  </h3>
                  <div className="mt-4 font-display text-3xl font-bold text-gold tabular-nums">
                    {pack.price}
                  </div>
                  <p className="mt-1 text-xs text-white/60">{pack.duration}</p>

                  <dl className="mt-6 space-y-2.5 text-sm text-white/80 tabular-nums border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between">
                      <dt className="text-white/65">Practice Questions</dt>
                      <dd className="font-semibold text-white">
                        {pack.questions.toLocaleString("en-IN")}+
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-white/65">Full-Length Mocks</dt>
                      <dd className="font-semibold text-white">{pack.mocks}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7">
                  <NeoButton href="/enquiry" variant="gold" className="w-full">
                    Enroll in Pack
                  </NeoButton>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Interactive Sample Questions */}
      <Section variant="light">
        <SectionHeader
          eyebrow={examData.sampleQuestions.eyebrow}
          title={examData.sampleQuestions.title}
          subtitle="Click an option below to check your answer and read the detailed explanation."
        />
        <div className="mt-10">
          <SampleQuestionsQuiz items={examData.sampleQuestions.items} />
        </div>
      </Section>

      {/* Pricing Plans */}
      <Section variant="muted">
        <SectionHeader
          eyebrow={examData.pricing.eyebrow}
          title={examData.pricing.title}
          align="center"
        />

        <StaggerGrid className="mt-12 grid gap-8 lg:grid-cols-3 items-stretch">
          {examData.pricing.plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <GlassCard
                variant={plan.popular ? "dark" : "light"}
                className="h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display text-xl font-bold ${
                        plan.popular ? "text-white" : "text-navy"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
                    <span
                      className={`font-display text-3xl font-bold ${
                        plan.popular ? "text-gold" : "text-navy"
                      }`}
                    >
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span
                        className={`text-sm ${
                          plan.popular ? "text-white/65" : "text-navy/60"
                        }`}
                      >
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      plan.popular ? "text-white/75" : "text-navy/70"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            plan.popular ? "text-gold" : "text-teal"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={plan.popular ? "text-white/85" : "text-navy/80"}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <NeoButton
                    href="/enquiry"
                    variant={plan.popular ? "gold" : "neo"}
                    className="w-full"
                  >
                    Choose {plan.name}
                  </NeoButton>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* FAQ */}
      <Section variant="light">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            eyebrow="Questions"
            title="Exam Preparation FAQs"
            align="center"
            className="mb-10"
          />
          <FaqAccordion items={examData.faq} />
        </div>
      </Section>

      <FinalCta {...examData.cta} />
    </>
  );
}
