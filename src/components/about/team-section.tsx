// About section about three real Turkish mountaineers whose climbs inspire our trips.
import Image from "next/image";
import { teamMembers } from "@/data/about";

export function TeamSection() {
  return (
    <section className="shell py-16 md:py-24">
      <div className="mb-12 max-w-2xl">
        <h2 className="heading-section text-ink">Meet The Experts Who Inspire Our Adventures</h2>
        <p className="mt-4 text-lg leading-relaxed text-stone">
          Three mountaineers from Türkiye whose climbs shaped how we think about planning, leading, and looking after a
          trip.
        </p>
      </div>

      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
        {teamMembers.map((member) => (
          <li key={member.name}>
            <figure>
              <div className="reveal relative h-96 overflow-hidden rounded-2xl bg-moss md:h-[420px]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  placeholder="blur"
                  style={{ objectPosition: member.focus }}
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-xs text-stone">Photo: {member.credit}</figcaption>
            </figure>
            <h3 className="mt-4 text-xl font-semibold text-ink">{member.name}</h3>
            <p className="text-sm font-medium text-forest">{member.role}</p>
            <p className="mt-3 leading-relaxed text-stone">{member.bio}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-stone">
        They are featured as inspiration only and are not part of, or connected with, NatureGuard.
      </p>
    </section>
  );
}
