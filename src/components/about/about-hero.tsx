// About page hero with the headline, intro text, and stargazing photo.
import Image from "next/image";
import stargazing from "@images/images/stargrazing.jpg";

export function AboutHero() {
  return (
    <div className="bg-gray-200">
      <section className="mx-auto max-w-6xl px-4 pt-12 my-12">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <h1 className="text-4xl font-semibold leading-tight text-[#1E2939] md:text-5xl">
            Your Journey, Our Passion
          </h1>
          <p className="text-[#6A7282] md:justify-self-end md:max-w-md">
            NatureGuard brings people together for hikes and camping trips around Istanbul. We plan every detail so you
            can focus on the trail, the view, and the company.
          </p>
        </div>

        <div className="relative mt-10 h-[360px] overflow-hidden rounded-3xl md:h-[480px]">
          <Image
            src={stargazing}
            alt="Stargazing above the mountains"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 1152px, 100vw"
          />
        </div>
      </section>
    </div>
  );
}
