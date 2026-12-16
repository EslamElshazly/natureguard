// About section listing the six reasons to choose NatureGuard.
import { aboutFeatures } from "@/data/about";

export function WhyChooseSection() {
  return (
    <section className="shell py-16">
      <div className="mb-12 text-center">
        <h2 className="heading-section text-ink">Why Choose NatureGuard?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-stone">
          Everything we do is designed to make outdoor trips safe, fair, and fun for every member.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {aboutFeatures.map((feature) => (
          <div key={feature.title} className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-moss">
              <feature.icon className="h-5 w-5 text-forest" />
            </div>
            <div>
              <h3 className="font-semibold text-ink">{feature.title}</h3>
              <p className="mt-1 text-sm text-stone">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
