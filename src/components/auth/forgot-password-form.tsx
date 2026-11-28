"use client";
// Sends a password reset link. The answer is the same whether or not the email exists.
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{ email: string }>({ defaultValues: { email: "" } });

  const onSubmit = async ({ email }: { email: string }) => {
    setError("");
    const { error: resetError } = await createClient().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/update-password`,
    });
    if (resetError && resetError.status === 429) {
      setError("Too many requests. Please wait a minute and try again.");
      return;
    }
    setSent(true);
  };

  return (
    <div className="w-full max-w-[404px] space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-medium text-black">Forgot your password?</h1>
        <p className="text-base text-black">Enter your email and we will send you a reset link.</p>
      </div>

      {sent ? (
        <p className="text-sm text-[#3F7D4E]">If an account exists for that email, a reset link is on its way.</p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email" className="text-sm">
              Email address
            </FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="h-9 rounded-[10px] border-[#D9D9D9] placeholder:text-[#D9D9D9]"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
              })}
            />
            {errors.email && <FieldError errors={[errors.email]} />}
          </Field>
          <Button type="submit" disabled={isSubmitting} className="h-9 w-full rounded-[10px] bg-[#3A5B22] text-[13px] font-bold hover:bg-[#2F4A1B]">
            {isSubmitting ? "Sending..." : "Send reset link"}
          </Button>
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        </form>
      )}

      <p className="text-center text-sm text-black">
        <Link href="/login" className="font-medium text-[#0F3DDE] hover:underline">
          Back to login
        </Link>
      </p>
    </div>
  );
}
