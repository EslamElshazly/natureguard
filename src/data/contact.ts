// Contact details shown on the contact page.
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import type { ContactInfoItem } from "@/types/contact";

export const contactInfo: ContactInfoItem[] = [
  { title: "Email", value: "hello@natureguard.com", description: "We reply within one working day.", icon: FaEnvelope },
  { title: "Phone", value: "+90 212 000 00 00", description: "Mon to Fri, 09:00 to 18:00.", icon: FaPhone },
  { title: "Office", value: "Istanbul, Turkey", description: "Visits by appointment only.", icon: FaMapMarkerAlt },
];
