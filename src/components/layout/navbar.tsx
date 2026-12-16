"use client";
// Top navigation bar: page links, the signed-in state, and a menu for small screens.
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { PendingDot } from "@/components/layout/pending-dot";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/data/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type NavbarProps = { user: { email: string; organizer: boolean } | null };

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const signOut = async () => {
    await createClient().auth.signOut();
    setOpen(false);
    router.replace("/");
    router.refresh();
  };

  const authPages = ["/", "/login", "/signup", "/forgot-password", "/update-password"];
  const loginHref = pathname && !authPages.includes(pathname) ? `/login?next=${encodeURIComponent(pathname)}` : "/login";

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(`${href}/`));
  const close = () => setOpen(false);
  const textLink = "inline-flex min-h-11 items-center text-sm font-medium whitespace-nowrap transition-colors";

  const authLinks = user ? (
    <>
      {user.organizer && (
        <Link href="/organizer" onClick={close} className={cn(textLink, isActive("/organizer") ? "text-forest" : "text-stone hover:text-ink")}>
          Organizer
        </Link>
      )}
      <Link href="/bookings" onClick={close} className={cn(textLink, isActive("/bookings") ? "text-forest" : "text-stone hover:text-ink")}>
        My bookings
      </Link>
      <button type="button" onClick={signOut} className={buttonVariants({ variant: "outline", size: "sm" })}>
        Sign out
      </button>
    </>
  ) : (
    <>
      <Link href={loginHref} onClick={close} className={cn(textLink, "text-ink-soft hover:text-forest")}>
        Log in
      </Link>
      <Link href="/signup" onClick={close} className={buttonVariants({ size: "sm" })}>
        Sign up
      </Link>
    </>
  );

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 w-full border-b border-line/70 bg-white/90 backdrop-blur-md"
    >
      <div className="shell flex h-16 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={close} className="justify-self-start text-ink">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-colors",
                    isActive(link.href) ? "bg-moss text-forest" : "text-stone hover:text-ink"
                  )}
                >
                  {link.label}
                  <PendingDot className="absolute right-1 top-1.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 justify-self-end lg:flex">{authLinks}</div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full grid overflow-hidden bg-white shadow-lg transition-[grid-template-rows,visibility] duration-300 ease-out-soft lg:hidden",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        )}
      >
        <nav aria-label="Mobile" className="min-h-0">
          <ul className="shell flex flex-col pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center rounded-lg px-3 text-base font-medium",
                    isActive(link.href) ? "bg-moss text-forest" : "text-ink-soft"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="shell pt-3 pb-5">
            <div className="flex flex-wrap items-center gap-6 border-t border-line px-3 pt-4">{authLinks}</div>
          </div>
        </nav>
      </div>
    </header>
  );
}
