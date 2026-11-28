// About page that composes the hero, collective, story, why-choose, and team sections.
import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { CollectiveSection } from "@/components/about/collective-section";
import { StorySection } from "@/components/about/story-section";
import { TeamSection } from "@/components/about/team-section";
import { WhyChooseSection } from "@/components/about/why-choose-section";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn how NatureGuard organizes hiking and camping events around Istanbul.",
};

export default function AboutPage() {
  return (
    <div className="pb-16">
      <AboutHero />
      <CollectiveSection />
      <StorySection />
      <WhyChooseSection />
      <TeamSection />
    </div>
  );
}
