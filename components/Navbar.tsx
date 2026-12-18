"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpenCheck,
  Briefcase,
  ChevronDown,
  FileText,
  FolderKanban,
  Menu,
  PhoneCall,
  X,
} from "lucide-react";
import globalData from "@/src/content/global.json";
import { BrandLogo } from "@/components/BrandLogo";
import { NeoButton } from "@/components/NeoButton";
import { useDemoModal } from "@/components/DemoModal";
import { cn } from "@/lib/utils";

const MORE_META: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; hint: string }
> = {
  "/exam-preparation": {
    icon: BookOpenCheck,
    hint: "Mock tests & 10,000+ Q-bank",
  },
  "/projects": {
    icon: FolderKanban,
    hint: "50+ delivered case studies",
  },
  "/blog": {
    icon: FileText,
    hint: "Insurance & tech insights",
  },
  "/careers": {
    icon: Briefcase,
    hint: "Join our Chennai team",
  },
  "/contact": {
    icon: PhoneCall,
    hint: "Visit, call or book a demo",
  },
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { openDemoModal } = useDemoModal();

  const links = globalData.navbar.links;
  const primaryLinks = links.slice(0, 5);
  const moreLinks = links.slice(5);
  const isMoreActive = moreLinks.some((item) => pathname.startsWith(item.href));

  useEffect(() => {
    setMoreOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 pb-1 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-6xl rounded-full glass-nav border border-navy/[0.08] px-5 sm:px-7 h-16 flex items-center justify-between gap-8 shadow-[0_10px_34px_rgb(var(--brand-secondary)/0.07)] text-navy">
        {/* Zone 1: Brand logo cleanly set on crisp white pill bar */}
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
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-navy/80"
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
                  "whitespace-nowrap shrink-0 py-1.5 transition-colors border-b-2 focus-ring rounded-t",
                  active
                    ? "text-gold-ink border-gold font-semibold"
                    : "border-transparent hover:text-navy hover:border-gold/50",
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {moreLinks.length > 0 && (
            <div
              ref={moreRef}
              className="relative"
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                onMouseEnter={() => setMoreOpen(true)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-ring rounded-t",
                  isMoreActive || moreOpen
                    ? "text-gold-ink border-gold font-semibold"
                    : "border-transparent text-navy/80 hover:text-navy",
                )}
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

              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    role="menu"
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 z-50"
                  >
                    <div className="rounded-2xl bg-white border border-navy/10 p-2 shadow-[0_20px_50px_rgb(var(--brand-secondary)/0.14)] space-y-1">
                      {moreLinks.map((item) => {
                        const active = pathname.startsWith(item.href);
                        const meta = MORE_META[item.href];
                        const Icon = meta?.icon ?? ArrowUpRight;

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setMoreOpen(false)}
                            className={cn(
                              "group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors focus-ring",
                              active
                                ? "bg-gold/15 text-navy"
                                : "text-navy/85 hover:bg-gold/10 hover:text-navy",
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg shrink-0 transition-colors",
                                active
                                  ? "bg-gold text-navy"
                                  : "bg-gold/15 text-gold-ink group-hover:bg-gold group-hover:text-navy",
                              )}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold leading-tight">
                                {item.label}
                              </span>
                              {meta?.hint && (
                                <span className="block text-xs text-navy/55 mt-0.5 truncate">
                                  {meta.hint}
                                </span>
                              )}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </nav>

        {/* Zone 3: Single primary gold pill action + Mobile toggle */}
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
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy hover:bg-gold/10 focus-ring"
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
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto lg:hidden mx-auto max-w-6xl mt-2 rounded-3xl border border-navy/10 bg-white px-5 py-5 space-y-4 shadow-2xl"
          >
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
                        ? "bg-gold/15 text-navy font-semibold"
                        : "text-navy/80 hover:bg-navy/5 hover:text-navy",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-navy/10">
              <NeoButton
                href={globalData.navbar.cta.href}
                variant="gold"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                {globalData.navbar.cta.label}
              </NeoButton>
              <NeoButton
                variant="outline"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  openDemoModal();
                }}
              >
                Book a Free Demo
              </NeoButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
