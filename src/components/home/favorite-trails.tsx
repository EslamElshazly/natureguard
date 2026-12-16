// Home section about one favorite trail, with two photos from the route and a link to its events.
import Image from "next/image";
import Link from "next/link";
import coast from "@images/images/places/kas-coast.jpg";
import lycianWay from "@images/images/places/lycian-way.jpg";
import { buttonVariants } from "@/components/ui/button";
import { favoriteTrail } from "@/data/home";

export function FavoriteTrails() {
  return (
    <section className="shell pb-20 md:pb-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16">
        <div className="space-y-5">
          <h2 className="heading-section text-ink">Discover Our Favorite Trails</h2>
          <p className="text-lg leading-relaxed text-stone">
            Explore mountain routes, forest paths, and summit views, each one planned with care for every fitness level.
          </p>
          <div className="border-l-2 border-forest pl-5">
            <h3 className="font-semibold text-ink">{favoriteTrail.title}</h3>
            <p className="mt-1 leading-relaxed text-stone">{favoriteTrail.description}</p>
          </div>
          <Link href="/events?q=Lycian" className={buttonVariants()}>
            View Trails
          </Link>
        </div>

        <div className="grid grid-cols-[1.5fr_1fr] gap-4">
          <div className="reveal relative h-80 overflow-hidden rounded-3xl bg-moss md:h-[480px]">
            <Image
              src={lycianWay}
              alt="The Lycian Way path high above the beach and lagoon at Ölüdeniz"
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 60vw, 420px"
              className="object-cover"
            />
          </div>
          <div className="reveal relative mt-12 h-64 overflow-hidden rounded-3xl bg-moss md:mt-24 md:h-[320px]">
            <Image
              src={coast}
              alt="Hikers on the rocky Lycian Way coast near Kaş"
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 40vw, 280px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
