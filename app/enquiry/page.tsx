import type { Metadata } from "next";
import { Check } from "lucide-react";
import enquiryData from "@/src/content/enquiry.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { EnquiryWizardClient } from "@/components/EnquiryWizardClient";

export const metadata: Metadata = buildMetadata(enquiryData.seo, "/enquiry");

export default function EnquiryPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Get a Quote", path: "/enquiry" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Get a Quote", path: "/enquiry" },
        ])}
      />

      <PageHero
        eyebrow={enquiryData.hero.eyebrow}
        title={enquiryData.hero.title}
        subtitle={enquiryData.hero.subtitle}
        breadcrumbs={crumbs}
      />

      <Section variant="mesh">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8">
            <EnquiryWizardClient
              steps={enquiryData.steps}
              serviceOptions={enquiryData.serviceOptions}
              budgetOptions={enquiryData.budgetOptions}
              timelineOptions={enquiryData.timelineOptions}
              successTitle={enquiryData.successTitle}
              successText={enquiryData.successText}
            />
          </div>

          <aside className="lg:col-span-4">
            <GlassCard variant="dark">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-2">
                Our Process
              </p>
              <h2 className="font-display text-xl font-bold text-white mb-5">
                {enquiryData.sidePanel.title}
              </h2>
              <ul className="space-y-4 text-sm text-white/80">
                {enquiryData.sidePanel.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="h-4 w-4 text-gold shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </aside>
        </div>
      </Section>
    </>
  );
}
