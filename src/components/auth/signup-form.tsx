"use client";
// Signup form with name, email, password, and terms checkbox, validated with react-hook-form.
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm, type RegisterOptions, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { safeNext } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/client";
import type { SignupValues } from "@/types/forms";

const signupFields: {
  name: "name" | "email" | "password";
  label: string;
  type: string;
  placeholder: string;
  rules: RegisterOptions<SignupValues, "name" | "email" | "password">;
}[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    placeholder: "Enter your name",
    rules: {
      required: "Name is required",
      minLength: { value: 2, message: "Name must be at least 2 characters" },
    },
  },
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
    placeholder: "Create a password",
    rules: {
      required: "Password is required",
      minLength: { value: 8, message: "Password must be at least 8 characters" },
      pattern: { value: /^(?=.*[A-Za-z])(?=.*\d).+$/, message: "Use at least one letter and one number" },
    },
  },
];

export function SignupForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [message, setMessage] = useState<{ text: string; tone: "error" | "info" } | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    defaultValues: { name: "", email: "", password: "", terms: false },
  });

  const onSubmit: SubmitHandler<SignupValues> = async (values) => {
    setMessage(null);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.name.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) {
      setMessage({
        tone: "error",
        text: error.code === "user_already_exists" ? "An account with this email already exists." : error.message,
      });
      return;
    }
    if (data.session) {
      router.replace(next);
      router.refresh();
      return;
    }
    setMessage({ tone: "info", text: `Almost there! We sent a confirmation link to ${values.email}.` });
  };

  return (
    <div className="w-full max-w-[404px] space-y-6">
      <h1 className="heading-section text-ink">Get Started Now</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {signupFields.map((item) => (
          <Field key={item.name} data-invalid={!!errors[item.name]}>
            <FieldLabel htmlFor={item.name} className="text-sm">
              {item.label}
            </FieldLabel>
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

        <Field data-invalid={!!errors.terms}>
          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              className="h-4 w-4 accent-forest"
              {...register("terms", { validate: (value) => value || "You must accept the terms & policy" })}
            />
            I agree to the <span className="underline">terms &amp; policy</span>
          </label>
          {errors.terms && <FieldError errors={[errors.terms]} />}
        </Field>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? "Creating account..." : "Sign up"}
        </Button>

        {message && (
          <p role="alert" className={message.tone === "error" ? "text-sm text-red-600" : "text-sm text-forest"}>
            {message.text}
          </p>
        )}
      </form>

      <p className="text-center text-sm text-ink">
        Have an account?{" "}
        <Link href="/login" className="font-medium text-forest hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
