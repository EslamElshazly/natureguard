// Two-column shell shared by the login and signup pages, with the photo on the right.
import Image from "next/image";
import type { ReactNode } from "react";
import authImage from "@images/images/camping4.jpg";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="shell flex min-h-[calc(100svh-4rem)] items-stretch gap-10 py-10">
      <div className="flex w-full items-center justify-center py-8 md:w-1/2">
        {children}
      </div>

      <div className="hidden md:block md:w-1/2">
        <div className="relative h-full min-h-[600px] w-full overflow-hidden rounded-3xl bg-moss">
          <Image
            src={authImage}
            alt="A hiker resting beside a tent above a valley at sunrise"
            fill
            priority
            className="object-cover"
            sizes="50vw"
          />
        </div>
      </div>
    </div>
  );
}
