"use client";
// Top navigation bar: page links, the signed-in state, and a menu for small screens.
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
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

  const authLinks = user ? (
    <>
      {user.organizer && (
        <Link href="/organizer" onClick={() => setOpen(false)} className="text-sm font-medium text-[#8B5E3C] hover:underline">
          Organizer
        </Link>
      )}
      <Link href="/bookings" onClick={() => setOpen(false)} className="text-sm font-medium text-[#3F7D4E] hover:underline">
        My bookings
      </Link>
      <button type="button" onClick={signOut} className="cursor-pointer text-sm text-gray-500 hover:text-black">
        Sign out
      </button>
    </>
  ) : (
    <>
      <Link href={loginHref} onClick={() => setOpen(false)} className="text-sm text-gray-600 hover:text-black">
        Log in
      </Link>
      <Link
        href="/signup"
        onClick={() => setOpen(false)}
        className="rounded-md bg-[#3A5B22] px-4 py-2 text-sm font-medium text-white hover:bg-[#2F4A1B]"
      >
        Sign up
      </Link>
    </>
  );

  return (
    <header className="absolute z-20 w-full bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:grid md:grid-cols-3">
        <Link href="/" className="justify-self-start text-2xl font-bold tracking-tight">
          NatureGuard
        </Link>

        <NavigationMenu className="hidden justify-self-center md:flex">
          <NavigationMenuList className="gap-8">
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink
                  className={cn(
                    "text-sm transition-colors hover:text-black",
                    pathname === link.href ? "font-medium text-black" : "text-gray-500"
                  )}
                  render={<Link href={link.href}>{link.label}</Link>}
                />
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-5 justify-self-end md:flex">{authLinks}</div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="rounded-md p-2 text-gray-700 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gray-100 bg-white px-6 pb-6 pt-2 shadow-md md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn("block py-2 text-sm", pathname === link.href ? "font-medium text-black" : "text-gray-600")}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-5 border-t border-gray-100 pt-4">{authLinks}</div>
        </nav>
      )}
    </header>
  );
}
