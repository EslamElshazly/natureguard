// Types for the about page stats, timeline, features, and team.
import type { IconType } from "react-icons";
import type { StaticImageData } from "next/image";

export type AboutStat = {
  value: string;
  label: string;
};

export type TimelineItem = {
  year: string;
  text: string;
};

export type AboutFeature = {
  title: string;
  description: string;
  icon: IconType;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: StaticImageData;
  /** CSS object-position that keeps the face in frame. */
  focus: string;
  credit: string;
};

export type CollectiveImage = {
  src: StaticImageData;
  alt: string;
};
