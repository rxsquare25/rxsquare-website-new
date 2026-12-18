"use client";

import { useDemoModal } from "@/components/DemoModal";
import { NeoButton } from "@/components/NeoButton";

export function DemoTriggerButton({
  label = "Book a Free Demo",
  interest,
  variant = "blue",
  size = "lg",
  className,
}: {
  label?: string;
  interest?: string;
  variant?: "blue" | "gold" | "glass" | "neo" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { openDemoModal } = useDemoModal();
  return (
    <NeoButton
      variant={variant}
      size={size}
      onClick={() => openDemoModal(interest)}
      className={className}
    >
      {label}
    </NeoButton>
  );
}
