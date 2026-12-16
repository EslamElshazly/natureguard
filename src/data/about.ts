// Static content for the about page sections.
import { FaHandshake, FaLeaf, FaMapMarkedAlt, FaMoneyBillWave, FaShieldAlt, FaUsers } from "react-icons/fa";
import camping2 from "@images/images/camping2.jpg";
import landscape from "@images/images/landscape.jpg";
import mahruki from "@images/images/people/nasuh-mahruki.jpg";
import tekin from "@images/images/people/mustafa-tekin.jpg";
import uluocak from "@images/images/people/ugur-uluocak.jpg";
import type { AboutFeature, AboutStat, CollectiveImage, TeamMember, TimelineItem } from "@/types/about";

export const collectiveImages: CollectiveImage[] = [
  { src: camping2, alt: "Hikers on a forest trail" },
  { src: landscape, alt: "Scenic mountain landscape" },
];

export const aboutStats: AboutStat[] = [
  { value: "10K+", label: "Members who joined" },
  { value: "95+", label: "Events organized" },
  { value: "12+", label: "Districts visited" },
];

export const timelineItems: TimelineItem[] = [
  { year: "2021", text: "NatureGuard started as a small weekend hiking group." },
  { year: "2022", text: "The first camping trip brought members together for two nights." },
  { year: "2023", text: "Shared costs for cars, food, and gear made trips affordable." },
  { year: "2024", text: "Cleanliness points rewarded members who left campsites spotless." },
  { year: "2025", text: "Events opened to every district in Istanbul." },
];

export const aboutFeatures: AboutFeature[] = [
  { title: "Safe, planned trips", description: "Every event has a clear meeting point, capacity, and tools list.", icon: FaShieldAlt },
  { title: "Local routes", description: "Trails and campsites chosen by people who know Istanbul's nature.", icon: FaMapMarkedAlt },
  { title: "Fair shared costs", description: "Cars, food, and gear are split evenly between participants.", icon: FaMoneyBillWave },
  { title: "Friendly community", description: "Join as a beginner or an experienced hiker and meet new people.", icon: FaUsers },
  { title: "Clean campsites", description: "Before and after photos earn cleanliness points for every trip.", icon: FaLeaf },
  { title: "Organized by members", description: "Trusted members help plan and lead the events they love.", icon: FaHandshake },
];

// Real mountaineers, shown as inspiration. They do not work for or endorse NatureGuard.
// Facts: Wikipedia (Mahruki, Uluocak); Milliyet 17 Aug 2020 and Posta 5 Mar 2023 (Tekin).
export const teamMembers: TeamMember[] = [
  {
    name: "Nasuh Mahruki",
    role: "Mountaineer, writer and photographer",
    bio: "The first Turkish climber on the summit of Everest, in 1995, and on all Seven Summits. He co-founded the AKUT search and rescue association.",
    image: mahruki,
    focus: "50% 30%",
    credit: "Levent, CC BY-SA 3.0",
  },
  {
    name: "Uğur Uluocak",
    role: "Mountaineer and photographer, 1962–2003",
    bio: "He climbed Cho Oyu alone in 1999 and photographed expeditions for Atlas, the Turkish nature and outdoor magazine.",
    image: uluocak,
    focus: "50% 40%",
    credit: "Ahmetcoxall, public domain",
  },
  {
    name: "Mustafa Tekin",
    role: "Mountain guide, died 2023",
    bio: "He reached the summit of Mount Ararat about 160 times, led an outdoor sports club in Erzurum, and joined mountain rescue teams.",
    image: tekin,
    focus: "50% 25%",
    credit: "Mountainnes, CC BY-SA 4.0",
  },
];
