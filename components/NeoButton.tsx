import Link from "next/link";
import { cn } from "@/lib/utils";

interface NeoButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "blue" | "glass" | "neo" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function NeoButton({
  variant = "gold",
  size = "md",
  href,
  children,
  className,
  type = "button",
  ...rest
}: NeoButtonProps) {
  const sizeClass =
    size === "sm"
      ? "px-5 py-2 text-sm"
      : size === "lg"
        ? "px-7 py-3.5 text-base"
        : "px-6 py-2.5 text-sm";

  const variantClass =
    variant === "gold"
      ? "neo-gold font-semibold"
      : variant === "blue"
        ? "btn-blue font-semibold"
        : variant === "glass"
          ? "neo-glass text-white font-medium"
          : variant === "neo"
            ? "neo text-navy font-semibold"
            : "rounded-full border border-navy/15 bg-white text-navy font-medium hover:border-gold/70 hover:bg-gold/[0.06] transition-colors";

  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-ring disabled:opacity-60 disabled:pointer-events-none",
    sizeClass,
    variantClass,
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
