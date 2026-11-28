// Types for navbar links and footer contact lines.
import type { LucideIcon } from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type FooterContactLine = {
  icon: LucideIcon;
  text: string;
};

export type FooterSocialLink = {
  label: string;
  href: string;
};
