// List of contact detail cards for email, phone, and office.
import { contactInfo } from "@/data/contact";

export function ContactInfo() {
  return (
    <div className="space-y-4">
      {contactInfo.map((item) => (
        <div key={item.title} className="flex items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50">
            <item.icon className="h-5 w-5 text-[#16A34A]" />
          </div>
          <div>
            <h2 className="font-semibold text-[#1E2939]">{item.title}</h2>
            <p className="text-sm font-medium text-[#364153]">{item.value}</p>
            <p className="mt-1 text-sm text-[#6A7282]">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
