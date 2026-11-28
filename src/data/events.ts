// Filter options for the events page. The events themselves come from the API.
import { FaLeaf, FaMountain, FaTree } from "react-icons/fa";
import type { CategoryOption, TabFilter } from "@/types/event";

export const eventCategories: CategoryOption[] = [
  { label: "All", icon: FaLeaf },
  { label: "Hiking", icon: FaMountain },
  { label: "Camping", icon: FaTree },
];

export const eventTabs: TabFilter[] = ["All", "Free", "Few spots left", "Soonest"];
