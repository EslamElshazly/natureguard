// Site footer with the call to action banner, quick links, contact details, and copyright.
import Image from "next/image";
import Link from "next/link";
import camp from "@images/images/places/aladaglar.jpg";
import { Logo } from "@/components/layout/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { buttonVariants } from "@/components/ui/button";
import { footerContactLines, footerCopyright, footerSocialLinks } from "@/data/footer";
import { navLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="w-full bg-night text-white">
      <div className="relative w-full overflow-hidden">
        <Image
          src={camp}
          alt="A lit tent and campfire under the Milky Way in the Aladağlar mountains"
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/30" />

        <div className="relative flex flex-col items-center gap-5 px-6 py-28 text-center md:py-36">
          <h2 className="heading-page max-w-3xl">Ready For Your Next Adventure?</h2>
          <p className="text-lg text-white/90">Let&apos;s start planning your hike today!</p>
          <Link
            href="/events"
            className={cn(buttonVariants({ size: "lg" }), "mt-2 bg-white text-ink hover:bg-moss focus-visible:outline-white")}
          >
            Explore Now
          </Link>
        </div>
      </div>

      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.5fr]">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-white/75">
            Explore Istanbul&apos;s forests, hills, and campsites with a community that plans every detail for you.
          </p>
          <ul className="flex gap-3" aria-label="Follow us">
            {footerSocialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-ink focus-visible:outline-white"
                >
                  <social.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>
          <ul className="mt-3 flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-1.5 text-sm text-white/75 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Contact</h3>
          <ul className="mt-3 flex flex-col">
            {footerContactLines.map((item) => (
              <li key={item.text} className="flex items-center gap-3 py-1.5 text-sm text-white/75">
                <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {item.href ? (
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-white/75">Get the latest hiking and camping news straight to your inbox.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-white/15 py-6 text-sm text-white/70 sm:flex-row sm:justify-between">
        <p>{footerCopyright}</p>
        <Link href="/credits" className="transition-colors hover:text-white">
          Photo credits
        </Link>
      </div>
    </footer>
  );
}
