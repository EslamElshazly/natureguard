// Home hero with the landscape photo, headline, intro text, and a call to action.
import Image from "next/image";
import Link from "next/link";
import landscape from "@images/images/landscape.jpg";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-8 mt-12">
      <div className="relative h-[480px] w-full overflow-hidden rounded-2xl md:h-[540px]">
        <Image
          src={landscape}
          alt="Hikers walking a mountain trail with snow-capped peaks in the background"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end gap-8 p-8 md:p-12 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="max-w-2xl text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-6xl">
            Let&apos;s Explore
            <br />
            Trails You&apos;ve
            <br />
            Only Dreamed Of.
          </h1>

          <div className="flex max-w-sm flex-col items-start gap-5">
            <p className="text-base leading-relaxed text-white md:text-lg">
              Trek through mountain ridges, forest paths, and alpine meadows with guides who know every route. Breathe
              fresh air, build your strength, and reach summits you will never forget.
            </p>

            <Link
              href="/events?type=Hiking"
              className="rounded-md bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-100"
            >
              Plan Your Hike
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
