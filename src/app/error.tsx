"use client";
// Shown when a page fails to load, with a way to try again.
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="shell flex flex-col items-center gap-5 py-32 text-center">
      <h1 className="heading-section text-ink">This page could not load</h1>
      <p className="max-w-md text-stone">The connection to our server was interrupted. Check your internet and try again.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
