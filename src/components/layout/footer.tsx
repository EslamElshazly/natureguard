// Site footer with the call to action banner, quick links, contact details, and copyright.
import Image from "next/image";
import Link from "next/link";
import landscape from "@images/images/landscape.jpg";
import { footerContactLines, footerCopyright, footerSocialLinks } from "@/data/footer";
import { navLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-white">
      <div className="relative w-full overflow-hidden">
        <Image src={landscape} alt="Mossy cliffs above a winding river valley" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative flex flex-col items-center gap-6 px-6 py-24 text-center">
          <h2 className="max-w-3xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            Ready For Your Next Adventure?
          </h2>
          <p className="text-lg text-white/90">Let&apos;s start planning your hike today!</p>
          <Link href="/events" className="rounded-md bg-white px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-100">
            Explore Now
          </Link>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
          <div className="flex flex-col gap-6">
            <h3 className="text-xl font-semibold">NatureGuard</h3>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
              Explore Istanbul&apos;s forests, hills, and campsites with a community that plans every detail for you.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold">Follow Us</h4>
            <ul className="flex gap-3">
              {footerSocialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 text-xs font-medium transition-colors hover:bg-white hover:text-black"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-zinc-400">
              Get the latest hiking and camping news straight to your inbox.
            </p>
            <form className="flex items-center justify-between rounded-md bg-white pl-4 text-black">
              <input type="email" placeholder="Enter your email" className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-zinc-500" />
              <button type="submit" className="px-4 py-3 text-sm font-medium">
                Send
              </button>
            </form>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-10 md:flex-row md:items-end md:justify-between">
          <ul className="flex flex-col gap-3">
            {footerContactLines.map((item) => (
              <li key={item.text} className="flex items-center gap-3 text-sm text-zinc-400">
                <item.icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-zinc-500">{footerCopyright}</p>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1/3 select-none text-center text-[12rem] font-bold leading-none text-white/5 md:text-[16rem]">
          NATUREGUARD
        </div>
      </div>
    </footer>
  );
}
