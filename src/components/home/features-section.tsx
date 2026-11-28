// Home section with the four feature cards and the trails grid below them.
import { homeFeatures } from "@/data/home";
import { TrailsGrid } from "@/components/home/trails-grid";

export function FeaturesSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-md text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 md:text-5xl">
          Step Onto Trails
          <br />
          That Feel Effortless
          <br />
          From Start to Summit
        </h2>

        <p className="max-w-xs text-lg leading-relaxed text-zinc-500">
          Everything you need for a safe, well-planned outdoor adventure, all in one place.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10p-4 sm:grid-cols-2 lg:grid-cols-4">
        {homeFeatures.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="flex flex-col gap-4">
              <Icon className="h-8 w-8 text-zinc-900" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-zinc-900">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-500">{feature.description}</p>
            </div>
          );
        })}
      </div>

      <TrailsGrid />
    </section>
  );
}
