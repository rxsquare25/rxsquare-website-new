import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Check } from "lucide-react";
import trainingData from "@/src/content/training.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { DynamicIcon } from "@/components/DynamicIcon";
import { SmartImage } from "@/components/SmartImage";
import { StaggerGrid, StaggerItem } from "@/components/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(trainingData.seo, "/training");

export default function TrainingPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Insurance Training", path: "/training" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Insurance Training", path: "/training" },
        ])}
      />

      <PageHero
        eyebrow={trainingData.hero.eyebrow}
        title={trainingData.hero.title}
        subtitle={trainingData.hero.subtitle}
        image={trainingData.hero.image}
        imageAlt={trainingData.hero.imageAlt}
        breadcrumbs={crumbs}
      />

      <Section variant="mesh">
        <SectionHeader
          title={trainingData.intro.title}
          subtitle={trainingData.intro.subtitle}
        />

        <StaggerGrid className="mt-12 grid gap-8 lg:grid-cols-2">
          {trainingData.courses.map((course) => (
            <StaggerItem key={course.slug}>
              <GlassCard noPadding className="h-full flex flex-col">
                <div className="relative h-52 w-full overflow-hidden rounded-t-2xl">
                  <SmartImage
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-navy/65 tabular-nums">
                      <span>{course.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.mode}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold text-teal">{course.price}</span>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold text-navy">
                      {course.title}
                    </h2>
                    <p className="mt-2 text-sm text-navy/75 leading-relaxed">
                      {course.description}
                    </p>

                    <div className="mt-5 space-y-2">
                      {course.highlights.slice(0, 3).map((hl) => (
                        <div
                          key={hl}
                          className="flex items-start gap-2 text-sm text-navy/80"
                        >
                          <Check
                            className="h-4 w-4 text-teal shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-start gap-2 text-xs text-navy/65">
                      <CalendarDays
                        className="h-4 w-4 text-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{course.batchDates.join(" · ")}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-navy/10 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/training/${course.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal transition-colors focus-ring rounded"
                    >
                      Full syllabus &amp; details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <NeoButton href="/enquiry" variant="gold" size="sm">
                      Enquire Now
                    </NeoButton>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Why Train With Us */}
      <Section variant="light">
        <SectionHeader
          eyebrow={trainingData.whyTrain.eyebrow}
          title={trainingData.whyTrain.title}
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainingData.whyTrain.items.map((item) => (
            <StaggerItem key={item.title}>
              <GlassCard className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold mb-4">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-navy/70 leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* FAQ */}
      <Section variant="muted">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            eyebrow="Questions"
            title="Training FAQs"
            align="center"
            className="mb-10"
          />
          <FaqAccordion items={trainingData.faq} />
        </div>
      </Section>

      <FinalCta {...trainingData.cta} />
    </>
  );
}
