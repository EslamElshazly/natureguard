// Photo grid of trail moods; each tile opens the matching events.
import Image from "next/image";
import Link from "next/link";
import { trailCards } from "@/data/home";
import { cn } from "@/lib/utils";

export function TrailsGrid() {
  return (
    <section className="shell py-20 md:py-28">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="heading-section max-w-xl text-ink">Explore Handpicked Trails And Find The Perfect Hike For You</h2>
        <p className="max-w-sm leading-relaxed text-stone">
          Embark on unforgettable hikes with NatureGuard and our expert guides.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-6">
        {trailCards.map((card, index) => (
          <Link
            key={card.title}
            href={card.href}
            className={cn(
              "reveal group relative h-72 overflow-hidden rounded-2xl bg-night md:h-80",
              index < 2 ? "md:col-span-3" : "md:col-span-2",
              index === 4 && "sm:col-span-2"
            )}
          >
            <Image
              src={card.image}
              alt=""
              fill
              placeholder="blur"
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="text-xl font-semibold">{card.title}</h3>
              <p className="mt-1 text-sm text-white/90">{card.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
