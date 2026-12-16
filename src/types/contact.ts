// Types for the contact page information cards.
import type { IconType } from "react-icons";

export type ContactInfoItem = {
  title: string;
  value: string;
  href?: string;
  description: string;
  icon: IconType;
};
