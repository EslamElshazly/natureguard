// Friendly page shown when a URL does not match any route.
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold text-[#1E2939]">Page not found</h1>
      <p className="text-[#6A7282]">The trail you are looking for does not exist.</p>
      <Link href="/" className="rounded-md bg-[#3F7D4E] px-5 py-3 text-sm font-medium text-white">
        Back to home
      </Link>
    </div>
  );
}
