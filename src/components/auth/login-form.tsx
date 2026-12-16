"use client";
// Login form with email and password fields, validated with react-hook-form.
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm, type RegisterOptions, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { safeNext } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/client";
import type { LoginValues } from "@/types/forms";

const loginFields: {
  name: "email" | "password";
  label: string;
  type: string;
  placeholder: string;
  rules: RegisterOptions<LoginValues, "email" | "password">;
}[] = [
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "Enter your email",
    rules: {
      required: "Email is required",
      pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
    },
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    rules: {
      required: "Password is required",
      minLength: { value: 6, message: "Password must be at least 6 characters" },
    },
  },
];

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const [message, setMessage] = useState(
    searchParams.get("error") === "link" ? "That link is invalid or has expired. Please try again." : ""
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit: SubmitHandler<LoginValues> = async (values) => {
    setMessage("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email: values.email, password: values.password });
    if (error) {
      setMessage(
        error.code === "email_not_confirmed"
          ? "Please confirm your email first. Check your inbox for the link."
          : "Wrong email or password."
      );
      return;
    }
    router.replace(next);
    router.refresh();
  };

  return (
    <div className="w-full max-w-[404px] space-y-6">
      <div className="space-y-2">
        <h1 className="heading-section text-ink">Welcome back!</h1>
        <p className="text-base text-ink">Enter your email and password to open your account.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {loginFields.map((item) => (
          <Field key={item.name} data-invalid={!!errors[item.name]}>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor={item.name} className="text-sm">
                {item.label}
              </FieldLabel>
              {item.name === "password" && (
                <Link href="/forgot-password" className="text-xs text-forest hover:underline">
                  Forgot password?
                </Link>
              )}
            </div>
            <Input
              id={item.name}
              type={item.type}
              placeholder={item.placeholder}
              aria-invalid={!!errors[item.name]}
              className="placeholder:text-stone"
              {...register(item.name, item.rules)}
            />
            {errors[item.name] && <FieldError errors={[errors[item.name]]} />}
          </Field>
        ))}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </Button>

        {message && (
          <p role="alert" className="text-sm text-red-600">
            {message}
          </p>
        )}
      </form>

      <p className="text-center text-sm text-ink">
        Don&apos;t have an account?{" "}
        <Link href={`/signup${next !== "/events" ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-medium text-forest hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
