import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  GraduationCap,
  Monitor,
} from "lucide-react";
import Link from "next/link";
import globalData from "@/src/content/global.json";
import trainingData from "@/src/content/training.json";
import {
  breadcrumbJsonLd,
  buildMetadata,
  courseJsonLd,
  JsonLd,
  SITE_URL,
} from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { DemoTriggerButton } from "@/components/DemoTriggerButton";
import { FinalCta } from "@/components/FinalCta";

export function generateStaticParams() {
  return trainingData.courses.map((course) => ({
    slug: course.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const course = trainingData.courses.find((c) => c.slug === params.slug);
  if (!course) {
    return { title: "Course Not Found | RX Square" };
  }
  return buildMetadata(
    {
      title: `${course.title} | RX Square Training`,
      description: course.description,
      keywords: [course.title, "RX Square training", "IC-38", "IRDAI", "POSP"],
      ogImage: course.image,
      canonical: `${SITE_URL}/training/${course.slug}`,
    },
    `/training/${course.slug}`,
  );
}

export default function CourseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const course = trainingData.courses.find((c) => c.slug === params.slug);
  if (!course) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Training", path: "/training" },
    { name: course.title, path: `/training/${course.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Training", path: "/training" },
          { name: course.title, path: `/training/${course.slug}` },
        ])}
      />
      <JsonLd
        data={courseJsonLd({
          title: course.title,
          description: course.description,
          provider: globalData.site.name,
          url: `${SITE_URL}/training/${course.slug}`,
        })}
      />

      <PageHero
        eyebrow={`${course.level} · ${course.price}`}
        title={course.title}
        subtitle={course.tagline}
        image={course.image}
        imageAlt={course.title}
        breadcrumbs={crumbs}
      >
        <div className="flex flex-wrap items-center gap-4">
          <NeoButton href="/enquiry" variant="gold" size="lg">
            Enroll / Enquire
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NeoButton>
          <DemoTriggerButton
            label="Book a Free Demo"
            interest={course.title}
            variant="glass"
            size="lg"
          />
        </div>
      </PageHero>

      <Section variant="mesh">
        <div className="mb-8">
          <Link
            href="/training"
            className="inline-flex items-center gap-2 text-sm font-medium text-navy/70 hover:text-navy transition-colors focus-ring rounded"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All training programs
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Main Syllabus & Outcomes */}
          <div className="lg:col-span-8 space-y-8">
            <GlassCard>
              <h2 className="font-display text-2xl font-bold text-navy">
                Course Overview
              </h2>
              <p className="mt-3 text-base text-navy/75 leading-relaxed">
                {course.description}
              </p>
            </GlassCard>

            <GlassCard>
              <h2 className="font-display text-2xl font-bold text-navy mb-5">
                Syllabus Breakdown
              </h2>
              <ol className="space-y-3.5">
                {course.syllabus.map((topic, idx) => (
                  <li key={topic} className="flex items-start gap-3.5">
                    <span className="font-display text-sm font-bold text-gold bg-navy rounded-lg h-7 w-7 flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-navy/85 pt-0.5">
                      {topic}
                    </span>
                  </li>
                ))}
              </ol>
            </GlassCard>

            <GlassCard>
              <h2 className="font-display text-2xl font-bold text-navy mb-5">
                What You Will Achieve
              </h2>
              <ul className="space-y-3">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <Check
                      className="h-5 w-5 text-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-base text-navy/80">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <GlassCard variant="dark">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-2">
                Program Details
              </p>
              <div className="font-display text-3xl font-bold text-gold tabular-nums">
                {course.price}
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-white/55 text-xs">Duration</dt>
                    <dd className="font-medium text-white tabular-nums">{course.duration}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Monitor className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-white/55 text-xs">Delivery Mode</dt>
                    <dd className="font-medium text-white">{course.mode}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-white/55 text-xs">Level</dt>
                    <dd className="font-medium text-white">{course.level}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarDays className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-white/55 text-xs">Upcoming Batches</dt>
                    <dd className="font-medium text-white space-y-1 mt-0.5">
                      {course.batchDates.map((d) => (
                        <div key={d}>{d}</div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 space-y-3">
                <NeoButton href="/enquiry" variant="gold" className="w-full">
                  Reserve Your Seat
                </NeoButton>
                <DemoTriggerButton
                  label="Book Free Demo"
                  interest={course.title}
                  variant="glass"
                  size="md"
                  className="w-full"
                />
              </div>
            </GlassCard>

            <GlassCard>
              <h3 className="font-display text-lg font-bold text-navy mb-4">
                Included Highlights
              </h3>
              <ul className="space-y-2.5 text-sm text-navy/80">
                {course.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <Check
                      className="h-4 w-4 text-teal shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </aside>
        </div>
      </Section>

      <FinalCta {...trainingData.cta} />
    </>
  );
}
