// Static content for the about page sections.
import { FaHandshake, FaLeaf, FaMapMarkedAlt, FaMoneyBillWave, FaShieldAlt, FaUsers } from "react-icons/fa";
import avatar1 from "@images/images/avatar1.jpg";
import avatar2 from "@images/images/avatar2.jpg";
import avatar3 from "@images/images/avatar3.jpg";
import camping2 from "@images/images/camping2.jpg";
import landscape from "@images/images/landscape.jpg";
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

export const teamMembers: TeamMember[] = [
  { name: "Mert Yılmaz", role: "Founder and Hike Leader", image: avatar1 },
  { name: "Elif Kaya", role: "Community Manager", image: avatar3 },
  { name: "Can Demir", role: "Camping Coordinator", image: avatar2 },
];
