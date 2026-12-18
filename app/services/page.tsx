import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import servicesData from "@/src/content/services.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { DynamicIcon } from "@/components/DynamicIcon";
import { StaggerGrid, StaggerItem } from "@/components/Reveal";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(servicesData.seo, "/services");

export default function ServicesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />

      <PageHero
        eyebrow={servicesData.hero.eyebrow}
        title={servicesData.hero.title}
        subtitle={servicesData.hero.subtitle}
        image={servicesData.hero.image}
        imageAlt={servicesData.hero.imageAlt}
        breadcrumbs={crumbs}
      />

      <Section variant="mesh">
        <StaggerGrid className="grid gap-8 lg:grid-cols-3">
          {servicesData.services.map((service, idx) => (
            <StaggerItem key={service.title}>
              <GlassCard className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-navy text-gold p-3">
                      <DynamicIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <span className="font-display text-sm font-semibold text-navy/40 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-navy/75 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-navy/85"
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

                <div className="mt-8 pt-6 border-t border-navy/10">
                  <NeoButton href={service.href} variant="gold" className="w-full">
                    Explore {service.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </NeoButton>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Section>

      <Section variant="light">
        <SectionHeader
          eyebrow={servicesData.approach.eyebrow}
          title={servicesData.approach.title}
          subtitle={servicesData.approach.subtitle}
        />

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-3">
          {servicesData.approach.items.map((item) => (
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

      <FinalCta {...servicesData.cta} />
    </>
  );
}
