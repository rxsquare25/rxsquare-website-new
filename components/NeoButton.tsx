import Link from "next/link";
import { cn } from "@/lib/utils";

interface NeoButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "glass" | "neo" | "outline";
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
      ? "px-4 py-2 text-sm"
      : size === "lg"
        ? "px-7 py-3.5 text-base"
        : "px-5 py-2.5 text-sm";

  const variantClass =
    variant === "gold"
      ? "neo-gold font-semibold"
      : variant === "glass"
        ? "neo-glass text-white font-medium"
        : variant === "neo"
          ? "neo text-navy font-semibold"
          : "rounded-2xl border border-navy/15 bg-white/80 text-navy font-medium hover:bg-navy/5 transition-colors";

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
