"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FormProvider, useFormContext, useWatch } from "react-hook-form";
import { submitListing } from "@/app/actions";
import { plans } from "@/content/plans";
import { checkCaseStudy, checkLogo, totalError } from "@/lib/forms/files";
import * as o from "@/lib/forms/options";
import { listingSteps, type ListingValues } from "@/lib/forms/schemas";
import { CheckField, ChoiceField, CountedField, FormGroup, MultiSelectField, PhoneField, SelectField, TextField } from "./fields";
import { FileDrop } from "./FileDrop";
import { Spam } from "./Spam";
import { useWizard } from "./useWizard";
import { Confirmation, FormCard, WizardLayout, WizardNav, type HowItem } from "./WizardLayout";

const defaults: ListingValues = {
  name: "", website: "", district: "", founded: "", teamSize: "", description: "",
  primaryService: "", otherServices: [], industries: [], projectBudget: "", languages: [],
  portfolio: "", ref1Name: "", ref1Contact: "", ref2Name: "", ref2Contact: "",
  contactName: "", contactRole: "", workEmail: "", dialCode: "+91", whatsapp: "", plan: "free", consent: false, alreadyListed: false, listedAs: "",
};

const steps = [
  { title: "Agency basics", hint: "Name, location and team" },
  { title: "Services and industries", hint: "What you do and for whom" },
  { title: "Work and proof", hint: "Portfolio and references (optional)" },
  { title: "Contact and plan", hint: "How we reach you" },
  { title: "Thank you", hint: "Your application ID and what happens next" },
];
const nextLabels = ["Next: Services", "Next: Work and proof", "Next: Contact and plan", "Submit application"];

const planNotes: Record<string, string> = {
  free: "Directory listing and profile page.",
  verified: "Verified badge and priority in matches, after our team reviews your details.",
};

function PlanPicker() {
  const { register } = useFormContext();
  const selected = useWatch({ name: "plan" });
  return (
    <fieldset className="grid gap-4 md:grid-cols-2">
      <legend className="sr-only">Plan</legend>
      {plans.map((p) => (
        <label key={p.id} className={`flex cursor-pointer flex-col gap-1 rounded-2xl border p-4 ${selected === p.id ? "border-purple bg-purple-10" : "border-line"}`}>
          <span className="flex items-center gap-2.5"><input type="radio" value={p.id} className="size-4.5 accent-purple" {...register("plan")} />{p.name}</span>
          <span className="t-h4 font-semibold">{p.tagline}</span>
          <span className="t-small text-muted">{planNotes[p.id]}</span>
        </label>
      ))}
    </fieldset>
  );
}

