import type { Metadata } from "next";
import { Clock } from "lucide-react";
import globalData from "@/src/content/global.json";
import contactData from "@/src/content/contact.json";
import { breadcrumbJsonLd, buildMetadata, JsonLd } from "@/src/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { GlassCard } from "@/components/GlassCard";
import { DynamicIcon } from "@/components/DynamicIcon";
import { DemoTriggerButton } from "@/components/DemoTriggerButton";
import { ContactFormClient } from "@/components/ContactFormClient";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = buildMetadata(contactData.seo, "/contact");

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        eyebrow={contactData.hero.eyebrow}
        title={contactData.hero.title}
        subtitle={contactData.hero.subtitle}
        image={contactData.hero.image}
        imageAlt={contactData.hero.imageAlt}
        breadcrumbs={crumbs}
      >
        <DemoTriggerButton
          label="Book a Free Demo"
          variant="blue"
          size="lg"
        />
      </PageHero>

      {/* Contact Channels */}
      <Section variant="light" className="py-12 md:py-16 border-b border-navy/10">
        <div className="grid gap-6 md:grid-cols-3">
          {contactData.channels.map((ch) => (
            <GlassCard key={ch.title}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold mb-4">
                <DynamicIcon name={ch.icon} className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                {ch.title}
              </p>
              <a
                href={ch.href}
                target={ch.href.startsWith("http") ? "_blank" : undefined}
                rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="mt-1.5 block font-display text-lg font-bold text-navy hover:text-teal transition-colors focus-ring rounded"
              >
                {ch.value}
              </a>
              {ch.icon === "Phone" && globalData.contact.secondaryPhone && (
                <a
                  href={globalData.contact.secondaryPhoneHref}
                  className="mt-0.5 block font-display text-base font-semibold text-navy/85 hover:text-teal transition-colors focus-ring rounded tabular-nums"
                >
                  {globalData.contact.secondaryPhone}
                </a>
              )}
              {ch.icon === "Mail" && globalData.contact.secondaryEmail && (
                <a
                  href={`mailto:${globalData.contact.secondaryEmail}`}
                  className="mt-0.5 block font-display text-base font-semibold text-navy/85 hover:text-teal transition-colors focus-ring rounded"
                >
                  {globalData.contact.secondaryEmail}
                </a>
              )}
              <p className="mt-1.5 text-sm text-navy/65">{ch.note}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* Contact Form + Map & Hours */}
      <Section variant="mesh">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <GlassCard hover={false} className="p-6 sm:p-8">
              <ContactFormClient {...contactData.form} />
            </GlassCard>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <GlassCard variant="dark">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Working Hours
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    {globalData.contact.hours}
                  </p>
                  <p className="mt-3 text-xs text-white/60 leading-relaxed">
                    {globalData.contact.address}
                  </p>
                </div>
              </div>
            </GlassCard>

            <div className="rounded-2xl overflow-hidden border border-navy/15 shadow-lg bg-white h-80">
              <iframe
                title="RX Square Chennai Office Location"
                src={globalData.contact.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Preview */}
      <Section variant="light">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            eyebrow="Visiting & Reaching Us"
            title="Common contact questions"
            align="center"
            className="mb-10"
          />
          <FaqAccordion items={contactData.faqPreview} />
        </div>
      </Section>
    </>
  );
}
