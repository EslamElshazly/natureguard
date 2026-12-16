// Home section pairing a hiking photo with the four highlight points.
import Image from "next/image";
import hikers from "@images/images/hiking2.jpg";
import { homeHighlights } from "@/data/home";

export function ConfidenceSection() {
  return (
    <section className="shell pb-20 md:pb-28">
      <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 md:gap-16">
        <div className="reveal relative h-80 overflow-hidden rounded-3xl bg-moss md:h-full md:min-h-[480px]">
          <Image
            src={hikers}
            alt="Two hikers with backpacks on a trail below snow-capped mountains"
            fill
            placeholder="blur"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-8">
          <h2 className="heading-section text-ink">Explore The Trails With Confidence And Style</h2>
          <ul className="flex flex-col">
            {homeHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex gap-4 border-t border-line py-5 last:border-b">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-forest" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-stone">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
