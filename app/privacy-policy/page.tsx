import type { Metadata } from "next";
import privacyData from "@/src/content/privacy.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";

export const metadata: Metadata = buildMetadata(
  privacyData.seo,
  "/privacy-policy",
);

export default function PrivacyPolicyPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <PageHero
        eyebrow={privacyData.hero.eyebrow}
        title={privacyData.hero.title}
        subtitle={privacyData.hero.subtitle}
        breadcrumbs={crumbs}
      />

      <Section variant="light">
        <div className="max-w-3xl mx-auto space-y-6">
          {privacyData.sections.map((sec) => (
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
