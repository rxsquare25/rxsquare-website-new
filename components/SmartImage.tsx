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
    <Image
      src={src}
      alt={alt}
      width={940}
      height={650}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
    />
  );
}
