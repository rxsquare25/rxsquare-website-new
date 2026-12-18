import { ArrowRight, BookOpenCheck, Cloud, Code2, Cpu, Database, FileSpreadsheet, Globe, Layers, Lock, MessageSquare, PhoneCall, ShieldCheck, Smartphone, Users, Wallet } from "lucide-react";
import { NeoButton } from "@/components/NeoButton";
import { Reveal } from "@/components/Reveal";

interface StackTile {
  name: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: "gold" | "blue" | "navy";
}

interface StackColumn {
  offsetClass: string;
  items: StackTile[];
}

const COLUMNS: StackColumn[] = [
  {
    offsetClass: "lg:mt-8",
    items: [
      { name: "Next.js & React", subtitle: "Web Portals", icon: Globe, tone: "navy" },
      { name: "WhatsApp API", subtitle: "Renewal Alerts", icon: MessageSquare, tone: "blue" },
    ],
  },
  {
    offsetClass: "lg:-mt-4",
    items: [
      { name: "IC-38 Engine", subtitle: "IRDAI Syllabi", icon: BookOpenCheck, tone: "gold" },
      { name: "Policy CRM", subtitle: "Lead Pipelines", icon: Users, tone: "blue" },
    ],
  },
  {
    offsetClass: "lg:mt-6",
    items: [
      { name: "Claims Suite", subtitle: "Fast Settlements", icon: ShieldCheck, tone: "blue" },
      { name: "Commission Calc", subtitle: "Payout Rules", icon: Wallet, tone: "gold" },
    ],
  },
  {
    offsetClass: "lg:mt-14",
    items: [
      { name: "POSP Training", subtitle: "Live Batches", icon: PhoneCall, tone: "navy" },
    ],
  },
  {
    offsetClass: "lg:mt-4",
    items: [
      { name: "Mobile SDK", subtitle: "iOS & Android", icon: Smartphone, tone: "blue" },
      { name: "Analytics Core", subtitle: "Pass Metrics", icon: FileSpreadsheet, tone: "navy" },
    ],
  },
  {
    offsetClass: "lg:mt-14",
    items: [
      { name: "Cloud Vault", subtitle: "Document Store", icon: Cloud, tone: "gold" },
    ],
  },
  {
    offsetClass: "lg:mt-4",
    items: [
      { name: "PostgreSQL", subtitle: "Audit Ledger", icon: Database, tone: "navy" },
      { name: "REST & Webhooks", subtitle: "Insurer Sync", icon: Code2, tone: "blue" },
    ],
  },
  {
    offsetClass: "lg:-mt-4",
    items: [
      { name: "Exam Analytics", subtitle: "AI Scoring", icon: Cpu, tone: "gold" },
      { name: "SSO Security", subtitle: "Role Access", icon: Lock, tone: "navy" },
    ],
  },
  {
    offsetClass: "lg:mt-8",
    items: [
      { name: "Batch Portal", subtitle: "Corporate LMS", icon: Layers, tone: "blue" },
      { name: "UPI & Billing", subtitle: "Premium Pay", icon: Wallet, tone: "gold" },
    ],
  },
];

function toneClasses(tone: StackTile["tone"]) {
  if (tone === "gold") return "bg-gold/15 text-gold-ink";
  if (tone === "blue") return "bg-blue/10 text-blue";
  return "bg-navy/10 text-navy";
}

export function EcosystemShowcase() {
  return (
    <section className="relative overflow-hidden">
      {/* Upper soft warm-cream canvas + Lower pure white split (straddled by floating tiles) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[58%] bg-mesh"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[42%] bg-white"
      />

      <div className="container-x relative z-10 pt-14 md:pt-20 pb-8 md:pb-12">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-semibold tracking-wider uppercase text-gold-ink mb-3">
              Unified Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy text-balance">
              Built to connect every tool your insurance team runs on
            </h2>
            <p className="mt-4 text-base sm:text-lg text-navy/70 leading-relaxed">
              From IC-38 exam portals and corporate training LMS to policy CRMs, WhatsApp notifications, and payment gateways — everything works together seamlessly.
            </p>
            <div className="mt-7 flex justify-center">
              <NeoButton href="/software-development" variant="gold">
                Explore Software Stack
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </NeoButton>
            </div>
          </div>
        </Reveal>

        {/* Staggered Floating Tile Horizon Grid */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-4 items-start">
          {COLUMNS.map((col, colIdx) => (
            <div
              key={colIdx}
              className={`flex flex-col gap-4 ${col.offsetClass}`}
            >
              {col.items.map((tile) => {
                const Icon = tile.icon;
                return (
                  <div
                    key={tile.name}
                    className="group rounded-2xl bg-white border border-navy/[0.07] p-4 text-center shadow-[0_12px_30px_rgb(var(--brand-secondary)/0.07)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgb(var(--brand-secondary)/0.11)] hover:border-gold/55"
                  >
                    <div
                      className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${toneClasses(tile.tone)}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-display text-xs sm:text-sm font-bold text-navy leading-tight">
                      {tile.name}
                    </p>
                    <p className="mt-1 text-[11px] text-navy/55">
                      {tile.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
