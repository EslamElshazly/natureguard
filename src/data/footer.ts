// Footer contact lines, social links, and copyright text.
import { Mail, MapPin, Phone } from "lucide-react";
import type { FooterContactLine, FooterSocialLink } from "@/types/navigation";

export const footerContactLines: FooterContactLine[] = [
  { icon: MapPin, text: "Istanbul, Turkey" },
  { icon: Phone, text: "+90 212 000 00 00" },
  { icon: Mail, text: "hello@natureguard.com" },
];

export const footerSocialLinks: FooterSocialLink[] = [
  { label: "FB", href: "https://facebook.com" },
  { label: "IN", href: "https://linkedin.com" },
  { label: "IG", href: "https://instagram.com" },
];

export const footerCopyright = "© 2026 NatureGuard. All rights reserved.";
