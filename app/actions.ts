"use server";

import { randomInt } from "node:crypto";
import { headers } from "next/headers";
import { site } from "@/content/site";
import { deliver, type Submission } from "@/lib/forms/deliver";
import { CASE_STUDY, checkCaseStudy, checkLogo, checkWriteup, totalError } from "@/lib/forms/files";
import sharp from "sharp";
import { OTHER_ROLE, reportEmailSchema, surveySteps } from "@/lib/forms/survey";
import { saveToSurveySheet } from "@/lib/forms/survey-delivery";
import { briefSteps, contactSchema, contributeSchema, listingSteps } from "@/lib/forms/schemas";

export type FormResult = { ok: true; reference: string } | { ok: false; error: string };

const invalid = { ok: false as const, error: "Some answers didn't pass our checks. Go back through the steps and try again." };

// A small per-server speed limit. It only slows a single noisy visitor on one server instance: the real flood
// protection is Cloudflare Turnstile plus the Vercel Firewall rate-limit rule (set up in Cloudflare and Vercel).
const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 6;
function tooFast(ip: string | undefined) {
  if (!ip) return false;
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) for (const [k, v] of recent) if (v.every((t) => now - t >= WINDOW_MS)) recent.delete(k);
  return hits.length > MAX_PER_WINDOW;
}

async function passesSpamCheck(data: FormData) {
  if (data.get("company_url")) return false; // honeypot: people never see this field
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim();
  if (tooFast(ip)) return false;
  const secret = process.env.TURNSTILE_SECRET_KEY;
  // No spam check configured: allow it while developing, but never leave a live site's forms open to bots.
  if (!secret) return process.env.NODE_ENV !== "production";
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: String(data.get("turnstile") ?? ""), ...(ip && { remoteip: ip }) }),
      signal: AbortSignal.timeout(5000),
    });
    return Boolean((await res.json().catch(() => null))?.success);
  } catch {
    return false;
  }
}

/** An SVG is code, so it is turned into a plain PNG picture. Staff and the site only ever see the picture. */
async function plainLogo(logo: File): Promise<File> {
  if (logo.type !== "image/svg+xml") return logo;
  const png = await sharp(Buffer.from(await logo.arrayBuffer()), { limitInputPixels: 4096 * 4096 }).resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return new File([new Uint8Array(png)], logo.name.replace(/\.svg$/i, "") + ".png", { type: "image/png" });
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

  return send({ kind: "Agency application", reference: reference("AG"), replyTo: fields.workEmail, fields, files: [await plainLogo(logo), ...studies] });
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

const notSaved = { ok: false as const, error: `We couldn't save this just now. Please try again, or email ${site.email}.` };

/** Anonymous: no reference number, name, email or IP address is saved with the answers. */
export async function submitSurvey(data: FormData): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!(await passesSpamCheck(data))) return spam;
  const raw = payload(data);
  const parsed = surveySteps.map((s) => s.safeParse(raw));
  if (parsed.some((p) => !p.success)) return invalid;
  // The screening question is a gate only (always "Yes" by this point), so it is not saved.
  const { role, otherRole, ...rest } = Object.assign({}, ...parsed.map((p) => p.data));
  delete rest.screen;
  try {
    await saveToSurveySheet({ type: "survey", answers: { role: role === OTHER_ROLE ? `Other: ${otherRole}` : role, ...rest } });
    return { ok: true };
  } catch (error) {
    console.error("[survey] save failed:", error instanceof Error ? error.message : error);
    return notSaved;
  }
}

export async function submitReportEmail(data: FormData): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!(await passesSpamCheck(data))) return spam;
  const email = reportEmailSchema.safeParse(String(data.get("email") ?? ""));
  if (!email.success) return { ok: false, error: "Enter a valid email address." };
  try {
    await saveToSurveySheet({ type: "report", email: email.data });
    return { ok: true };
  } catch (error) {
    console.error("[survey] email save failed:", error instanceof Error ? error.message : error);
    return notSaved;
  }
}
