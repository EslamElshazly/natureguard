// Two-column shell shared by the login and signup pages, with the photo on the right.
import Image from "next/image";
import type { ReactNode } from "react";
import authImage from "@images/images/authImage.jpg";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white font-sans">
      <div className="flex w-full items-center justify-center px-6 py-12 md:w-1/2 lg:w-[55%]">
        {children}
      </div>

      <div className="hidden items-center justify-center p-10 md:flex md:w-1/2 lg:w-[45%]">
        <div className="relative h-[560px] w-full max-w-md overflow-hidden rounded-[45px]">
          <Image
            src={authImage}
            alt="Decorative plant leaves"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 30vw, 40vw"
          />
        </div>
      </div>
    </div>
  );
}
