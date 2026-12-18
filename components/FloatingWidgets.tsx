"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  MessageCircle,
  Palette,
  Phone,
  RotateCcw,
  X,
} from "lucide-react";
import globalData from "@/src/content/global.json";
import {
  applyTheme,
  defaultTheme,
  loadTheme,
  type ThemeColors,
} from "@/src/config/theme";

export function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [colors, setColors] = useState<ThemeColors>(defaultTheme);

  useEffect(() => {
    setColors(loadTheme());
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const updateColor = (key: keyof ThemeColors, value: string) => {
    const next = { ...colors, [key]: value };
    setColors(next);
    applyTheme(next);
  };

  const resetTheme = () => {
    setColors(defaultTheme);
    applyTheme(defaultTheme);
  };

  const whatsappUrl = `${globalData.contact.whatsapp}?text=${encodeURIComponent(
    globalData.contact.whatsappMessage,
  )}`;

  return (
    <>
      {/* Desktop Floating Theme Customizer (bottom-left) */}
      <div className="fixed bottom-5 left-5 z-40 hidden md:block">
        {themeOpen ? (
          <div className="w-64 rounded-2xl bg-white border border-navy/15 p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-navy">
                Theme Colors
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetTheme}
                  aria-label="Reset theme colors"
                  className="rounded-lg p-1.5 text-navy/60 hover:bg-navy/5 hover:text-navy focus-ring"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setThemeOpen(false)}
                  aria-label="Close theme panel"
                  className="rounded-lg p-1.5 text-navy/60 hover:bg-navy/5 hover:text-navy focus-ring"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="space-y-2.5 text-xs">
              <label className="flex items-center justify-between gap-2 text-navy/80 font-medium">
                <span>Primary (Gold)</span>
                <input
                  type="color"
                  value={colors.primary}
                  onChange={(e) => updateColor("primary", e.target.value)}
                  className="h-7 w-10 cursor-pointer rounded border border-navy/15 bg-transparent"
                />
              </label>
              <label className="flex items-center justify-between gap-2 text-navy/80 font-medium">
                <span>Secondary (Charcoal)</span>
                <input
                  type="color"
                  value={colors.secondary}
                  onChange={(e) => updateColor("secondary", e.target.value)}
                  className="h-7 w-10 cursor-pointer rounded border border-navy/15 bg-transparent"
                />
              </label>
              <label className="flex items-center justify-between gap-2 text-navy/80 font-medium">
                <span>Accent (Amber)</span>
                <input
                  type="color"
                  value={colors.accent}
                  onChange={(e) => updateColor("accent", e.target.value)}
                  className="h-7 w-10 cursor-pointer rounded border border-navy/15 bg-transparent"
                />
              </label>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setThemeOpen(true)}
            aria-label="Customize theme colors"
            className="inline-flex items-center gap-2 rounded-2xl border border-navy/15 bg-white/90 backdrop-blur-md px-3.5 py-2.5 text-xs font-semibold text-navy shadow-lg hover:-translate-y-0.5 transition-transform focus-ring"
          >
            <Palette className="h-4 w-4 text-teal" aria-hidden="true" />
            <span>Theme</span>
          </button>
        )}
      </div>

      {/* Desktop Floating WhatsApp & Back-to-top (bottom-right) */}
      <div className="fixed bottom-5 right-5 z-40 hidden md:flex flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-navy/15 bg-white/90 backdrop-blur-md text-navy shadow-lg hover:-translate-y-0.5 transition-transform focus-ring"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center gap-2 rounded-2xl bg-teal px-4 py-3 text-sm font-semibold text-white shadow-xl hover:brightness-105 hover:-translate-y-0.5 transition-all focus-ring"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Bar (Call + WhatsApp) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-navy/95 backdrop-blur-xl border-t border-white/15 px-3 flex items-center gap-2.5">
        <a
          href={globalData.contact.phoneHref}
          className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-white/10 text-white text-sm font-medium focus-ring"
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Call Us</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-teal text-white text-sm font-semibold focus-ring"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
