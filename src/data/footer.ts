// Footer contact lines, social links, and copyright text.
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import type { FooterContactLine, FooterSocialLink } from "@/types/navigation";

export const footerContactLines: FooterContactLine[] = [
  { icon: MapPin, text: "Istanbul, Turkey" },
  { icon: Phone, text: "0501 343 5422", href: "tel:+905013435422" },
  { icon: Mail, text: "hello@natureguard.com", href: "mailto:hello@natureguard.com" },
];

export const footerSocialLinks: FooterSocialLink[] = [
  { label: "Facebook", icon: FaFacebookF, href: "https://facebook.com" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "https://linkedin.com" },
  { label: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
];

export const footerCopyright = "© 2026 NatureGuard. All rights reserved.";
