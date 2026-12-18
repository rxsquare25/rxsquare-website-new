import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { DynamicIcon } from "@/components/DynamicIcon";
import { Counter } from "@/components/Counter";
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

      {/* Partner Marquee */}
      <div className="border-b border-navy/10 bg-white py-5 overflow-hidden pause-on-hover">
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

      {/* Stats Strip */}
      <Section variant="light" className="py-12 md:py-16 border-b border-navy/10">
        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {homeData.stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <GlassCard className="text-center h-full">
                <div className="font-display text-3xl sm:text-4xl font-bold text-navy">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium text-navy/65">
                  {stat.label}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Services Overview */}
      <Section variant="mesh">
        <SectionHeader
          eyebrow={homeData.servicesIntro.eyebrow}
          title={homeData.servicesIntro.title}
          subtitle={homeData.servicesIntro.subtitle}
        />

        <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
          {servicesData.services.map((service, idx) => (
            <StaggerItem key={service.title}>
              <GlassCard className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
                      <DynamicIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <span className="font-display text-sm font-semibold text-navy/40 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-navy/70 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-sm text-navy/80"
                      >
                        <Check
                          className="h-4 w-4 text-teal shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-navy/10">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal transition-colors focus-ring rounded"
                  >
                    Explore {service.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Why Choose Us */}
      <Section variant="light">
        <SectionHeader
          eyebrow={homeData.whyChoose.eyebrow}
          title={homeData.whyChoose.title}
          subtitle={homeData.whyChoose.subtitle}
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeData.whyChoose.items.map((item) => (
            <StaggerItem key={item.title}>
              <GlassCard className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/15 text-teal mb-4">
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

      {/* Process Steps */}
      <Section variant="muted">
        <SectionHeader
          eyebrow={homeData.process.eyebrow}
          title={homeData.process.title}
          subtitle={homeData.process.subtitle}
          align="center"
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeData.process.steps.map((step) => (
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

      {/* Featured Courses */}
      <Section variant="light">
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
                      <span className="text-teal font-semibold">{course.price}</span>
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
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal transition-colors focus-ring rounded"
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

      {/* Software Showcase */}
      <Section variant="dark">
        <div
          aria-hidden="true"
          className="blob absolute -top-20 left-1/4 h-72 w-72 bg-gold/15"
        />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow={homeData.softwareShowcase.eyebrow}
            title={homeData.softwareShowcase.title}
            subtitle={homeData.softwareShowcase.subtitle}
            dark
          />
          <NeoButton
            href={homeData.softwareShowcase.cta.href}
            variant="gold"
            className="self-start md:self-auto"
          >
            {homeData.softwareShowcase.cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NeoButton>
        </div>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeData.softwareShowcase.items.map((item) => (
            <StaggerItem key={item.title}>
              <GlassCard variant="dark" className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold mb-4">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Testimonials */}
      <Section variant="mesh">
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
      <Section variant="light">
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
