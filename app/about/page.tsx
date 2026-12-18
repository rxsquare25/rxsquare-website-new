import type { Metadata } from "next";
import { Award } from "lucide-react";
import aboutData from "@/src/content/about.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { Counter } from "@/components/Counter";
import { DynamicIcon } from "@/components/DynamicIcon";
import { SmartImage } from "@/components/SmartImage";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(aboutData.seo, "/about");

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <PageHero
        eyebrow={aboutData.hero.eyebrow}
        title={aboutData.hero.title}
        subtitle={aboutData.hero.subtitle}
        image={aboutData.hero.image}
        imageAlt={aboutData.hero.imageAlt}
        breadcrumbs={crumbs}
      />

      {/* Story + Mission/Vision */}
      <Section variant="light">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl font-bold text-navy">
              {aboutData.story.title}
            </h2>
            {aboutData.story.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base text-navy/75 leading-relaxed">
                {p}
              </p>
            ))}
          </Reveal>

          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.08}>
              <GlassCard className="bg-mesh">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-2">
                  Purpose
                </p>
                <h3 className="font-display text-xl font-bold text-navy">
                  {aboutData.missionVision.mission.title}
                </h3>
                <p className="mt-3 text-sm text-navy/75 leading-relaxed">
                  {aboutData.missionVision.mission.text}
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.14}>
              <GlassCard variant="dark">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold mb-2">
                  Direction
                </p>
                <h3 className="font-display text-xl font-bold text-white">
                  {aboutData.missionVision.vision.title}
                </h3>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">
                  {aboutData.missionVision.vision.text}
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* 5-Year Timeline */}
      <Section variant="muted">
        <SectionHeader
          eyebrow={aboutData.timeline.eyebrow}
          title={aboutData.timeline.title}
        />

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-5">
          {aboutData.timeline.items.map((item) => (
            <StaggerItem key={item.year}>
              <GlassCard className="h-full">
                <span className="font-display text-2xl font-bold text-gold tabular-nums">
                  {item.year}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-navy/70 leading-relaxed">
                  {item.text}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Team Grid */}
      <Section variant="light">
        <SectionHeader
          eyebrow={aboutData.team.eyebrow}
          title={aboutData.team.title}
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutData.team.members.map((member) => (
            <StaggerItem key={member.name}>
              <GlassCard className="h-full flex flex-col">
                {member.image ? (
                  <div className="h-44 w-full rounded-xl overflow-hidden mb-5">
                    <SmartImage
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full"
                    />
                  </div>
                ) : (
                  <div className="h-20 w-20 rounded-2xl bg-mesh-dark text-gold font-display text-2xl font-bold flex items-center justify-center mb-5 border border-gold/25 shadow-md">
                    {getInitials(member.name)}
                  </div>
                )}
                <h3 className="font-display text-lg font-bold text-navy">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-teal mt-1">
                  {member.role}
                </p>
                <p className="mt-3 text-sm text-navy/70 leading-relaxed">
                  {member.bio}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Values */}
      <Section variant="mesh">
        <SectionHeader
          eyebrow={aboutData.values.eyebrow}
          title={aboutData.values.title}
        />

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutData.values.items.map((val) => (
            <StaggerItem key={val.title}>
              <GlassCard className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold mb-4">
                  <DynamicIcon name={val.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm text-navy/70 leading-relaxed">
                  {val.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      {/* Achievements */}
      <Section variant="dark">
        <SectionHeader
          eyebrow={aboutData.achievements.eyebrow}
          title={aboutData.achievements.title}
          dark
        />

        <StaggerGrid className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutData.achievements.stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <GlassCard variant="dark" className="text-center h-full">
                <div className="font-display text-3xl sm:text-4xl font-bold text-gold">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-white/75">{stat.label}</p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal className="mt-10">
          <div className="grid gap-4 md:grid-cols-3">
            {aboutData.achievements.highlights.map((h) => (
              <GlassCard variant="dark" key={h} className="flex items-start gap-3">
                <Award className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-white/85 leading-relaxed">{h}</p>
              </GlassCard>
            ))}
          </div>
        </Reveal>
      </Section>

      <FinalCta {...aboutData.cta} />
    </>
  );
}
