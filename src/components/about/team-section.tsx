// About section with the three team member cards.
import Image from "next/image";
import { teamMembers } from "@/data/about";

export function TeamSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-semibold text-[#1E2939]">Meet The Experts Behind Your Adventures</h2>
        <p className="mx-auto mt-3 max-w-2xl text-[#6A7282]">The people who plan, lead, and look after every trip.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {teamMembers.map((member) => (
          <div key={member.name} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
            <div className="relative h-72 bg-gray-100">
              <Image src={member.image} alt={member.name} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
            <div className="p-5 text-center">
              <h3 className="font-semibold text-[#1E2939]">{member.name}</h3>
              <p className="text-sm text-[#6A7282]">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
