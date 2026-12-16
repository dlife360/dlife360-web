"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { submitContact } from "@/app/actions";
import { contactRoles } from "@/lib/forms/options";
import { contactSchema, type ContactValues } from "@/lib/forms/schemas";
import { track } from "@/lib/track";
import { ChoiceField, CountedField, TextField } from "./fields";
import { Spam } from "./Spam";
import { ThankYou } from "./ThankYou";

export function ContactForm() {
  const form = useForm<ContactValues>({ resolver: zodResolver(contactSchema), defaultValues: { fullName: "", email: "", iam: "Brand", message: "" } });
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");
  const token = useRef("");
  const honeypot = useRef<HTMLInputElement>(null);
  const onToken = useCallback((t: string) => { token.current = t; }, []);
  const busy = form.formState.isSubmitting;

  const submit = (event: React.FormEvent) =>
    form.handleSubmit(async (values) => {
      setError("");
      const data = new FormData();
      data.set("payload", JSON.stringify(values));
      data.set("turnstile", token.current);
      data.set("company_url", honeypot.current?.value ?? "");
      try {
        const result = await submitContact(data);
        if (result.ok) {
          track("contact_submitted", { sender_type: values.iam.toLowerCase() });
          setSent(result.reference);
        } else setError(result.error);
      } catch {
        setError("We couldn't reach the server. Check your connection and try again.");
      }
    })(event);

  if (sent)
    return (
      <ThankYou
        title="Thank you. Your message is sent."
        text="Thanks for writing to DLife360. We usually reply within one working day, by email."
        reference={sent}
        steps={["Message received", "Our team reads it and picks it up.", "You get a reply by email."]}
        links={[{ href: "/", label: "Back to home" }, { href: "/agencies", label: "Browse agencies" }]}
      />
    );

  return (
    <FormProvider {...form}>
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <h2 className="t-h3">Send us a message</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <TextField name="fullName" label="Full name" placeholder="e.g. Anjali Menon" autoComplete="name" />
          <TextField name="email" label="Email" type="email" placeholder="name@company.com" autoComplete="email" />
        </div>
        <ChoiceField name="iam" label="I am a" options={contactRoles} />
        <CountedField name="message" label="Message" area max={2000} placeholder="How can we help?" />
        <Spam onToken={onToken} honeypot={honeypot} />
        {error && <p role="alert" className="rounded-xl border border-danger p-4 text-danger">{error}</p>}
        <button type="submit" disabled={busy} className="whitespace-nowrap min-h-12 w-full rounded-full bg-dark px-7 font-medium text-white hover:bg-purple disabled:opacity-60 md:w-fit">
          {busy ? "Sending…" : "Send message"}
        </button>
      </form>
    </FormProvider>
  );
}
