// Long-form event text: intro, sections, how-to-join steps, activities, gear, and policy.
import type { EventDetail } from "@/types/event";

function BulletList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-[#1E2939]">{title}</h2>
      <ul className="list-disc space-y-1 pl-5 text-[#364153]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function EventContent({ details }: { details: EventDetail }) {
  return (
    <div className="space-y-8 leading-relaxed text-[#364153]">
      {details.intro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      {details.sections.map((section) => (
        <section key={section.title} className="space-y-3">
          <h2 className="text-lg font-semibold text-[#1E2939]">{section.title}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}

      {details.joinSteps.length > 0 && (
        <div className="rounded-xl border border-[#7DB9E8] bg-[#7DB9E8]/10 p-5">
          <h2 className="mb-4 text-lg font-semibold text-[#1E2939]">How to join this event</h2>
          <ul className="space-y-4">
            {details.joinSteps.map((step) => (
              <li key={step.title}>
                <p className="font-medium text-[#1E2939]">{step.title}</p>
                <p className="text-sm">{step.description}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <BulletList title="Activities Involved" items={details.activities} />
      <BulletList title="Required Gear" items={details.gear} />

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#1E2939]">Attending &amp; Cancellation Policy</h2>
        <p>{details.cancellationPolicy}</p>
      </section>
    </div>
  );
}
