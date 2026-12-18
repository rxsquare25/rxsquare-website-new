import type { Metadata } from "next";
import { Check } from "lucide-react";
import softwareData from "@/src/content/software.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { DynamicIcon } from "@/components/DynamicIcon";
import { SmartImage } from "@/components/SmartImage";
import { StaggerGrid, StaggerItem } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(
  softwareData.seo,
  "/software-development",
);

export default function SoftwareDevelopmentPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Software Development", path: "/software-development" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Software Development", path: "/software-development" },
        ])}
      />

      <PageHero
        eyebrow={softwareData.hero.eyebrow}
        title={softwareData.hero.title}
        subtitle={softwareData.hero.subtitle}
        image={softwareData.hero.image}
        imageAlt={softwareData.hero.imageAlt}
        breadcrumbs={crumbs}
      />

      {/* Offerings */}
      <Section variant="mesh">
        <SectionHeader
          eyebrow={softwareData.offerings.eyebrow}
          title={softwareData.offerings.title}
          subtitle={softwareData.offerings.subtitle}
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {softwareData.offerings.items.map((item) => (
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

      {/* Tech Stack */}
      <Section variant="dark">
        <SectionHeader
          eyebrow={softwareData.techStack.eyebrow}
          title={softwareData.techStack.title}
          dark
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {softwareData.techStack.groups.map((group) => (
            <StaggerItem key={group.title}>
              <GlassCard variant="dark" className="h-full">
                <h3 className="font-display text-lg font-bold text-gold mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-2.5 text-sm text-white/80">
                  {group.items.map((tech) => (
                    <li key={tech} className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-gold shrink-0"
                        aria-hidden="true"
                      />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Delivery Process */}
      <Section variant="light">
        <SectionHeader
          eyebrow={softwareData.process.eyebrow}
          title={softwareData.process.title}
          align="center"
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {softwareData.process.steps.map((step) => (
            <StaggerItem key={step.step}>
              <GlassCard className="h-full">
                <span className="font-display text-2xl font-bold text-gold tabular-nums">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-navy/70 leading-relaxed">
                  {step.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Case Studies */}
      <Section variant="muted">
        <SectionHeader
          eyebrow={softwareData.caseStudies.eyebrow}
          title={softwareData.caseStudies.title}
        />

        <StaggerGrid className="mt-12 grid gap-8 lg:grid-cols-3">
          {softwareData.caseStudies.items.map((cs) => (
            <StaggerItem key={cs.title}>
              <GlassCard noPadding className="h-full flex flex-col">
                <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
                  <SmartImage
                    src={cs.image}
                    alt={`${cs.client} — ${cs.title}`}
                    className="h-full w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      {cs.client}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-navy">
                      {cs.title}
                    </h3>

                    <dl className="mt-4 space-y-3 text-sm">
                      <div>
                        <dt className="font-semibold text-navy">Challenge</dt>
                        <dd className="text-navy/70 mt-0.5">{cs.challenge}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-navy">Solution</dt>
                        <dd className="text-navy/70 mt-0.5">{cs.solution}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-4 border-t border-navy/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy/50">
                      Outcome
                    </p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      {cs.result}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Pricing Models */}
      <Section variant="light">
        <SectionHeader
          eyebrow={softwareData.pricing.eyebrow}
          title={softwareData.pricing.title}
          subtitle={softwareData.pricing.subtitle}
          align="center"
        />

        <StaggerGrid className="mt-12 grid gap-8 lg:grid-cols-3 items-stretch">
          {softwareData.pricing.plans.map((plan) => (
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

                  <div
                    className={`mt-4 font-display text-3xl font-bold tabular-nums ${
                      plan.popular ? "text-gold" : "text-navy"
                    }`}
                  >
                    {plan.price}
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
                    Request {plan.name} Quote
                  </NeoButton>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      <FinalCta {...softwareData.cta} />
    </>
  );
}
