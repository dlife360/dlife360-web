import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import { LogoMark } from "@/components/Logo";

const promises = ["No name, email or phone", "About 3 minutes", "Free report for everyone"];

/* A coin and a chart sheet, drawn like the props in the illustration: flat colour and a black outline. */
const ink = "var(--color-dark)";

function Prop({ at, delay, children }: { at: string; delay?: string; children: ReactNode }) {
  return (
    <div className={`absolute w-[24%] -translate-x-1/2 -translate-y-1/2 ${at}`}>
      <svg viewBox="0 0 80 80" className="drift h-auto w-full" style={{ animationDelay: delay }} stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </div>
  );
}

/** Stand-in artwork from the site's own set, trimmed so it centres. The circle crops the sweater evenly. */
function Artwork() {
  return (
    <div aria-hidden className="relative mx-auto my-4 aspect-square w-[82%] max-w-[300px] sm:max-w-[360px] lg:my-0 lg:max-w-[420px]">
      <div className="absolute -inset-[7%] rounded-full border border-dashed border-white/40" />
      <div className="absolute inset-0 overflow-hidden rounded-full bg-white">
        <Image src="/images/survey-hero.png" alt="" width={570} height={625} priority sizes="(min-width: 64rem) 336px, 290px" className="absolute -bottom-[3%] left-1/2 h-auto w-[80%] max-w-none -translate-x-1/2" />
      </div>
      <Prop at="left-[4%] top-[20%]">
        <circle cx="40" cy="40" r="32" fill="var(--color-purple)" />
        <circle cx="40" cy="40" r="24" fill="#fff" />
        <path d="M32 29h17M32 36h17M37 29c10 0 10 14 0 14h-5l13 11" fill="none" strokeWidth="3.5" />
      </Prop>
      <Prop at="left-[96%] top-[74%]" delay="-2s">
        <g transform="rotate(8 40 40)">
          <rect x="12" y="10" width="56" height="60" rx="6" fill="#fff" />
          <path d="M22 56V44h9v12" fill="var(--color-blue)" />
          <path d="M35.5 56V34h9v22" fill="var(--color-purple)" />
          <path d="M49 56V23h9v33" fill="var(--color-blue)" />
          <path d="M19 56h42" fill="none" />
        </g>
      </Prop>
    </div>
  );
}

export function SurveyBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-blue via-purple to-pink pb-28 pt-10 text-white lg:pb-36 lg:pt-16">
      {/* Soft light, a dot grid and the brand mark, all behind the words. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.22)_1.5px,transparent_1.5px)] bg-[size:22px_22px] [mask-image:linear-gradient(115deg,transparent_35%,#000)]" />
        <div className="absolute -left-32 -top-40 size-[420px] rounded-full bg-dark/35 blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 size-[380px] rounded-full bg-pink/60 blur-3xl" />
        <LogoMark inherit className="absolute -right-20 -top-16 h-auto w-[360px] rotate-12 text-white/10 max-lg:hidden" />
      </div>

      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start gap-5">
          <h1 className="t-section">What are Kerala&apos;s digital marketers really paid?</h1>
          <p className="t-lead max-w-2xl text-white/90">Nobody talks about salaries, so nobody knows if they&apos;re underpaid. Share your pay anonymously in about 3 minutes, and get the free report when it&apos;s published.</p>
          <ul className="flex flex-wrap gap-2.5">
            {promises.map((p) => <li key={p} className="t-small rounded-full border border-white/35 bg-white/15 px-4 py-2 font-medium">{p}</li>)}
          </ul>
          <a href="#survey" className="mt-2 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-white px-7 font-medium text-dark transition hover:bg-dark hover:text-white focus-visible:outline-white sm:w-auto">
            Start the survey <ArrowDown className="size-4" aria-hidden />
          </a>
        </div>
        <Artwork />
      </div>
    </section>
  );
}
