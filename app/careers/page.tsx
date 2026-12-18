import type { Metadata } from "next";
import careersData from "@/src/content/careers.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { DynamicIcon } from "@/components/DynamicIcon";
import { StaggerGrid, StaggerItem } from "@/components/Reveal";
import { CareersClient } from "@/components/CareersClient";

export const metadata: Metadata = buildMetadata(careersData.seo, "/careers");

export default function CareersPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <PageHero
        eyebrow={careersData.hero.eyebrow}
        title={careersData.hero.title}
        subtitle={careersData.hero.subtitle}
        image={careersData.hero.image}
        imageAlt={careersData.hero.imageAlt}
        breadcrumbs={crumbs}
      />

      {/* Perks */}
      <Section variant="light" className="border-b border-navy/10">
        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {careersData.perks.map((perk) => (
            <StaggerItem key={perk.title}>
              <GlassCard className="h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold mb-4">
                  <DynamicIcon name={perk.icon} className="h-5 w-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-navy">
                  {perk.title}
                </h2>
                <p className="mt-2 text-sm text-navy/70 leading-relaxed">
                  {perk.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      <Section variant="mesh">
        <CareersClient
          departments={careersData.filters.departments}
          types={careersData.filters.types}
          jobs={careersData.jobs}
          applicationNote={careersData.applicationNote}
        />
      </Section>
    </>
  );
}
