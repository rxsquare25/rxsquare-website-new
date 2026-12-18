import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-hero-diagonal text-navy pt-10 pb-14 md:pt-14 md:pb-20 border-b border-navy/[0.06]">
      <div
        aria-hidden="true"
        className="blob absolute -top-24 right-0 h-72 w-72 bg-gold/15"
      />

      <div className="container-x relative z-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} dark={false} />}

        <div
          className={cn(
            "grid gap-10 items-stretch",
            image ? "lg:grid-cols-12" : "max-w-3xl",
          )}
        >
          <div className={cn("flex flex-col justify-center", image && "lg:col-span-7")}>
            {eyebrow && (
              <p className="text-xs font-semibold tracking-wider uppercase text-gold-ink mb-3">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy text-balance leading-[1.12]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 text-base sm:text-lg text-navy/70 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="h-full rounded-3xl bg-white p-1.5 shadow-[0_20px_50px_rgb(var(--brand-secondary)/0.1)] ring-1 ring-navy/[0.06]">
                <div className="relative h-64 sm:h-80 lg:h-full min-h-[250px] rounded-2xl overflow-hidden">
                  <SmartImage
                    src={image}
                    alt={imageAlt || title}
                    priority
                    className="h-full w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
