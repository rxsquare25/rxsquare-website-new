import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import globalData from "@/src/content/global.json";
import homeData from "@/src/content/home.json";
import servicesData from "@/src/content/services.json";
import trainingData from "@/src/content/training.json";
import {
  buildMetadata,
  JsonLd,
  localBusinessJsonLd,
} from "@/src/lib/seo";
import { HomeHero } from "@/components/HomeHero";
import { PlatformShowcase } from "@/components/PlatformShowcase";
import { EcosystemShowcase } from "@/components/EcosystemShowcase";
import { DualPhoneShowcase } from "@/components/DualPhoneShowcase";
import { ProcessScrollStack } from "@/components/ProcessScrollStack";
import { OrbitMetricsShowcase } from "@/components/OrbitMetricsShowcase";
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/Reveal";
import { SmartImage } from "@/components/SmartImage";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(homeData.seo, "/");

export default function HomePage() {
  const localSchema = localBusinessJsonLd({
    name: globalData.site.name,
    url: globalData.site.url,
    phone: globalData.contact.phone,
    email: globalData.contact.email,
    address: globalData.contact.address,
    image: globalData.site.logo,
  });

  const featuredCourses = trainingData.courses.slice(0, 3);

  return (
    <>
      <JsonLd data={localSchema} />

      <HomeHero {...homeData.hero} />

      {/* Minimalist Partner Strip */}
      <div className="border-y border-navy/[0.06] bg-white py-5 overflow-hidden pause-on-hover">
        <div className="flex w-max animate-marquee items-center gap-12 px-6">
          {[...globalData.partners, ...globalData.partners].map((partner, i) => (
            <span
              key={`${partner}-${i}`}
              className="font-display text-sm font-semibold tracking-wide text-navy/45 whitespace-nowrap"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Core Platform Switcher */}
      <Section variant="light">
        <SectionHeader
          eyebrow={homeData.servicesIntro.eyebrow}
          title={homeData.servicesIntro.title}
          subtitle={homeData.servicesIntro.subtitle}
          align="center"
          className="mb-10"
        />
        <Reveal>
          <PlatformShowcase services={servicesData.services} />
        </Reveal>
      </Section>

      {/* Staggered Tech & Insurance Ecosystem Horizon */}
      <EcosystemShowcase />

      {/* Interactive Dual Smartphone Showcase */}
      <DualPhoneShowcase />

      {/* One-by-One Sticky Scroll Stack Pillars */}
      <ProcessScrollStack />

      {/* Floating Warm Orbit Metrics & Bubble Showcase */}
      <OrbitMetricsShowcase />

      {/* Featured Training Programs */}
      <Section variant="mesh">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow={homeData.coursesHighlight.eyebrow}
            title={homeData.coursesHighlight.title}
            subtitle={homeData.coursesHighlight.subtitle}
          />
          <NeoButton
            href={homeData.coursesHighlight.cta.href}
            variant="neo"
            className="self-start md:self-auto"
          >
            {homeData.coursesHighlight.cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NeoButton>
        </div>

        <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <StaggerItem key={course.slug}>
              <GlassCard noPadding className="h-full flex flex-col">
                <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
                  <SmartImage
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-navy/60 tabular-nums">
                      <span>{course.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-blue font-semibold">{course.price}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm text-navy/70 leading-relaxed">
                      {course.tagline}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-navy/10">
                    <Link
                      href={`/training/${course.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-blue transition-colors focus-ring rounded"
                    >
                      View syllabus &amp; batches
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Testimonials */}
      <Section variant="light">
        <SectionHeader
          eyebrow={homeData.testimonials.eyebrow}
          title={homeData.testimonials.title}
          align="center"
        />
        <Reveal className="mt-12">
          <TestimonialCarousel items={homeData.testimonials.items} />
        </Reveal>
      </Section>

      {/* FAQ Preview */}
      <Section variant="mesh">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow={homeData.faq.eyebrow}
              title={homeData.faq.title}
            />
            <div className="mt-6">
              <NeoButton href={homeData.faq.cta.href} variant="neo">
                {homeData.faq.cta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NeoButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={homeData.faq.items} />
          </div>
        </div>
      </Section>

      <FinalCta {...homeData.finalCta} />
    </>
  );
}
