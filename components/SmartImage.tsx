"use client";

import { useState } from "react";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className,
  priority = false,
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center gap-3 bg-mesh-dark text-white/85 p-6 text-center",
          className,
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold border border-gold/25">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-xs font-medium text-white/75 max-w-[22ch]">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-navy/10", className)}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-navy/15 via-navy/5 to-teal/10"
        />
      )}
      <Image
        src={src}
        alt={alt}
        width={940}
        height={650}
        priority={priority}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-300",
          loaded || priority ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
