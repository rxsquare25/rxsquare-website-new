"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/src/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="space-y-3">
      {items.map((item, idx) => (
        <AccordionItem
          key={item.question}
          value={`faq-${idx}`}
          className="glass rounded-2xl border border-navy/10 px-6"
        >
          <AccordionTrigger className="text-left font-display text-base sm:text-lg font-semibold text-navy hover:no-underline py-5">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-sm sm:text-base text-navy/75 leading-relaxed pb-5">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
