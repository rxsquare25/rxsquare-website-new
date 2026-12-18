import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  variant?: "light" | "mesh" | "dark" | "muted";
  className?: string;
}

export function Section({
  id,
  children,
  variant = "light",
  className,
}: SectionProps) {
  const surface =
    variant === "dark"
      ? "bg-mesh-dark text-white"
      : variant === "mesh"
        ? "bg-mesh text-foreground"
        : variant === "muted"
          ? "bg-navy/[0.03] text-foreground"
          : "bg-white text-foreground";

  return (
    <section
      id={id}
      className={cn("relative overflow-hidden py-16 md:py-24", surface, className)}
    >
      <div className="container-x relative z-10">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-semibold tracking-wider uppercase mb-3",
            dark ? "text-gold" : "text-gold-ink",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            dark ? "text-white/75" : "text-navy/70",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
