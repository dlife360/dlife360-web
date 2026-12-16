"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FormProvider, useWatch, type Control } from "react-hook-form";
import { submitBrief } from "@/app/actions";
import * as o from "@/lib/forms/options";
import { briefSteps, type BriefValues } from "@/lib/forms/schemas";
import { CheckField, ChoiceField, CountedField, FormGroup, MultiSelectField, PhoneField, SelectField, TextField, inputClass } from "./fields";
import { Spam } from "./Spam";
import { track } from "@/lib/track";
import { useWizard } from "./useWizard";
import { Confirmation, FormCard, WizardLayout, WizardNav, type HowItem } from "./WizardLayout";

const defaults: BriefValues = {
  services: [], industry: "", goal: "", title: "", description: "", agencyBefore: "", budget: "", duration: "", start: "",
  location: "", anyLocation: false, language: "English", preferredAgency: "",
  fullName: "", company: "", role: "", website: "", email: "", dialCode: "+91", phone: "", whatsappSame: true,
  contactMethods: [], bestTime: "", consent: false,
};

const steps = [
  { title: "About your project", hint: "Services, budget and location" },
  { title: "Contact details", hint: "How we reach you" },
  { title: "Thank you", hint: "Your brief ID and what happens next" },
];

function Location({ control }: { control: Control<BriefValues> }) {
  const any = useWatch({ control, name: "anyLocation" });
  return any ? (
    <div className="flex flex-col gap-2"><span className="t-small font-medium">Preferred agency location</span><p className={`${inputClass} flex items-center bg-grey text-muted`}>Anywhere</p></div>
  ) : (
    <SelectField name="location" label="Preferred agency location" placeholder="Select location" options={o.districtOptions} />
  );
}

