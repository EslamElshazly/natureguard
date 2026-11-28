import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { UpdatePasswordForm } from "@/components/auth/update-password-form";
import { getCurrentUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "New Password" };

export default async function UpdatePasswordPage() {
  if (!(await getCurrentUser())) redirect("/forgot-password");
  return (
    <AuthShell>
      <UpdatePasswordForm />
    </AuthShell>
  );
}
