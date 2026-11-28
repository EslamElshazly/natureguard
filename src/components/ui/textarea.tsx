// Textarea primitive styled to match the form inputs.
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm outline-none focus:border-[#16A34A] aria-invalid:border-red-500",
        className
      )}
      {...props}
    />
  );
}
