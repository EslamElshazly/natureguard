// NatureGuard mark and name, shared by the navbar and the footer.
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-8 w-8 shrink-0", className)}>
      <rect width="32" height="32" rx="8" className="fill-forest" />
      <path d="M5 24 13 10l4.6 8L20 14l7 10z" fill="#fff" />
      <circle cx="22.5" cy="9" r="2.2" fill="#e9c46a" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-xl font-bold tracking-tight", className)}>
      <LogoMark />
      NatureGuard
    </span>
  );
}
