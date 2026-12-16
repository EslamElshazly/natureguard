"use client";
// Small marker shown inside a link while the page it opens is still loading.
import { useLinkStatus } from "next/link";
import { cn } from "@/lib/utils";

export function PendingDot({ className }: { className?: string }) {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={cn(
        "h-1.5 w-1.5 rounded-full bg-forest opacity-0 transition-opacity",
        pending && "animate-pulse opacity-100 delay-100",
        className
      )}
    />
  );
}
