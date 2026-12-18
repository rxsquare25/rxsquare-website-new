import type { Metadata } from "next";
import faqData from "@/src/content/faq.json";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  JsonLd,
} from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";

export const metadata: Metadata = buildMetadata(faqData.seo, "/faq");

export default function FaqPage() {
  const allItems = faqData.categories.flatMap((c) => c.items);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <JsonLd data={faqJsonLd(allItems)} />

      <PageHero
        eyebrow={faqData.hero.eyebrow}
        title={faqData.hero.title}
        subtitle={faqData.hero.subtitle}
        breadcrumbs={crumbs}
      />

      <Section variant="mesh">
        <div className="max-w-3xl mx-auto space-y-12">
          {faqData.categories.map((cat) => (
            <div key={cat.title}>
              <h2 className="font-display text-2xl font-bold text-navy mb-5">
                {cat.title}
              </h2>
              <FaqAccordion items={cat.items} />
            </div>
          ))}
        </div>
      </Section>

      <FinalCta {...faqData.cta} />
    </>
  );
}
