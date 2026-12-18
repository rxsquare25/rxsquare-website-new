"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import globalData from "@/src/content/global.json";
import { BrandLogo } from "@/components/BrandLogo";
import { NeoButton } from "@/components/NeoButton";
import {
  newsletterSchema,
  submitForm,
  type NewsletterValues,
} from "@/src/lib/forms";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (values: NewsletterValues) => {
    const res = await submitForm("newsletter", values);
    if (res.ok) {
      setSubscribed(true);
      reset();
      toast({
        title: "Subscribed!",
        description: "You'll receive our monthly insurance & tech insights.",
      });
    } else {
      toast({
        title: "Subscription failed",
        description: res.error,
        variant: "destructive",
      });
    }
  };

  return (
    <footer className="bg-navy text-white border-t border-white/10 pb-16 md:pb-0">
      <div className="container-x py-14 md:py-18">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block focus-ring rounded-lg">
              <BrandLogo
                logoSrc={globalData.site.logo}
                name={globalData.site.name}
              />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {globalData.footer.blurb}
            </p>
            <div className="space-y-2.5 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-teal shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                  <a
                    href={globalData.contact.phoneHref}
                    className="hover:text-gold transition-colors focus-ring rounded"
                  >
                    {globalData.contact.phone}
                  </a>
                  {globalData.contact.secondaryPhone && (
                    <>
                      <span className="text-white/30" aria-hidden="true">/</span>
                      <a
                        href={globalData.contact.secondaryPhoneHref}
                        className="hover:text-gold transition-colors focus-ring rounded"
                      >
                        {globalData.contact.secondaryPhone}
                      </a>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-teal shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={`mailto:${globalData.contact.email}`}
                    className="hover:text-gold transition-colors focus-ring rounded"
                  >
                    {globalData.contact.email}
                  </a>
                  {globalData.contact.secondaryEmail && (
                    <>
                      <span className="text-white/30" aria-hidden="true">/</span>
                      <a
                        href={`mailto:${globalData.contact.secondaryEmail}`}
                        className="hover:text-gold transition-colors focus-ring rounded"
                      >
                        {globalData.contact.secondaryEmail}
                      </a>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                <span>{globalData.contact.address}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-white/70">
              {globalData.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors focus-ring rounded"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {globalData.footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-semibold text-white mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="hover:text-gold transition-colors focus-ring rounded"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-2">
              {globalData.footer.newsletter.title}
            </h3>
            <p className="text-sm text-white/70 mb-4 leading-relaxed">
              {globalData.footer.newsletter.subtitle}
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2.5 rounded-2xl bg-teal/15 border border-teal/30 p-3.5 text-sm text-teal">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>You&apos;re subscribed!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5" noValidate>
                <div>
                  <label htmlFor="footer-newsletter" className="sr-only">
                    {globalData.footer.newsletter.placeholder}
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    placeholder={globalData.footer.newsletter.placeholder}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-gold">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <NeoButton
                  type="submit"
                  variant="gold"
                  size="sm"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Subscribing...
                    </>
                  ) : (
                    globalData.footer.newsletter.button
                  )}
                </NeoButton>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>{globalData.footer.copyright}</p>
          <p>{globalData.site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