export function ListingForm({ how, whatsapp }: { how: HowItem[]; whatsapp: string }) {
  const { form, step, setStep, restored, clear } = useWizard<ListingValues>("dlife360:listing", listingSteps, defaults);
  const [logo, setLogo] = useState<File[]>([]);
  const [studies, setStudies] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [done, setDone] = useState<{ reference: string; name: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const alreadyListed = useWatch({ control: form.control, name: "alreadyListed" });
  const token = useRef("");
  const honeypot = useRef<HTMLInputElement>(null);
  const onToken = useCallback((t: string) => { token.current = t; }, []);

  // The plan buttons on "For agencies" link here with ?plan=free or ?plan=verified.
  useEffect(() => {
    if (!restored) return;
    const plan = new URLSearchParams(window.location.search).get("plan");
    if (plan === "free" || plan === "verified") form.setValue("plan", plan);
  }, [restored, form]);

  const goTo = (n: number) => {
    setError("");
    setFileError("");
    setStep(n);
    window.scrollTo({ top: 0 });
  };

  const needLogo = () => {
    goTo(0);
    setFileError("Add your agency logo. Files aren't saved between visits.");
  };

  const next = (event: React.FormEvent) =>
    form.handleSubmit(async () => {
      setFileError("");
      if (step === 0 && !logo.length) return setFileError("Add your agency logo");
      const tooBig = totalError([...logo, ...studies]);
      if (step === 2 && tooBig) return setFileError(tooBig);
      if (step < 3) return goTo(step + 1);
      if (!logo.length) return needLogo();

      // Check earlier steps too: a restored draft can start on a later step.
      const values = form.getValues();
      const firstBad = listingSteps.findIndex((s) => !s.safeParse(values).success);
      if (firstBad !== -1) return goTo(firstBad);

      setBusy(true);
      setError("");
      const data = new FormData();
      data.set("payload", JSON.stringify(values));
      data.set("turnstile", token.current);
      data.set("company_url", honeypot.current?.value ?? "");
      data.set("logo", logo[0]);
      studies.forEach((f) => data.append("caseStudies", f));
      try {
        const result = await submitListing(data);
        if (result.ok) {
          clear();
          setDone({ reference: result.reference, name: values.name });
          window.scrollTo({ top: 0 });
        } else setError(result.error);
      } catch {
        setError("We couldn't reach the server. Check your connection and try again.");
      } finally {
        setBusy(false);
      }
    })(event);

  return (
    <WizardLayout
      title="List your agency"
      intro="Tell us about your agency. Approved agencies get matched with brands across Kerala."
      sideTitle={step === 0 && !done ? "Completion progress" : "Your application"}
      steps={steps}
      step={done ? 4 : step}
      how={how}
      howNote="Verified listings are checked by our team and get a badge and priority in matches."
    >
      {done ? (
        <Confirmation
          eyebrow="Step 5/5"
          title={`Thanks, ${done.name}. Your application is in.`}
          text="Our team will review your details, portfolio and references within 5 working days. We may WhatsApp you if anything needs clarity."
          idLabel="Application ID"
          reference={done.reference}
          whatsapp={whatsapp}
          steps={["Application submitted", "We verify your registration and portfolio.", "We call one of your client references.", "Your profile goes live in the directory.", "You start receiving brand briefs that fit."]}
        />
      ) : (
        <FormProvider {...form}>
          <form onSubmit={next} noValidate>
            <FormCard
              eyebrow={`Step ${step + 1}/5`}
              title={steps[step].title}
              footer={<WizardNav onBack={step ? () => goTo(step - 1) : undefined} busy={busy} next={nextLabels[step]} />}
            >
              {step === 0 && (
                <>
                  <FormGroup title="Already on DLife 360?">
                    <CheckField name="alreadyListed">My agency is already listed on DLife 360</CheckField>
                    {alreadyListed && <TextField name="listedAs" label="Name as it appears in the directory" placeholder="e.g. Your Agency Name" />}
                  </FormGroup>
                  <FormGroup title="Agency details">
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextField name="name" label="Agency name" placeholder="e.g. Your Agency Name" autoComplete="organization" />
                      <TextField name="website" label="Website" placeholder="https://" inputMode="url" />
                      <SelectField name="district" label="District" placeholder="Select district" options={o.districtOptions} />
                      <TextField name="founded" label="Year founded" placeholder="e.g. 2018" inputMode="numeric" maxLength={4} />
                    </div>
                    <ChoiceField name="teamSize" label="Team size" options={o.teamSizes} />
                    <CountedField name="description" label="Short description" area max={300} placeholder="What does your agency do best? Keep it under 300 characters." />
                  </FormGroup>
                  <FormGroup title="Logo">
                    <FileDrop label="Agency logo" accept="image/png,image/svg+xml" hint="PNG or SVG, square, up to 2 MB" files={logo} check={checkLogo} onChange={(f) => { setLogo(f); setFileError(""); }} error={fileError} />
                  </FormGroup>
                </>
              )}
              {step === 1 && (
                <>
                  <FormGroup title="Services">
                    <SelectField name="primaryService" label="Primary service" placeholder="Select your main service" hint="This decides the category you are listed under." options={o.services} />
                    <MultiSelectField name="otherServices" label="Other services" placeholder="Select up to 4 more" hint="Pick from the 16 DLife 360 categories." options={o.services} max={4} />
                  </FormGroup>
                  <FormGroup title="Clients and budget">
                    <MultiSelectField name="industries" label="Industries you serve" placeholder="e.g. Real estate, Healthcare, Retail" options={o.industries} />
                    <ChoiceField name="projectBudget" label="Typical project budget" options={o.projectBudgets} />
                    <ChoiceField name="languages" label="Languages you work in" type="checkbox" options={o.agencyLanguages} />
                  </FormGroup>
                </>
              )}
              {step === 2 && (
                <>
                  <FormGroup title="Portfolio">
                    <TextField name="portfolio" label="Portfolio link" optional placeholder="https://behance.net/your-agency" inputMode="url" />
                    <FileDrop label="Case studies (optional)" accept="application/pdf" hint="PDF, up to 10 MB each, max 3 files" multiple max={3} files={studies} check={checkCaseStudy} onChange={(f) => { setStudies(f); setFileError(""); }} error={fileError || totalError([...logo, ...studies]) || undefined} />
                  </FormGroup>
                  <FormGroup title="Client references">
                    <p className="t-small text-muted">References and portfolio are optional, but they speed up approval. We may call one reference before approving your profile.</p>
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextField name="ref1Name" optional label="Reference 1: name and company" placeholder="e.g. Rahul, Kochi Villas" />
                      <TextField name="ref1Contact" optional label="Reference 1: phone or email" placeholder="+91" />
                      <TextField name="ref2Name" optional label="Reference 2: name and company" placeholder="e.g. Meera, Thrissur Clinics" />
                      <TextField name="ref2Contact" optional label="Reference 2: phone or email" placeholder="+91" />
                    </div>
                  </FormGroup>
                </>
              )}
              {step === 3 && (
                <>
                  <FormGroup title="Contact person">
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextField name="contactName" label="Full name" placeholder="e.g. Anjali Menon" autoComplete="name" />
                      <TextField name="contactRole" label="Role" placeholder="e.g. Founder" autoComplete="organization-title" />
                      <TextField name="workEmail" label="Work email" type="email" placeholder="name@agency.com" autoComplete="email" />
                      <PhoneField name="whatsapp" label="WhatsApp number" placeholder="98765 43210" codes={o.dialCodes} />
                    </div>
                  </FormGroup>
                  <FormGroup title="Choose your plan">
                    <PlanPicker />
                    <CheckField name="consent">I agree to the <Link href="/terms" target="_blank" className="text-purple underline">Terms and conditions</Link> and <Link href="/privacy" target="_blank" className="text-purple underline">Privacy policy</Link></CheckField>
                    <Spam onToken={onToken} honeypot={honeypot} />
                  </FormGroup>
                </>
              )}
              {error && <p role="alert" className="mb-5 rounded-xl border border-danger p-4 text-danger">{error}</p>}
            </FormCard>
          </form>
        </FormProvider>
      )}
    </WizardLayout>
  );
}
