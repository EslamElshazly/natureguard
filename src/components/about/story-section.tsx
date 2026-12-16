// About section with a forest photo and the year-by-year timeline of NatureGuard.
import Image from "next/image";
import trees from "@images/images/tress.jpg";
import { timelineItems } from "@/data/about";

export function StorySection() {
  return (
    <section className="bg-moss py-16">
      <div className="shell grid items-center gap-12 md:grid-cols-2">
        <div className="relative h-[420px] overflow-hidden rounded-3xl">
          <Image src={trees} alt="Trees along a forest path" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>

        <div>
          <h2 className="mb-8 heading-section text-ink">Our Story: A Journey Of Dreams And Challenges</h2>
          <ul className="space-y-6">
            {timelineItems.map((item) => (
              <li key={item.year} className="flex gap-5">
                <span className="w-14 shrink-0 font-bold text-forest">{item.year}</span>
                <p className="text-stone">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
