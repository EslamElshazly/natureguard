// List of contact details for email, phone, and office.
import { contactInfo } from "@/data/contact";

export function ContactInfo() {
  return (
    <ul className="divide-y divide-line border-y border-line lg:self-start">
      {contactInfo.map((item) => (
        <li key={item.title} className="flex items-start gap-4 py-6">
          <item.icon className="mt-1 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
          <div>
            <h2 className="text-sm text-stone">{item.title}</h2>
            {item.href ? (
              <a href={item.href} className="text-lg font-semibold text-ink underline-offset-4 transition-colors hover:text-forest hover:underline">
                {item.value}
              </a>
            ) : (
              <p className="text-lg font-semibold text-ink">{item.value}</p>
            )}
            <p className="mt-1 text-sm text-stone">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
