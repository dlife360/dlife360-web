"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { AboutRoadmapItem } from "@/content/about";

const LIVE = 0; // index of the milestone that is live today

function Dot({ i, active }: { i: number; active: boolean }) {
  return (
    <span className={`flex size-12 shrink-0 aspect-square items-center justify-center rounded-full font-semibold tabular-nums pb-px pl-px ${i <= LIVE || active ? "bg-purple text-white" : "border border-line bg-grey"}`}>
      {i <= LIVE ? <Check className="size-5" aria-hidden /> : i + 1}
    </span>
  );
}

export function Roadmap({ items: roadmap }: { items: AboutRoadmapItem[] }) {
  const [step, setStep] = useState(0);
  const first = Math.min(step, roadmap.length - 2);
  const arrow = "inline-flex size-13 items-center justify-center rounded-full disabled:opacity-30";
  return (
    <div className="mx-auto w-full max-w-[1000px] rounded-(--panel-radius) bg-grey p-2 shadow-card md:p-3">
      {/* Phones: a simple vertical timeline. */}
      <ol className="flex flex-col rounded-[calc(var(--panel-radius)-6px)] bg-white p-5 md:hidden">
        {roadmap.map((m, i) => (
          <li key={m.title} className="relative flex gap-4 pb-6 last:pb-0">
            {i < roadmap.length - 1 && <span aria-hidden className={`absolute left-6 top-12 h-[calc(100%-48px)] w-[3px] -translate-x-1/2 ${i < LIVE ? "bg-purple" : "bg-line"}`} />}
            <Dot i={i} active={false} />
            <div className="flex flex-col gap-1 pt-2.5">
              <h3 className="t-h4 flex flex-wrap items-center gap-2">{m.title}<span className="t-small rounded-full bg-purple-10 px-2.5 py-0.5 font-medium text-purple">{m.badge}</span></h3>
              <p className="text-muted">{m.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden flex-col gap-8 rounded-[calc(var(--panel-radius)-8px)] bg-white p-10 md:flex">
        <ol className="relative grid grid-cols-4">
          <li aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 h-[3px] bg-line">
            <span className="block h-full bg-purple transition-all" style={{ width: `${(step / (roadmap.length - 1)) * 100}%` }} />
          </li>
          {roadmap.map((m, i) => (
            <li key={m.title} className="relative flex justify-center">
              <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => setStep(i)} className="flex flex-col items-center gap-2 text-center">
                <Dot i={i} active={i <= step} />
                <span className={`t-small ${i === step ? "font-semibold" : "text-muted"}`}>{m.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <ul className="grid grid-cols-2 gap-5" aria-live="polite">
          {roadmap.map((m, i) => (
            <li key={m.title} className={`rounded-2xl border p-6 ${i === step ? "border-purple-25" : "border-line opacity-60"} ${i === first || i === first + 1 ? "block" : "hidden"}`}>
              <h3 className="t-h4 flex flex-wrap items-center gap-2">{m.title}<span className="t-small rounded-full bg-purple-10 px-2.5 py-0.5 font-medium text-purple">{m.badge}</span></h3>
              <p className="mt-2 text-muted">{m.text}</p>
            </li>
          ))}
        </ul>
        <div className="flex justify-end gap-2">
          <button type="button" aria-label="Previous milestone" disabled={step === 0} onClick={() => setStep(step - 1)} className={`${arrow} bg-grey`}><ArrowLeft className="size-4" aria-hidden /></button>
          <button type="button" aria-label="Next milestone" disabled={step === roadmap.length - 1} onClick={() => setStep(step + 1)} className={`${arrow} bg-purple text-white`}><ArrowRight className="size-4" aria-hidden /></button>
        </div>
      </div>
    </div>
  );
}
