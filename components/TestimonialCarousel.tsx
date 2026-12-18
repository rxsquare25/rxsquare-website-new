"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/src/lib/types";
import { cn } from "@/lib/utils";

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);
  const current = items[index];

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="glass rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        <Quote
          className="h-10 w-10 text-gold/55 mb-6"
          aria-hidden="true"
        />

        <div className="min-h-[150px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <p className="text-lg sm:text-xl text-navy leading-relaxed font-medium">
                &ldquo;{current.quote}&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3 text-sm">
                <span className="font-display font-bold text-navy">
                  {current.name}
                </span>
                <span aria-hidden="true" className="text-navy/30">
                  ·
                </span>
                <span className="text-navy/65">{current.role}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 pt-6 border-t border-navy/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
            {items.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`View testimonial from ${item.name}`}
                onClick={() => setIndex(idx)}
                className={cn(
                  "h-2 rounded-full transition-all focus-ring",
                  idx === index ? "w-8 bg-gold" : "w-2 bg-navy/20 hover:bg-navy/40",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy hover:bg-navy/5 transition-colors focus-ring"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy hover:bg-navy/5 transition-colors focus-ring"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
