"use client";
// Contact form with name, email, subject, and message, validated with react-hook-form.
import { useState } from "react";
import { useForm, type RegisterOptions, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { apiFetch, errorMessage } from "@/lib/api";
import type { ContactValues } from "@/types/forms";

type ContactField = {
  name: keyof ContactValues;
  label: string;
  inputType: "text" | "email" | "textarea";
  placeholder: string;
  rules: RegisterOptions<ContactValues, keyof ContactValues>;
};

const contactFields: ContactField[] = [
  {
    name: "name",
    label: "Full name",
    inputType: "text",
    placeholder: "Your name",
    rules: {
      required: "Name is required",
      minLength: { value: 2, message: "Name must be at least 2 characters" },
    },
  },
  {
    name: "email",
    label: "Email",
    inputType: "email",
    placeholder: "you@example.com",
    rules: {
      required: "Email is required",
      pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
    },
  },
  {
    name: "subject",
    label: "Subject",
    inputType: "text",
    placeholder: "What is your question about?",
    rules: { required: "Subject is required" },
  },
  {
    name: "message",
    label: "Message",
    inputType: "textarea",
    placeholder: "Write your message here",
    rules: {
      required: "Message is required",
      minLength: { value: 10, message: "Message must be at least 10 characters" },
    },
  },
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit: SubmitHandler<ContactValues> = async (values) => {
    setError("");
    setSubmitted(false);
    try {
      await apiFetch("/contact", { method: "POST", body: values });
      setSubmitted(true);
      reset();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div>
      <h2 className="heading-section mb-8 text-ink">Send us a message</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {contactFields.map((item) => (
          <Field key={item.name} data-invalid={!!errors[item.name]}>
            <FieldLabel htmlFor={item.name}>{item.label}</FieldLabel>

            {item.inputType === "textarea" ? (
              <Textarea
                id={item.name}
                placeholder={item.placeholder}
                aria-invalid={!!errors[item.name]}
                {...register(item.name, item.rules)}
              />
            ) : (
              <Input
                id={item.name}
                type={item.inputType}
                placeholder={item.placeholder}
                aria-invalid={!!errors[item.name]}
                {...register(item.name, item.rules)}
              />
            )}

            {errors[item.name] && <FieldError errors={[errors[item.name]]} />}
          </Field>
        ))}

        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send message"}
        </Button>

        {submitted && (
          <p role="status" className="rounded-lg bg-moss p-4 text-forest">
            Message sent. We will reply to your email within one working day.
          </p>
        )}
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
