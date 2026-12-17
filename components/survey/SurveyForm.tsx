"use client";

import { ArrowLeft, ArrowRight, Check, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { FormProvider, useFormContext, useWatch } from "react-hook-form";
import { submitSurvey } from "@/app/actions";
import { inputClass, SelectField, TextField } from "@/components/forms/fields";
import { Spam } from "@/components/forms/Spam";
import { useWizard } from "@/components/forms/useWizard";
import { site } from "@/content/site";
import { OTHER_ROLE, surveyOptions as o, surveySteps, type SurveyValues } from "@/lib/forms/survey";
import { track } from "@/lib/track";
import { ReportEmail } from "./ReportEmail";

const titles = ["About your role", "Your pay", "Your work"];
const nextLabels = ["Next: your pay", "Next: your work", "Submit anonymously"];
const shareUrl = `${site.url}/salary-survey`;
const grid = "grid gap-5 sm:grid-cols-2";

function useError(name: string) {
  const { formState: { errors } } = useFormContext();
  return (errors[name] as { message?: string } | undefined)?.message;
}

function Choices({ name, label, hint, options }: { name: string; label: string; hint?: string; options: string[] }) {
  const id = useId();
  const error = useError(name);
  const { register } = useFormContext();
  return (
    <fieldset aria-describedby={`${id}-msg`}>
      <legend className="mb-3 font-medium leading-6">{label}{hint && <span className="font-normal text-muted"> {hint}</span>}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((v) => (
          <label key={v} className="flex min-h-12 min-w-16 cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-dark/15 bg-white px-4 hover:border-purple has-checked:border-purple has-checked:bg-purple-10">
            <input type="radio" value={v} className="size-4.5 shrink-0 accent-purple" {...register(name)} />
            {v}
          </label>
        ))}
      </div>
      {error && <p id={`${id}-msg`} role="alert" className="t-small mt-2 text-danger">{error}</p>}
    </fieldset>
  );
}

function RoleField() {
  const id = useId();
  const error = useError("role");
  const { register } = useFormContext();
  const role = useWatch({ name: "role" }) as string;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-medium">Which best describes your current job role?</label>
      <p id={`${id}-hint`} className="t-small text-muted">Pick the closest match to your day-to-day work, not your official title.</p>
      <div className="relative">
        <select id={id} className={`${inputClass} appearance-none pr-10`} aria-invalid={Boolean(error)} aria-describedby={`${id}-hint`} {...register("role")}>
          <option value="">Select your role</option>
          {o.roles.map(([group, list]) => (
            <optgroup key={group} label={group}>
              {list.map((r) => <option key={r} value={r}>{r}</option>)}
            </optgroup>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" aria-hidden />
      </div>
      {error && <p role="alert" className="t-small text-danger">{error}</p>}
      {role === OTHER_ROLE && <TextField name="otherRole" label="Your role" placeholder="Type your role" maxLength={80} />}
    </div>
  );
}

function Fields({ step }: { step: number }): ReactNode {
  if (step === 0)
    return (
      <>
        <Choices name="screen" label="Do you currently work in digital marketing in Kerala, or for a Kerala company?" options={o.screen} />
        <RoleField />
        <Choices name="seniority" label="Seniority" options={o.seniority} />
        <div className={grid}>
          <SelectField name="experience" label="Total experience in digital marketing" placeholder="Select" options={o.experience} />
          <SelectField name="employment" label="Employment type" placeholder="Select" options={o.employment} />
        </div>
        <Choices name="employer" label="Where do you work?" options={o.employer} />
      </>
    );
  if (step === 1)
    return (
      <>
        <SelectField name="salary" label="Monthly gross salary (before tax and deductions)" hint="Freelancers: your average monthly earnings over the last 6 months." placeholder="Select a range" options={o.salary} />
        <Choices name="bonus" label="Do you get bonuses or incentives?" options={o.bonus} />
        <Choices name="workDays" label="Which days do you work in a typical week?" options={o.workDays} />
      </>
    );
  return (
    <>
      <div className={grid}>
        <SelectField name="district" label="District you work in" placeholder="Select" options={o.district} />
        <SelectField name="leave" label="Paid leave days per year" placeholder="Select" options={o.leave} />
      </div>
      <Choices name="mode" label="How do you work?" options={o.mode} />
      <Choices name="overtime" label="When you work overtime, are you compensated?" options={o.overtime} />
      <Choices name="satisfaction" label="How satisfied are you with your job?" hint="(1 = not at all, 5 = very)" options={o.satisfaction} />
      <Choices name="switching" label="Do you plan to switch jobs in the next 12 months?" options={o.switching} />
    </>
  );
}

const pill = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-dark/20 bg-white px-5 font-medium hover:border-purple";

function Done() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "center" });
  }, []);
  const share = `What are Kerala's digital marketers really paid? Take the anonymous salary survey: ${shareUrl}`;
  return (
    <div className="flex flex-col items-start gap-5 p-6 lg:p-8">
      <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-purple text-white"><Check className="size-7" /></span>
      <h2 ref={heading} tabIndex={-1} className="t-h2 outline-none">Thank you. Your answers are in.</h2>
      <p className="max-w-xl text-muted">You&apos;ve helped make salaries in Kerala&apos;s digital marketing industry a little more transparent. Nothing you shared can be traced back to you.</p>
      <div className="w-full rounded-2xl bg-grey p-5">
        <ReportEmail label="Want the report in your inbox? (optional)" note="Saved on a separate list and never linked to your survey answers." />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-muted">More answers make a better report.</p>
        <a className={pill} href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        <button type="button" className={pill} onClick={() => navigator.clipboard.writeText(shareUrl).then(() => setCopied(true), () => {})}>
          <span role="status">{copied ? "Link copied" : "Copy link"}</span>
        </button>
      </div>
    </div>
  );
}

