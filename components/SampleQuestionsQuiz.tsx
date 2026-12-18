"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { cn } from "@/lib/utils";

interface SampleQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export function SampleQuestionsQuiz({ items }: { items: SampleQuestion[] }) {
  const [selected, setSelected] = useState<Record<number, number>>({});

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((q, qIdx) => {
        const picked = selected[qIdx];
        const hasAnswered = picked !== undefined;
        const isCorrect = picked === q.answerIndex;

        return (
          <GlassCard key={q.question} hover={false} className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-2 tabular-nums">
                Sample Question {qIdx + 1} of {items.length}
              </p>
              <h3 className="font-display text-lg font-bold text-navy leading-snug">
                {q.question}
              </h3>

              <div className="mt-5 space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const rightOption = optIdx === q.answerIndex;

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setSelected((prev) => ({ ...prev, [qIdx]: optIdx }))
                      }
                      className={cn(
                        "w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors flex items-center justify-between gap-3 focus-ring",
                        !hasAnswered &&
                          "border-navy/15 bg-white hover:border-gold hover:bg-gold/5 text-navy",
                        hasAnswered &&
                          rightOption &&
                          "border-teal bg-teal/10 text-navy font-medium",
                        hasAnswered &&
                          chosen &&
                          !rightOption &&
                          "border-destructive bg-destructive/10 text-navy",
                        hasAnswered &&
                          !chosen &&
                          !rightOption &&
                          "border-navy/10 bg-white/60 text-navy/55",
                      )}
                    >
                      <span>{opt}</span>
                      {hasAnswered && rightOption && (
                        <CheckCircle2
                          className="h-4 w-4 text-teal shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {hasAnswered && chosen && !rightOption && (
                        <XCircle
                          className="h-4 w-4 text-destructive shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {hasAnswered && (
              <div className="mt-5 rounded-xl bg-navy/[0.04] border border-navy/10 p-4 text-sm">
                <p className="font-semibold text-navy">
                  {isCorrect ? "Correct — Well done!" : "Not quite — Explanation:"}
                </p>
                <p className="mt-1 text-navy/75 leading-relaxed">
                  {q.explanation}
                </p>
              </div>
            )}
          </GlassCard>
        );
      })}
    </div>
  );
}
