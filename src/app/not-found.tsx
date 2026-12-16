// Friendly page shown when a URL does not match any route.
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-24 text-center">
      <h1 className="heading-section text-ink">Page not found</h1>
      <p className="text-stone">The trail you are looking for does not exist.</p>
      <Link href="/" className="rounded-md bg-forest px-5 py-3 text-sm font-medium text-white">
        Back to home
      </Link>
    </div>
  );
}
