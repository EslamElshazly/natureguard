"use client";
// Sets a new password after the user opened the reset link (which signed them in).
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export function UpdatePasswordForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{ password: string }>({ defaultValues: { password: "" } });

  const onSubmit = async ({ password }: { password: string }) => {
    setError("");
    const { error: updateError } = await createClient().auth.updateUser({ password });
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.replace("/events");
    router.refresh();
  };

  return (
    <div className="w-full max-w-[404px] space-y-6">
      <h1 className="text-3xl font-medium text-black">Choose a new password</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password" className="text-sm">
            New password
          </FieldLabel>
          <Input
            id="password"
            type="password"
            className="h-9 rounded-[10px] border-[#D9D9D9]"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
              pattern: { value: /^(?=.*[A-Za-z])(?=.*\d).+$/, message: "Use at least one letter and one number" },
            })}
          />
          {errors.password && <FieldError errors={[errors.password]} />}
        </Field>
        <Button type="submit" disabled={isSubmitting} className="h-9 w-full rounded-[10px] bg-[#3A5B22] text-[13px] font-bold hover:bg-[#2F4A1B]">
          {isSubmitting ? "Saving..." : "Save password"}
        </Button>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      </form>
    </div>
  );
}
