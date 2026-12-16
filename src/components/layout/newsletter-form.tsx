"use client";
// Footer form that adds an email address to the newsletter list.
import { useState, type FormEvent } from "react";
import { apiFetch, errorMessage } from "@/lib/api";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    setStatus("sending");
    setError("");
    try {
      await apiFetch("/newsletter", { method: "POST", body: { email } });
      form.reset();
      setStatus("done");
    } catch (err) {
      setError(errorMessage(err));
      setStatus("idle");
    }
  };

  return (
    <div className="space-y-3">
      <form onSubmit={submit} className="flex items-center rounded-lg bg-white p-1 text-ink focus-within:ring-3 focus-within:ring-white/40">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className="h-10 w-full min-w-0 bg-transparent px-3 text-sm outline-none placeholder:text-stone"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="h-10 cursor-pointer rounded-md bg-forest px-4 text-sm font-medium text-white transition-colors hover:bg-forest-dark disabled:opacity-60"
        >
          {status === "sending" ? "Sending" : "Send"}
        </button>
      </form>
      <p role="status" className="text-sm text-white/80">
        {status === "done" ? "You are on the list. Thanks for joining!" : error}
      </p>
    </div>
  );
}
