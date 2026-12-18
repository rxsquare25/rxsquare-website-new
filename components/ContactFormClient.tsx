"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { FormField, inputBaseClass } from "@/components/FormField";
import { NeoButton } from "@/components/NeoButton";
import {
  contactSchema,
  submitForm,
  type ContactValues,
} from "@/src/lib/forms";
import { useToast } from "@/hooks/use-toast";

interface ContactFormClientProps {
  title: string;
  subtitle: string;
  subjects: string[];
  successTitle: string;
  successText: string;
}

export function ContactFormClient({
  title,
  subtitle,
  subjects,
  successTitle,
  successText,
}: ContactFormClientProps) {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: subjects[0] ?? "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    const res = await submitForm("contact", values);
    if (res.ok) {
      setSubmitted(true);
      reset();
      toast({
        title: successTitle,
        description: successText,
      });
    } else {
      toast({
        title: "Message not sent",
        description: res.error,
        variant: "destructive",
      });
    }
  };

  if (submitted) {
    return (
      <div className="py-10 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/15 text-teal">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="font-display text-2xl font-bold text-navy">
          {successTitle}
        </h2>
        <p className="text-sm text-navy/70 max-w-md mx-auto">{successText}</p>
        <NeoButton variant="neo" onClick={() => setSubmitted(false)}>
          Send another message
        </NeoButton>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
      <p className="mt-2 text-sm text-navy/65">{subtitle}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <FormField
          label="Full Name"
          htmlFor="contact-name"
          required
          error={errors.name?.message}
        >
          <input
            id="contact-name"
            type="text"
            placeholder="Your full name"
            className={inputBaseClass}
            {...register("name")}
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Email Address"
            htmlFor="contact-email"
            required
            error={errors.email?.message}
          >
            <input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              className={inputBaseClass}
              {...register("email")}
            />
          </FormField>

          <FormField
            label="Phone Number"
            htmlFor="contact-phone"
            required
            error={errors.phone?.message}
          >
            <input
              id="contact-phone"
              type="tel"
              placeholder="+91 98765 43210"
              className={inputBaseClass}
              {...register("phone")}
            />
          </FormField>
        </div>

        <FormField
          label="Subject"
          htmlFor="contact-subject"
          required
          error={errors.subject?.message}
        >
          <select
            id="contact-subject"
            className={inputBaseClass}
            {...register("subject")}
          >
            {subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Message"
          htmlFor="contact-message"
          required
          error={errors.message?.message}
        >
          <textarea
            id="contact-message"
            rows={5}
            placeholder="Tell us what you need..."
            className={inputBaseClass}
            {...register("message")}
          />
        </FormField>

        <NeoButton
          type="submit"
          variant="gold"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            "Send Message"
          )}
        </NeoButton>
      </form>
    </div>
  );
}
