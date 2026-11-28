// Heading and image grid of trail categories shown under the features row.
import Image from "next/image";
import { trailCards } from "@/data/home";

export function TrailsGrid() {
  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mt-12">
        <h2 className="max-w-lg text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
          Explore Handpicked Trails And Find The Perfect Hike For You
        </h2>
        <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
          Embark on unforgettable hikes with NatureGuard and our expert guides.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
        {trailCards.map((card, index) => (
          <div
            key={card.title}
            className={`group relative h-72 overflow-hidden rounded-2xl ${index < 2 ? "md:col-span-3" : "md:col-span-2"}`}
          >
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="text-lg font-medium">{card.title}</h3>
              <p className="mt-1 text-sm text-white/90">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
