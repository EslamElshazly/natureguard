// Photo credits: the author, licence and source of every openly licensed photo on the site.
import type { Metadata } from "next";
import { photoCredits } from "@/data/credits";

export const metadata: Metadata = { title: "Photo credits" };

const link = "text-forest underline underline-offset-4 hover:text-forest-dark";

export default function CreditsPage() {
  return (
    <div className="shell max-w-4xl py-14 md:py-20">
      <h1 className="heading-page text-ink">Photo credits</h1>
      <p className="mt-4 max-w-2xl text-lg text-stone">
        These photos are shared by their authors under open licences. We resized them to fit the site.
      </p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {photoCredits.map((credit) => (
          <li key={credit.subject} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
            <a href={credit.source} target="_blank" rel="noopener noreferrer" className={link}>
              {credit.subject}
            </a>
            <span className="text-sm text-stone">
              {credit.author},{" "}
              <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className={link}>
                {credit.license}
              </a>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
