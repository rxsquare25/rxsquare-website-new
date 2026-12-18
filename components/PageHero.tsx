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
    <section className="relative overflow-hidden bg-mesh-dark text-white pt-12 pb-16 md:pt-16 md:pb-24">
      <div
        aria-hidden="true"
        className="blob absolute -top-24 -left-24 h-72 w-72 bg-gold/20 animate-float"
      />
      <div
        aria-hidden="true"
        className="blob absolute -bottom-24 right-0 h-80 w-80 bg-teal/15 animate-float-slow"
      />

      <div className="container-x relative z-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} dark />}

        <div
          className={cn(
            "grid gap-10 items-stretch",
            image ? "lg:grid-cols-12" : "max-w-3xl",
          )}
        >
          <div className={cn("flex flex-col justify-center", image && "lg:col-span-7")}>
            {eyebrow && (
              <p className="text-xs font-semibold tracking-wider uppercase text-teal mb-3">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance leading-[1.12]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[260px] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgb(0_0_0/0.45)]">
                <SmartImage
                  src={image}
                  alt={imageAlt || title}
                  priority
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/10 to-transparent shadow-[inset_0_0_32px_rgb(11_18_32/0.5)]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
