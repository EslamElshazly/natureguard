// Server-side helpers for the signed-in user's profile and role.
import { cache } from "react";
import { apiFetch, type ApiProfile } from "@/lib/api";
import { getAccessToken } from "@/lib/supabase/server";

/** The signed-in user's token and profile, loaded once per request. Null when signed out. */
export const getSession = cache(async (): Promise<{ token: string; profile: ApiProfile } | null> => {
  const token = await getAccessToken();
  if (!token) return null;
  try {
    const { data } = await apiFetch<ApiProfile>("/profiles/me", { token });
    return { token, profile: data };
  } catch {
    return null;
  }
});

export function canOrganize(profile: ApiProfile | undefined | null): boolean {
  return !!profile && profile.status === "active" && (profile.role === "organizer" || profile.role === "admin");
}
