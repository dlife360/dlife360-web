"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Art } from "@/components/ui/Art";
import type { ResolvedMedia } from "@/lib/media";

export type Step = { title: string; hint: string };
export type HowItem = { text: string; art: ResolvedMedia };

export function WizardLayout({ title, intro, sideTitle, steps, step, how, howNote, children }: {
  title: string; intro: string; sideTitle: string; steps: Step[]; step: number; how: HowItem[]; howNote: string; children: ReactNode;
}) {
  const progress = (
    <div role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step + 1} aria-label="Form progress" className="h-1 overflow-hidden rounded-full bg-dark/10">
      <div className="h-full bg-gradient-to-r from-pink to-blue transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
    </div>
  );
  return (
    <div className="bg-grey py-8 lg:pb-16 lg:pt-8">
      <div className="wrap flex flex-col gap-6">
        <header className="flex flex-col gap-2 text-center lg:text-left">
          <h1 className="t-h1">{title}</h1>
          <p className="t-lead text-muted">{intro}</p>
        </header>
        <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="flex flex-col gap-4 lg:hidden">
            <p className="t-small font-medium">Step {step + 1} of {steps.length}: {steps[step].title}</p>
            {progress}
          </div>
          <aside className="order-last flex flex-col gap-4 lg:order-none">
            <div className="hidden flex-col gap-3 lg:flex">
              <h2 className="t-h4">{sideTitle}</h2>
              <p className="t-small text-muted">Step {step + 1} of {steps.length}</p>
              {progress}
              <ol className="mt-2 flex flex-col gap-1">
                {steps.map((s, i) => (
                  <li key={s.title} aria-current={i === step ? "step" : undefined} className={`flex items-center gap-3 rounded-2xl border p-4 ${i === step ? "border-purple-25 bg-purple-10" : "border-transparent"}`}>
                    <span className={`flex size-7 shrink-0 aspect-square items-center justify-center rounded-full text-[13px] font-medium tabular-nums pb-px pl-px ${i === step ? "bg-purple text-white" : i < step ? "bg-purple-10 text-purple" : "border border-line bg-white"}`}>
                      {i < step ? <Check className="size-3.5" aria-label="Done" /> : i + 1}
                    </span>
                    <span><span className={`block font-medium leading-5 ${i === step ? "text-purple" : ""}`}>{s.title}</span><span className="t-small text-muted">{s.hint}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-4 rounded-(--card-radius) bg-white p-5">
              <h2 className="t-h4">How it works</h2>
              <ul className="flex flex-col gap-4">
                {how.map((h) => (
                  <li key={h.text} className="flex items-center gap-3">
                    <span aria-hidden className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-purple-10">
                      <span className="w-6"><Art media={h.art} sizes="24px" className="w-full !rounded-none !border-0 !p-0 !text-[0px]" /></span>
                    </span>
                    <span className="t-small">{h.text}</span>
                  </li>
                ))}
              </ul>
              <p className="t-small text-muted">{howNote}</p>
            </div>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function FormCard({ eyebrow, title, intro, children, footer, stickyFooter = true }: { eyebrow: string; title: string; intro?: string; children: ReactNode; footer: ReactNode; stickyFooter?: boolean }) {
  return (
    <div className="rounded-(--card-radius) bg-white shadow-card">
      <div className="border-b border-line px-5 py-5 lg:px-7">
        <p className="t-small font-medium text-purple">{eyebrow}</p>
        <h2 className="t-h3" tabIndex={-1} id="step-title">{title}</h2>
        {intro && <p className="mt-1 text-muted">{intro}</p>}
      </div>
      <div className="px-5 lg:px-7">{children}</div>
      <div className={`rounded-b-(--card-radius) border-t border-line bg-grey/95 px-5 py-4 backdrop-blur lg:static lg:px-7 ${stickyFooter ? "sticky bottom-0 z-20" : ""}`}>{footer}</div>
    </div>
  );
}

export function WizardNav({ onBack, next, busy, note = "Your answers are saved as you go." }: { onBack?: () => void; next: string; busy?: boolean; note?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        {onBack ? (
          <button type="button" onClick={onBack} disabled={busy} className="inline-flex whitespace-nowrap min-h-12 items-center gap-2 rounded-full border border-dark/20 bg-white px-4 text-[clamp(14px,4vw,16px)] font-medium md:px-5">
            <ArrowLeft className="size-4" aria-hidden /><span className="max-[399px]:sr-only">Back</span>
          </button>
        ) : (
          <p className="t-small hidden text-muted md:block">{note}</p>
        )}
        <button type="submit" disabled={busy} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-dark px-4 text-[clamp(14px,4vw,16px)] font-medium text-white hover:bg-purple disabled:opacity-60 md:px-6 ${onBack ? "" : "w-full md:ml-auto md:w-auto"}`}>
          {busy ? "Sending…" : next}
          {!busy && <ArrowRight className="size-4" aria-hidden />}
        </button>
      </div>
      {onBack && <p className="t-small text-muted md:text-right">{note}</p>}
    </div>
  );
}

export function Confirmation({ eyebrow, title, text, idLabel, reference, steps, whatsapp }: {
  eyebrow: string; title: string; text: string; idLabel: string; reference: string; steps: string[]; whatsapp: string;
}) {
  return (
    <FormCard
      stickyFooter={false}
      eyebrow={eyebrow}
      title={title}
      footer={
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
          <p className="t-small text-muted">Questions? WhatsApp us at {whatsapp}.</p>
          <Link href="/agencies" className="inline-flex whitespace-nowrap min-h-12 items-center gap-2 rounded-full border border-dark/20 bg-white px-4 text-[clamp(14px,3.9vw,16px)] font-medium md:px-5">Browse the agency directory <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      }
    >
      <div className="flex flex-col gap-5 py-6">
        <p className="text-muted">{text}</p>
        <p className="flex w-fit flex-wrap items-center gap-4 rounded-2xl bg-purple-10 px-4 py-3">
          <span><span className="t-small block text-muted">{idLabel}</span><strong className="t-h4 font-semibold">{reference}</strong></span>
          <span className="t-small border-l border-line pl-4 text-muted">Quote it if you contact us.</span>
        </p>
        <div className="border-t border-line pt-5">
          <h3 className="t-h4 mb-3">What happens next</h3>
          <ol className="flex flex-col gap-3">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3">
                <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] ${i ? "border border-line text-muted" : "bg-purple text-white"}`}>{i ? i + 1 : <Check className="size-3.5" />}</span>
                <span className={i ? "text-muted" : "font-medium"}>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </FormCard>
  );
}
