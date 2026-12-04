"use server";

import { randomInt } from "node:crypto";
import { headers } from "next/headers";
import { site } from "@/content/site";
import { deliver, type Submission } from "@/lib/forms/deliver";
import { CASE_STUDY, checkCaseStudy, checkLogo, checkWriteup, totalError } from "@/lib/forms/files";
import { briefSteps, contactSchema, contributeSchema, listingSteps } from "@/lib/forms/schemas";

export type FormResult = { ok: true; reference: string } | { ok: false; error: string };

const invalid = { ok: false as const, error: "Some answers didn't pass our checks. Go back through the steps and try again." };

async function passesSpamCheck(data: FormData) {
  if (data.get("company_url")) return false; // honeypot: people never see this field
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim();
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: String(data.get("turnstile") ?? ""), ...(ip && { remoteip: ip }) }),
  });
  return Boolean((await res.json().catch(() => null))?.success);
}

function reference(prefix: string) {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "2-digit", month: "2-digit", day: "2-digit" }).format(new Date()).replace(/-/g, "");
  return `${prefix}-${day}-${String(randomInt(10000)).padStart(4, "0")}`;
}

function payload(data: FormData): unknown {
  try {
    return JSON.parse(String(data.get("payload")));
  } catch {
    return null;
  }
}

async function send(submission: Submission): Promise<FormResult> {
  try {
    await deliver(submission);
    return { ok: true, reference: submission.reference };
  } catch (error) {
    console.error("[forms] delivery failed:", error instanceof Error ? error.message : error);
    return { ok: false, error: `We couldn't send this just now. Your answers are still saved. Please try again, or email ${site.email}.` };
  }
}

const spam = { ok: false as const, error: "The spam check didn't pass. Refresh the page and try again." };

export async function submitBrief(data: FormData): Promise<FormResult> {
  if (!(await passesSpamCheck(data))) return spam;
  const raw = payload(data);
  const [a, b] = [briefSteps[0].safeParse(raw), briefSteps[1].safeParse(raw)];
  if (!a.success || !b.success) return invalid;
  return send({ kind: "Brand brief", reference: reference("DL"), replyTo: b.data.email, fields: { ...a.data, ...b.data } });
}

export async function submitListing(data: FormData): Promise<FormResult> {
  if (!(await passesSpamCheck(data))) return spam;
  const raw = payload(data);
  const parsed = listingSteps.map((s) => s.safeParse(raw));
  if (parsed.some((p) => !p.success)) return invalid;
  const fields = Object.assign({}, ...parsed.map((p) => p.data));

  const logo = data.get("logo");
  const studies = data.getAll("caseStudies").filter((f): f is File => f instanceof File && f.size > 0);
  if (!(logo instanceof File) || logo.size === 0) return { ok: false, error: "Add your agency logo in step 1." };
  if (studies.length > CASE_STUDY.count) return { ok: false, error: "Upload up to 3 case studies." };
  const problem = (await checkLogo(logo)) ?? (await Promise.all(studies.map(checkCaseStudy))).find(Boolean) ?? totalError([logo, ...studies]);
  if (problem) return { ok: false, error: problem };

  return send({ kind: "Agency application", reference: reference("AG"), replyTo: fields.workEmail, fields, files: [logo, ...studies] });
}

export async function submitContact(data: FormData): Promise<FormResult> {
  if (!(await passesSpamCheck(data))) return spam;
  const parsed = contactSchema.safeParse(payload(data));
  if (!parsed.success) return invalid;
  return send({ kind: "Contact message", reference: reference("CT"), replyTo: parsed.data.email, fields: parsed.data });
}

export async function submitContribute(data: FormData): Promise<FormResult> {
  if (!(await passesSpamCheck(data))) return spam;
  const parsed = contributeSchema.safeParse(payload(data));
  if (!parsed.success) return invalid;
  const writeup = data.get("writeup");
  if (!(writeup instanceof File) || writeup.size === 0) return { ok: false, error: "Attach your write-up as a PDF, DOC or DOCX file." };
  const problem = (await checkWriteup(writeup)) ?? totalError([writeup]);
  if (problem) return { ok: false, error: problem };
  return send({ kind: "Guest post", reference: reference("GP"), replyTo: parsed.data.email, fields: parsed.data, files: [writeup] });
}
