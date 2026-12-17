"use client";

import { useCallback, useId, useRef, useState } from "react";
import { submitReportEmail } from "@/app/actions";
import { inputClass } from "@/components/forms/fields";
import { Spam } from "@/components/forms/Spam";
import { reportEmailSchema } from "@/lib/forms/survey";
import { track } from "@/lib/track";

/** Sign-up for the report. It is sent and stored separately from the survey answers. */
export function ReportEmail({ label, note, dark }: { label: string; note: string; dark?: boolean }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const token = useRef("");
  const honeypot = useRef<HTMLInputElement>(null);
  const onToken = useCallback((t: string) => { token.current = t; }, []);
  const quiet = dark ? "text-white/70" : "text-muted";

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = reportEmailSchema.safeParse(email);
    if (!parsed.success) return setError("Enter a valid email address.");
    setError("");
    setState("busy");
    const data = new FormData();
    data.set("email", parsed.data);
    data.set("turnstile", token.current);
    data.set("company_url", honeypot.current?.value ?? "");
    const result = await submitReportEmail(data).catch(() => ({ ok: false as const, error: "We couldn't reach the server. Check your connection and try again." }));
    if (result.ok) {
      track("survey_report_signup");
      setState("done");
    } else {
      setError(result.error);
      setState("idle");
    }
  };

  if (state === "done") return <p role="status" className="font-medium">You&apos;re on the list. We&apos;ll email you when the report is out.</p>;

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3">
      <label htmlFor={id} className="font-medium">{label}</label>
      <div className={`flex gap-3 ${dark ? "flex-col" : "flex-col sm:flex-row"}`}>
        <input id={id} type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(error)} aria-describedby={`${id}-msg`} className={`${inputClass} min-w-0 flex-1 text-dark`} />
        <button type="submit" disabled={state === "busy"} className={`min-h-12 whitespace-nowrap rounded-full px-6 font-medium text-white disabled:opacity-60 ${dark ? "bg-purple hover:bg-blue" : "bg-dark hover:bg-purple"}`}>
          {state === "busy" ? "Sending…" : "Notify me"}
        </button>
      </div>
      <Spam onToken={onToken} honeypot={honeypot} />
      {error && <p role="alert" className={`t-small ${dark ? "text-white" : "text-danger"}`}>{error}</p>}
      <p id={`${id}-msg`} className={`t-small ${quiet}`}>{note}</p>
    </form>
  );
}
