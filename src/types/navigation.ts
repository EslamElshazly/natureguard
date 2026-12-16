// Types for navbar links and footer contact lines.
import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export type NavLink = {
  label: string;
  href: string;
};

export type FooterContactLine = {
  icon: LucideIcon;
  text: string;
  href?: string;
};

export type FooterSocialLink = {
  label: string;
  icon: IconType;
  href: string;
};
