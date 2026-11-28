// Home section pairing a forest photo with the four highlight points.
import Image from "next/image";
import tress from "@images/images/tress.jpg";
import { homeHighlights } from "@/data/home";

export function ConfidenceSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 pb-20">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="relative h-96 overflow-hidden rounded-2xl md:h-full md:min-h-96">
          <Image
            src={tress}
            alt="A hiker with a backpack looking out over snow-capped mountains"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-8">
          <h2 className="text-3xl font-medium tracking-tight text-zinc-900 md:text-4xl">
            Explore The Trails With Confidence And Style
          </h2>

          <ul className="flex flex-col">
            {homeHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex gap-4 border-t border-zinc-200 py-5 last:border-b">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-zinc-100">
                    <Icon className="h-4 w-4 text-zinc-900" strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-medium text-zinc-900">{item.title}</h3>
                    <p className="text-sm text-zinc-500">{item.description}</p>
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
