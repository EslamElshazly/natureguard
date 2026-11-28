"use client";
// Contact form with name, email, subject, and message, validated with react-hook-form.
import { useState } from "react";
import { useForm, type RegisterOptions, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit: SubmitHandler<ContactValues> = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-md lg:col-span-2">
      <h2 className="mb-6 text-2xl font-semibold text-[#1E2939]">Send us a message</h2>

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

        <Button type="submit" className="w-full">
          Send message
        </Button>

        {submitted && (
          <p className="text-sm text-[#16A34A]">
            Thanks for your message. Sending will work once the backend is connected.
          </p>
        )}
      </form>
    </div>
  );
}
