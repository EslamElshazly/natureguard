// Home section with the four feature points.
import { homeFeatures } from "@/data/home";

export function FeaturesSection() {
  return (
    <section className="shell py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="heading-section max-w-xl text-ink">Step Onto Trails That Feel Effortless From Start to Summit</h2>
        <p className="max-w-sm text-lg leading-relaxed text-stone">
          Everything you need for a safe, well-planned outdoor adventure, all in one place.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {homeFeatures.map((feature) => {
          const Icon = feature.icon;
          return (
            <li key={feature.title} className="flex flex-col gap-3 border-t border-line pt-6">
              <Icon className="h-7 w-7 text-forest" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-1 text-lg font-semibold text-ink">{feature.title}</h3>
              <p className="leading-relaxed text-stone">{feature.description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
