"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { NeoButton } from "@/components/NeoButton";
import { FormField, inputBaseClass } from "@/components/FormField";
import {
  enquiryStep1Schema,
  enquiryStep2Schema,
  enquiryStep3Schema,
  submitForm,
  type EnquiryValues,
} from "@/src/lib/forms";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface EnquiryWizardProps {
  steps: string[];
  serviceOptions: { value: string; label: string; hint: string }[];
  budgetOptions: string[];
  timelineOptions: string[];
  successTitle: string;
  successText: string;
}

export function EnquiryWizardClient({
  steps,
  serviceOptions,
  budgetOptions,
  timelineOptions,
  successTitle,
  successText,
}: EnquiryWizardProps) {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const [values, setValues] = useState<EnquiryValues>({
    serviceType: serviceOptions[0]?.value ?? "",
    requirements: "",
    budget: budgetOptions[0] ?? "",
    timeline: timelineOptions[0] ?? "",
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const updateField = <K extends keyof EnquiryValues>(
    key: K,
    val: EnquiryValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleNext = () => {
    const schema = step === 0 ? enquiryStep1Schema : enquiryStep2Schema;
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = enquiryStep3Schema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const res = await submitForm("enquiry", values);
    setSubmitting(false);

    if (res.ok) {
      setSubmitted(true);
      toast({
        title: successTitle,
        description: successText,
      });
    } else {
      toast({
        title: "Submission failed",
        description: res.error,
        variant: "destructive",
      });
    }
  };

  if (submitted) {
    return (
      <GlassCard hover={false} className="p-8 sm:p-12 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/15 text-teal">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
          {successTitle}
        </h2>
        <p className="text-sm sm:text-base text-navy/75 max-w-md mx-auto leading-relaxed">
          {successText}
        </p>
        <div className="pt-2">
          <NeoButton
            variant="neo"
            onClick={() => {
              setSubmitted(false);
              setStep(0);
            }}
          >
            Start another enquiry
          </NeoButton>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard hover={false} className="p-6 sm:p-8">
      {/* Stepper */}
      <ol className="grid grid-cols-3 gap-3 mb-8">
        {steps.map((label, idx) => {
          const done = idx < step;
          const active = idx === step;
          return (
            <li
              key={label}
              className={cn(
                "rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors",
                active
                  ? "border-gold bg-gold/10 text-navy font-semibold"
                  : done
                    ? "border-teal/40 bg-teal/10 text-navy"
                    : "border-navy/10 bg-white/60 text-navy/50",
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-md text-xs font-bold tabular-nums shrink-0",
                  active
                    ? "bg-gold text-navy"
                    : done
                      ? "bg-teal text-white"
                      : "bg-navy/10 text-navy/60",
                )}
              >
                {done ? <Check className="h-3 w-3" aria-hidden="true" /> : idx + 1}
              </span>
              <span className="truncate">{label}</span>
            </li>
          );
        })}
      </ol>

      <form onSubmit={handleSubmit} noValidate>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-navy">
                  What can we help you with?
                </h2>
                <p className="mt-1 text-sm text-navy/65">
                  Pick the service line closest to your goal.
                </p>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {serviceOptions.map((opt) => {
                  const selected = values.serviceType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateField("serviceType", opt.value)}
                      className={cn(
                        "text-left rounded-2xl border p-4 transition-all focus-ring",
                        selected
                          ? "border-gold bg-gold/10 shadow-sm"
                          : "border-navy/15 bg-white/80 hover:border-navy/30",
                      )}
                    >
                      <div className="font-display text-base font-bold text-navy">
                        {opt.label}
                      </div>
                      <p className="mt-1 text-xs text-navy/65 leading-relaxed">
                        {opt.hint}
                      </p>
                    </button>
                  );
                })}
              </div>
              {errors.serviceType && (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {errors.serviceType}
                </p>
              )}

              <div className="pt-4 flex justify-end">
                <NeoButton variant="gold" onClick={handleNext}>
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </NeoButton>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-navy">
                  Tell us about your requirements
                </h2>
                <p className="mt-1 text-sm text-navy/65">
                  A short summary helps us prepare an accurate recommendation.
                </p>
              </div>

              <FormField
                label="Requirements & Scope"
                htmlFor="enq-req"
                required
                error={errors.requirements}
              >
                <textarea
                  id="enq-req"
                  rows={4}
                  value={values.requirements}
                  onChange={(e) => updateField("requirements", e.target.value)}
                  placeholder="Describe your batch size, software workflows, or exam prep goals..."
                  className={inputBaseClass}
                />
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Estimated Budget"
                  htmlFor="enq-budget"
                  required
                  error={errors.budget}
                >
                  <select
                    id="enq-budget"
                    value={values.budget}
                    onChange={(e) => updateField("budget", e.target.value)}
                    className={inputBaseClass}
                  >
                    {budgetOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  label="Target Timeline"
                  htmlFor="enq-timeline"
                  required
                  error={errors.timeline}
                >
                  <select
                    id="enq-timeline"
                    value={values.timeline}
                    onChange={(e) => updateField("timeline", e.target.value)}
                    className={inputBaseClass}
                  >
                    {timelineOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <div className="pt-4 flex items-center justify-between gap-3">
                <NeoButton variant="outline" onClick={() => setStep(0)}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </NeoButton>
                <NeoButton variant="gold" onClick={handleNext}>
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </NeoButton>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-navy">
                  Where should we send your quote?
                </h2>
                <p className="mt-1 text-sm text-navy/65">
                  We reply within one business day.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Full Name"
                  htmlFor="enq-name"
                  required
                  error={errors.name}
                >
                  <input
                    id="enq-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Your name"
                    className={inputBaseClass}
                  />
                </FormField>

                <FormField
                  label="Company / Organisation"
                  htmlFor="enq-company"
                >
                  <input
                    id="enq-company"
                    type="text"
                    value={values.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    placeholder="Optional"
                    className={inputBaseClass}
                  />
                </FormField>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="Email Address"
                  htmlFor="enq-email"
                  required
                  error={errors.email}
                >
                  <input
                    id="enq-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@company.com"
                    className={inputBaseClass}
                  />
                </FormField>

                <FormField
                  label="Phone / WhatsApp"
                  htmlFor="enq-phone"
                  required
                  error={errors.phone}
                >
                  <input
                    id="enq-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputBaseClass}
                  />
                </FormField>
              </div>

              <div className="pt-4 flex items-center justify-between gap-3">
                <NeoButton variant="outline" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </NeoButton>
                <NeoButton
                  type="submit"
                  variant="gold"
                  size="lg"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Enquiry"
                  )}
                </NeoButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </GlassCard>
  );
}
