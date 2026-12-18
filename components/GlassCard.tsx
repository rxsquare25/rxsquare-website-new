"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  variant?: "light" | "dark";
  hover?: boolean;
  noPadding?: boolean;
  className?: string;
}

export function GlassCard({
  children,
  variant = "light",
  hover = true,
  noPadding = false,
  className,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hover || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const skipDefaultPadding =
    noPadding || (typeof className === "string" && /\bp-0\b/.test(className));

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={cn(
        "relative rounded-2xl overflow-hidden",
        !skipDefaultPadding && "p-6 sm:p-7",
        variant === "dark" ? "glass-dark text-white" : "glass text-foreground",
        hover &&
          "transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgb(11_18_32/0.08)] hover:border-teal/25",
        className,
      )}
    >
      {hover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background:
              variant === "dark"
                ? `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgb(var(--brand-accent) / 0.16), transparent 65%)`
                : `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgb(var(--brand-accent) / 0.06), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
