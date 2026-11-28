// Home section with the favorite trail photo, featured destination card, and link to events.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import camping2 from "@images/images/camping2.jpg";
import tress from "@images/images/tress.jpg";
import { favoriteTrail } from "@/data/home";

export function FavoriteTrails() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:items-start">
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 md:text-5xl">
            Discover Our
            <br />
            Favorite Trails
          </h2>
          <p className="text-lg leading-relaxed text-zinc-500">
            Explore mountain routes, forest paths, and summit views, each one planned with care for every fitness level.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.1fr_1fr] md:grid-rows-[auto_1fr]">
          <div className="relative h-[420px] overflow-hidden rounded-2xl md:row-span-2 md:h-auto md:min-h-[520px]">
            <Image
              src={camping2}
              alt="Rugged mountain cliffs above a turquoise alpine lake"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-zinc-900">{favoriteTrail.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">{favoriteTrail.description}</p>
          </div>

          <div className="grid grid-cols-[200px_auto] items-end gap-6">
            <div className="relative h-56 overflow-hidden rounded-2xl">
              <Image
                src={tress}
                alt="A hiker with a red backpack walking toward a stone gateway"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>

            <Link
              href="/events"
              className="mb-2 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-zinc-900 transition-opacity hover:opacity-70"
            >
              View Trails
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
