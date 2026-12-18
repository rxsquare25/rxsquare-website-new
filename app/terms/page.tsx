import type { Metadata } from "next";
import termsData from "@/src/content/terms.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";

export const metadata: Metadata = buildMetadata(termsData.seo, "/terms");

export default function TermsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms" },
        ])}
      />

      <PageHero
        eyebrow={termsData.hero.eyebrow}
        title={termsData.hero.title}
        subtitle={termsData.hero.subtitle}
        breadcrumbs={crumbs}
      />

      <Section variant="light">
        <div className="max-w-3xl mx-auto space-y-6">
          {termsData.sections.map((sec) => (
            <GlassCard key={sec.heading} hover={false}>
              <h2 className="font-display text-xl font-bold text-navy">
                {sec.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-navy/75 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>
    </>
  );
}
