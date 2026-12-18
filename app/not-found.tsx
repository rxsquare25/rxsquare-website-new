import { ArrowLeft, Compass } from "lucide-react";
import { NeoButton } from "@/components/NeoButton";
import { GlassCard } from "@/components/GlassCard";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-mesh-dark text-white py-24 md:py-32">
      <div
        aria-hidden="true"
        className="blob absolute -top-24 left-1/4 h-72 w-72 bg-gold/20"
      />
      <div className="container-x relative z-10 max-w-2xl mx-auto text-center">
        <GlassCard variant="dark" hover={false} className="p-8 sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold mb-6">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-teal tabular-nums">
            Error 404
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Page not found
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
            The page you&apos;re looking for may have moved or doesn&apos;t exist. Head back home or explore our training and software services.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <NeoButton href="/" variant="gold">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </NeoButton>
            <NeoButton href="/services" variant="glass">
              Explore Services
            </NeoButton>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
