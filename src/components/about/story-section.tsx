// About section with a forest photo and the year-by-year timeline of NatureGuard.
import Image from "next/image";
import trees from "@images/images/tress.jpg";
import { timelineItems } from "@/data/about";

export function StorySection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <div className="relative h-[420px] overflow-hidden rounded-3xl">
          <Image src={trees} alt="Trees along a forest path" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>

        <div>
          <h2 className="mb-8 text-3xl font-semibold text-[#1E2939]">Our Story: A Journey Of Dreams And Challenges</h2>
          <ul className="space-y-6">
            {timelineItems.map((item) => (
              <li key={item.year} className="flex gap-5">
                <span className="w-14 shrink-0 font-bold text-[#16A34A]">{item.year}</span>
                <p className="text-[#6A7282]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
