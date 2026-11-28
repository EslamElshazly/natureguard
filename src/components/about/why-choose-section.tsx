// About section listing the six reasons to choose NatureGuard.
import { aboutFeatures } from "@/data/about";

export function WhyChooseSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold text-[#1E2939]">Why Choose NatureGuard?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-[#6A7282]">
          Everything we do is designed to make outdoor trips safe, fair, and fun for every member.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {aboutFeatures.map((feature) => (
          <div key={feature.title} className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50">
              <feature.icon className="h-5 w-5 text-[#16A34A]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1E2939]">{feature.title}</h3>
              <p className="mt-1 text-sm text-[#6A7282]">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
