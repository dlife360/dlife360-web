"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { submitContribute } from "@/app/actions";
import { checkWriteup, totalError, WRITEUP } from "@/lib/forms/files";
import { contributeSchema, type ContributeValues } from "@/lib/forms/schemas";
import { track } from "@/lib/track";
import { CheckField, TextField } from "./fields";
import { FileDrop } from "./FileDrop";
import { Spam } from "./Spam";
import { ThankYou } from "./ThankYou";

export function ContributeForm({ title, intro }: { title: string; intro: string }) {
  const form = useForm<ContributeValues>({
    resolver: zodResolver(contributeSchema),
    defaultValues: { email: "", firstName: "", lastName: "", company: "", consent: false },
  });
  const [file, setFile] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [sent, setSent] = useState<{ reference: string; name: string } | null>(null);
  const [error, setError] = useState("");
  const token = useRef("");
  const honeypot = useRef<HTMLInputElement>(null);
  const onToken = useCallback((t: string) => { token.current = t; }, []);
  const busy = form.formState.isSubmitting;

  const submit = (event: React.FormEvent) =>
    form.handleSubmit(async (values) => {
      setError("");
      if (!file[0]) return setFileError("Attach your write-up before sending");
      const tooBig = totalError(file);
      if (tooBig) return setFileError(tooBig);
      const data = new FormData();
      data.set("payload", JSON.stringify(values));
      data.set("turnstile", token.current);
      data.set("company_url", honeypot.current?.value ?? "");
      data.set("writeup", file[0]);
      try {
        const result = await submitContribute(data);
        if (result.ok) {
          track("writeup_submitted"); // no names, emails or files are sent to analytics
          setSent({ reference: result.reference, name: values.firstName });
        } else setError(result.error);
      } catch {
        setError("We couldn't reach the server. Check your connection and try again.");
      }
    })(event);

  if (sent)
    return (
      <ThankYou
        title={`Thank you for submitting, ${sent.name}.`}
        text="Your write-up is with our editorial team."
        reference={sent.reference}
        steps={["Write-up received", "Our team reads it. We may edit it before publishing.", "We email you with our decision."]}
        links={[{ href: "/blog", label: "Read the blog" }, { href: "/", label: "Back to home" }]}
      />
    );

  return (
    <FormProvider {...form}>
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h2 className="t-h3">{title}</h2>
          <p className="text-muted">{intro}</p>
        </div>
        <TextField name="email" label="Email" type="email" placeholder="name@company.com" autoComplete="email" />
        <div className="grid gap-5 md:grid-cols-2">
          <TextField name="firstName" label="First name" placeholder="e.g. Anjali" autoComplete="given-name" />
          <TextField name="lastName" label="Last name" placeholder="e.g. Menon" autoComplete="family-name" />
        </div>
        <TextField name="company" label="Company name" placeholder="e.g. Kochi Villas" autoComplete="organization" />
        <FileDrop
          label="Your write-up"
          accept={WRITEUP.extensions.join(",")}
          hint="PDF, DOC or DOCX, up to 10 MB"
          files={file}
          check={checkWriteup}
          onChange={(f) => { setFile(f); setFileError(""); }}
          error={fileError}
        />
        <CheckField name="consent">
          I confirm this is my own work and I agree to the <Link href="/terms" className="text-purple underline">Terms of use</Link> and <Link href="/privacy" className="text-purple underline">Privacy policy</Link>. I understand DLife360 may edit it before publishing.
        </CheckField>
        <Spam onToken={onToken} honeypot={honeypot} />
        {error && <p role="alert" className="rounded-xl border border-danger p-4 text-danger">{error}</p>}
        <button type="submit" disabled={busy} className="min-h-12 w-full whitespace-nowrap rounded-full bg-dark px-7 font-medium text-white hover:bg-purple disabled:opacity-60 md:w-fit">
          {busy ? "Sending…" : "Send write-up"}
        </button>
      </form>
    </FormProvider>
  );
}
