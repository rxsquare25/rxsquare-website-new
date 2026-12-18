"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  logoSrc?: string;
  name?: string;
  className?: string;
}

export function BrandLogo({
  logoSrc = "/logo.webp",
  name = "RX SQUARE",
  className,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap shrink-0",
        className,
      )}
    >
      {!imgFailed ? (
        <Image
          src={logoSrc}
          alt={name}
          width={168}
          height={42}
          priority
          onError={() => setImgFailed(true)}
          className="h-8 sm:h-9 w-auto object-contain shrink-0"
        />
      ) : (
        <span className="font-display text-xl font-extrabold tracking-tight text-gold">
          {name.toUpperCase()}
        </span>
      )}
    </span>
  );
}
