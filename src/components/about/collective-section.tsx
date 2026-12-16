// About section with two photos, a short mission text, and the three headline stats.
import Image from "next/image";
import { aboutStats, collectiveImages } from "@/data/about";

export function CollectiveSection() {
  return (
    <section className="shell py-16">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="grid grid-cols-2 gap-4">
          {collectiveImages.map((image) => (
            <div key={image.alt} className="relative h-72 overflow-hidden rounded-2xl">
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width: 768px) 25vw, 50vw" />
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="heading-section text-ink">A Collective Of Passionate Minds Driven By Purpose</h2>
          <p className="text-stone">
            We believe nature is better when shared. Our members come from every district, and each trip is organized by
            people who care about safety, fair costs, and leaving the outdoors better than they found it.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-6 border-t border-line pt-10 md:grid-cols-3">
        {aboutStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-4xl font-bold text-forest">{stat.value}</p>
            <p className="mt-2 text-sm text-stone">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