export function BriefForm({ how, whatsapp, agencies }: { how: HowItem[]; whatsapp: string; agencies: { slug: string; name: string }[] }) {
  const { form, step, setStep, restored, clear } = useWizard<BriefValues>("dlife360:brief", briefSteps, defaults);
  const [done, setDone] = useState<{ reference: string; name: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const token = useRef("");
  const honeypot = useRef<HTMLInputElement>(null);
  const onToken = useCallback((t: string) => { token.current = t; }, []);
  const preferred = useWatch({ control: form.control, name: "preferredAgency" }) ?? "";
  const agency = agencies.find((a) => a.slug === preferred);

  // "Request a proposal" on a profile links here with ?agency=<slug>.
  useEffect(() => {
    if (!restored) return;
    const slug = new URLSearchParams(window.location.search).get("agency");
    if (slug && agencies.some((a) => a.slug === slug)) form.setValue("preferredAgency", slug);
  }, [restored, form, agencies]);

  const goTo = (n: number) => {
    setError("");
    setStep(n);
    window.scrollTo({ top: 0 });
  };

  const next = (event: React.FormEvent) =>
    form.handleSubmit(async () => {
      if (step === 0) return goTo(1);
      setBusy(true);
      setError("");
      const values = form.getValues();
      const data = new FormData();
      data.set("payload", JSON.stringify(values));
      data.set("turnstile", token.current);
      data.set("company_url", honeypot.current?.value ?? "");
      try {
        const result = await submitBrief(data);
        if (result.ok) {
          track("brief_submitted", { brief_id: result.reference, service: values.services.join(", "), district: values.anyLocation ? "Any" : values.location, budget_band: values.budget });
          if (values.preferredAgency) track("proposal_requested", { agency_slug: values.preferredAgency });
          clear();
          setDone({ reference: result.reference, name: values.fullName.trim().split(" ")[0] });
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
      title="Get matched"
      intro="Tell us what you need. We'll shortlist 2 agencies that fit your goals, budget and timeline."
      sideTitle={step === 0 && !done ? "Completion progress" : "Your brief"}
      steps={steps}
      step={done ? 2 : step}
      how={how}
      howNote="Free for brands. Submitting a brief does not oblige you to hire anyone."
    >
      {done ? (
        <Confirmation
          eyebrow="Step 3/3"
          title={`Thanks, ${done.name}. Your brief is with our team.`}
          text="Our team is reviewing your goals, budget and timeline. Within 5 working days, you'll receive a comparison deck with 2 agencies that fit your brief."
          idLabel="Your brief ID"
          reference={done.reference}
          whatsapp={whatsapp}
          steps={["Brief submitted", "We assess your brief. We may WhatsApp you if anything needs clarity.", "We identify fit across our agency directory, checking capacity and track records.", "You get your comparison deck with 2 recommendations.", "Meet both teams and choose with confidence."]}
        />
      ) : (
        <FormProvider {...form}>
          <form onSubmit={next} noValidate>
            <FormCard
              eyebrow={`Step ${step + 1}/3`}
              title={steps[step].title}
              intro={step === 1 ? "We only share your details with the 2 agencies we recommend." : undefined}
              footer={
                <WizardNav
                  onBack={step ? () => goTo(0) : undefined}
                  busy={busy}
                  next={step ? "Submit brief" : "Next: Contact details"}
                  note={step ? <>By clicking “Submit brief”, you agree to our <Link href="/terms" className="text-purple underline">Terms of use</Link> and <Link href="/privacy" className="text-purple underline">Privacy policy</Link>.</> : undefined}
                />
              }
            >
              {step === 0 ? (
                <>
                  <FormGroup title="Key requirements">
                    {agency && (
                      <p className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-purple-10 px-4 py-2">
                        <span>You&apos;re requesting a proposal from <strong>{agency.name}</strong>.</span>
                        <button type="button" onClick={() => form.setValue("preferredAgency", "")} className="min-h-11 font-medium text-purple">Remove</button>
                      </p>
                    )}
                    <div className="grid gap-5 md:grid-cols-2">
                      <MultiSelectField name="services" label="Services required" placeholder="Select services" hint="Pick all that apply." options={o.services} />
                      <SelectField name="industry" label="Industry" placeholder="Select industry" options={o.industries} />
                    </div>
                    <ChoiceField name="goal" label="Main goal" hint="What should the agency deliver first?" options={o.goals} columns={2} />
                    <CountedField name="title" label="Project title" max={50} placeholder="e.g. Need Meta ads for our new villa project" hint={'Examples: "SEO for my clinic website", "Looking for a social media agency in Kochi"'} />
                    <CountedField name="description" label="Project description" max={1000} area optional placeholder="Tell us what your business does, what you've tried so far and why you're looking for an agency now." />
                    <ChoiceField name="agencyBefore" label="Have you worked with a marketing agency before?" options={o.agencyBefore} />
                  </FormGroup>
                  <FormGroup title="Budget and timing">
                    <div className="grid gap-5 md:grid-cols-2">
                      <ChoiceField name="budget" label="Monthly marketing budget (agency fee + ad spend)" options={o.monthlyBudgets} columns={1} />
                      <ChoiceField name="duration" label="Estimated project duration" options={o.durations} columns={1} />
                    </div>
                    <ChoiceField name="start" label="When do you want to start?" options={o.startDates} />
                  </FormGroup>
                  <FormGroup title="Location and language">
                    <div className="grid gap-5 md:grid-cols-2">
                      <div><Location control={form.control} /><CheckField name="anyLocation">Location doesn&apos;t matter</CheckField></div>
                      <SelectField name="language" label="Language" options={o.briefLanguages} />
                    </div>
                  </FormGroup>
                </>
              ) : (
                <>
                  <FormGroup>
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextField name="fullName" label="Full name" placeholder="Your full name" autoComplete="name" />
                      <TextField name="company" label="Company / brand name" placeholder="e.g. Malabar Interiors" autoComplete="organization" />
                      <SelectField name="role" label="Your role" placeholder="Select your role" options={o.roles} />
                      <TextField name="website" label="Website" optional placeholder="example.com" inputMode="url" hint="Don't have one yet? Leave it blank." />
                      <TextField name="email" label="Email address" type="email" placeholder="name@company.com" autoComplete="email" hint="We'll send your comparison deck here." />
                      <div>
                        <PhoneField name="phone" label="Phone number" placeholder="10-digit mobile number" codes={o.dialCodes} />
                        <CheckField name="whatsappSame">WhatsApp is the same number</CheckField>
                      </div>
                    </div>
                  </FormGroup>
                  <FormGroup>
                    <ChoiceField name="contactMethods" label="How should we reach you?" type="checkbox" options={o.contactMethods} />
                    <ChoiceField name="bestTime" label="Best time to contact" optional options={o.contactTimes} hint="IST" />
                  </FormGroup>
                  <FormGroup>
                    <CheckField name="consent">I agree that DLife360 can contact me about this brief and share my details with the agencies it recommends to me.</CheckField>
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
