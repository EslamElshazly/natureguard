"use client";
// Calls the API from Client Components with the current Supabase access token.
import { apiFetch } from "@/lib/api";
import { createClient } from "@/lib/supabase/client";

export async function browserToken(): Promise<string | null> {
  const { data } = await createClient().auth.getSession();
  return data.session?.access_token ?? null;
}

export async function authedFetch<T>(path: string, options: Parameters<typeof apiFetch>[1] = {}) {
  return apiFetch<T>(path, { ...options, token: await browserToken() });
}
