"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

/** The thank-you screen for the single-page forms (Contact, Contribute). It replaces the form and takes focus. */
export function ThankYou({ title, text, reference, steps, links }: {
  title: string; text: string; reference: string; steps: string[]; links: { href: string; label: string }[];
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div role="status" className="flex flex-col gap-5">
      <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-purple text-white"><Check className="size-6" /></span>
      <div className="flex flex-col gap-2">
        <h2 ref={heading} tabIndex={-1} className="t-h3 outline-none">{title}</h2>
        <p className="text-muted">{text}</p>
      </div>
      <p className="flex w-fit flex-wrap items-center gap-4 rounded-2xl bg-purple-10 px-4 py-3">
        <span><span className="t-small block text-muted">Your reference</span><strong className="t-h4 font-semibold">{reference}</strong></span>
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
      <div className="flex flex-wrap gap-3">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border border-dark/20 bg-white px-5 font-medium hover:border-purple">{l.label} <ArrowRight className="size-4" aria-hidden /></Link>
        ))}
      </div>
    </div>
  );
}
