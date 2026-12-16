// Home hero: the landscape photo, headline and call to action, with the next open trip below.
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Users } from "lucide-react";
import landscape from "@images/images/landscape.jpg";
import { PendingDot } from "@/components/layout/pending-dot";
import { buttonVariants } from "@/components/ui/button";
import { formatTry } from "@/lib/api";
import { formatEventDate } from "@/lib/events";
import { cn } from "@/lib/utils";
import type { EventItem } from "@/types/event";

export function HeroSection({ nextEvent }: { nextEvent?: EventItem }) {
  return (
    <section className="shell pt-4 md:pt-6">
      <div className="relative flex min-h-[560px] w-full flex-col justify-end overflow-hidden rounded-3xl bg-night md:min-h-[620px]">
        <Image
          src={landscape}
          alt="A still mountain lake reflecting snow-capped peaks"
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 1280px) 100vw, 1216px"
          className="hero-photo object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/30 to-night/5" />

        <div className="relative flex flex-col gap-6 p-6 pt-32 text-white md:p-12 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="max-w-2xl text-[clamp(2.5rem,1.6rem+4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Let&apos;s Explore Trails You&apos;ve Only Dreamed Of.
          </h1>

          <div className="flex max-w-sm flex-col items-start gap-6">
            <p className="leading-relaxed text-white/90">
              Trek through mountain ridges, forest paths, and alpine meadows with guides who know every route. Breathe
              fresh air, build your strength, and reach summits you will never forget.
            </p>
            <Link
              href="/events?type=Hiking"
              className={cn(buttonVariants({ size: "lg" }), "bg-white text-ink hover:bg-moss focus-visible:outline-white")}
            >
              Plan Your Hike
            </Link>
          </div>
        </div>

        {nextEvent && (
          <Link
            href={`/events/${nextEvent.id}`}
            className="group relative flex flex-col gap-3 border-t border-white/20 bg-night/45 px-6 py-5 text-white backdrop-blur-sm transition-colors hover:bg-night/70 focus-visible:outline-white md:flex-row md:items-center md:justify-between md:px-12"
          >
            <span className="flex items-center gap-2">
              <span className="shrink-0 text-sm text-white/75">Next trip</span>
              <span className="font-semibold underline-offset-4 group-hover:underline">{nextEvent.title}</span>
              <PendingDot className="bg-white" />
            </span>
            <span className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-white/90">
              <span className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                {formatEventDate(nextEvent.startsAt)}
              </span>
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4" aria-hidden="true" />
                {nextEvent.spotsLeft} spots left
              </span>
              <span className="font-semibold">{formatTry(nextEvent.feeKurus)}</span>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
