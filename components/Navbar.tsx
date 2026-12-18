"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import globalData from "@/src/content/global.json";
import { BrandLogo } from "@/components/BrandLogo";
import { NeoButton } from "@/components/NeoButton";
import { useDemoModal } from "@/components/DemoModal";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { openDemoModal } = useDemoModal();

  const links = globalData.navbar.links;
  const primaryLinks = links.slice(0, 5);
  const moreLinks = links.slice(5);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/15 glass-nav bg-navy/95 text-white shadow-lg">
      <div className="container-x flex h-16 items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          href="/"
          className="focus-ring rounded-lg shrink-0"
          aria-label={globalData.site.name}
        >
          <BrandLogo
            logoSrc={globalData.site.logo}
            name={globalData.site.name}
          />
        </Link>

        {/* Zone 2: Primary navigation links (single-line) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/80"
        >
          {primaryLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 focus-ring rounded-t",
                  active
                    ? "text-gold border-gold"
                    : "border-transparent hover:text-white hover:border-white/30",
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {moreLinks.length > 0 && (
            <div
              className="relative"
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-white/80 hover:text-white transition-colors focus-ring rounded"
              >
                More
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-150",
                    moreOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-full pt-2 w-48 z-50">
                  <div className="rounded-2xl bg-navy border border-white/15 p-2 shadow-2xl">
                    {moreLinks.map((item) => {
                      const active = pathname.startsWith(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMoreOpen(false)}
                          className={cn(
                            "block rounded-xl px-3.5 py-2 text-sm whitespace-nowrap transition-colors focus-ring",
                            active
                              ? "bg-gold/15 text-gold font-medium"
                              : "text-white/80 hover:bg-white/10 hover:text-white",
                          )}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Zone 3: Single primary action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <NeoButton href={globalData.navbar.cta.href} variant="gold" size="sm">
              {globalData.navbar.cta.label}
            </NeoButton>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 focus-ring"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-navy px-4 py-5 space-y-4">
          <nav aria-label="Mobile" className="grid grid-cols-2 gap-2">
            {links.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors focus-ring",
                    active
                      ? "bg-gold/15 text-gold"
                      : "text-white/85 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-white/10">
            <NeoButton
              href={globalData.navbar.cta.href}
              variant="gold"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              {globalData.navbar.cta.label}
            </NeoButton>
            <NeoButton
              variant="glass"
              className="w-full"
              onClick={() => {
                setMobileOpen(false);
                openDemoModal();
              }}
            >
              Book a Free Demo
            </NeoButton>
          </div>
        </div>
      )}
    </header>
  );
}