export function SurveyForm() {
  const { form, step, setStep, restored, clear } = useWizard<SurveyValues>("dlife360-salary-survey", surveySteps, { screen: "", role: "", otherRole: "", seniority: "", experience: "", employment: "", employer: "", salary: "", bonus: "", workDays: "", district: "", leave: "", mode: "", overtime: "", satisfaction: "", switching: "" });
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const token = useRef("");
  const honeypot = useRef<HTMLInputElement>(null);
  const onToken = useCallback((t: string) => { token.current = t; }, []);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const busy = form.formState.isSubmitting;

  // After Back or Next, take the person to the top of the new step.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }, [step]);
  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const submit = (event: React.FormEvent) =>
    form.handleSubmit(async (values) => {
      setError("");
      if (step < 2) return go(step + 1);
      const data = new FormData();
      data.set("payload", JSON.stringify(values));
      data.set("turnstile", token.current);
      data.set("company_url", honeypot.current?.value ?? "");
      try {
        const result = await submitSurvey(data);
        if (!result.ok) return setError(result.error);
        track("survey_submitted"); // no answers are sent to analytics
        clear();
        setDone(true);
      } catch {
        setError("We couldn't reach the server. Check your connection and try again.");
      }
    })(event);

  if (done) return <Done />;

  return (
    <FormProvider {...form}>
      <div className="flex flex-col gap-3 px-5 pt-6 lg:px-8">
        <p className="t-small flex justify-between gap-3 font-medium text-muted"><span>{titles[step]}</span><span>Step {step + 1} of 3</span></p>
        <div role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label="Survey progress" className="h-1.5 overflow-hidden rounded-full bg-dark/10">
          <div className="h-full rounded-full bg-gradient-to-r from-pink via-purple to-blue transition-all" style={{ width: `${((step + 1) / 3) * 100}%` }} />
        </div>
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-7 p-5 lg:p-8">
        <h2 ref={heading} tabIndex={-1} className="t-h2 scroll-mt-6 outline-none">{titles[step]}</h2>
        <Fields step={step} />
        {step === 2 && <Spam onToken={onToken} honeypot={honeypot} />}
        {error && <p role="alert" className="rounded-xl border border-danger p-4 text-danger">{error}</p>}
        <div className={`flex gap-3 border-t border-line pt-5 ${step ? "justify-between" : "justify-end"}`}>
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)} disabled={busy} className={pill}><ArrowLeft className="size-4" aria-hidden />Back</button>
          )}
          <button type="submit" disabled={busy || !restored} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-dark px-6 font-medium text-white hover:bg-purple disabled:opacity-60">
            {busy ? "Sending…" : nextLabels[step]}
            {!busy && <ArrowRight className="size-4" aria-hidden />}
          </button>
        </div>
      </form>
    </FormProvider>
  );
}
