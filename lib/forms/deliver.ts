import "server-only";
import { site } from "@/content/site";

export type Submission = {
  kind: "Brand brief" | "Agency application" | "Contact message" | "Guest post";
  reference: string;
  replyTo: string;
  fields: Record<string, unknown>;
  files?: File[];
};

const show = (v: unknown) => (Array.isArray(v) ? v.join(", ") : typeof v === "boolean" ? (v ? "Yes" : "No") : String(v ?? ""));
const attachments = (files: File[] = []) =>
  Promise.all(files.map(async (f) => ({ filename: f.name.replace(/[^\w.\- ]+/g, "_").slice(-100), content: Buffer.from(await f.arrayBuffer()).toString("base64") })));

/** A value starting with = + - @ would run as a formula in a spreadsheet. A leading apostrophe makes it plain text. */
const cell = (v: string) => (/^[=+\-@\t\r]/.test(v) ? `'${v}` : v);

/** Sends a submission to the destination named by FORM_DELIVERY. Throws if it cannot be delivered. */
export async function deliver(s: Submission) {
  const target = process.env.FORM_DELIVERY;

  if (target === "resend") {
    const { RESEND_API_KEY, FORM_TO_EMAIL, FORM_FROM_EMAIL } = process.env;
    if (!RESEND_API_KEY || !FORM_FROM_EMAIL) throw new Error("Resend is not configured");
    const body = Object.entries(s.fields).map(([k, v]) => `${k}: ${show(v)}`).join("\n");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FORM_FROM_EMAIL,
        to: [FORM_TO_EMAIL || site.email],
        reply_to: s.replyTo,
        subject: `${s.kind} ${s.reference}`,
        text: `${s.kind} ${s.reference}\n\n${body}`,
        attachments: await attachments(s.files),
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return;
  }

  if (target === "sheet") {
    const { GOOGLE_SHEET_WEBHOOK_URL, GOOGLE_SHEET_WEBHOOK_SECRET } = process.env;
    if (!GOOGLE_SHEET_WEBHOOK_URL) throw new Error("Google Sheet webhook is not configured");
    const res = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: GOOGLE_SHEET_WEBHOOK_SECRET ?? "",
        kind: s.kind,
        reference: s.reference,
        fields: Object.fromEntries(Object.entries(s.fields).map(([k, v]) => [k, cell(show(v))])),
        files: await attachments(s.files),
      }),
    });
    const reply = await res.json().catch(() => null);
    if (!res.ok || !reply?.ok) throw new Error(`Sheet webhook failed (${res.status})`);
    return;
  }

  // Local development only: confirm the flow without sending anything or logging personal data.
  if (process.env.NODE_ENV !== "production") {
    console.info(`[forms] ${s.kind} ${s.reference} validated. FORM_DELIVERY is not set, so nothing was sent.`);
    return;
  }
  throw new Error("FORM_DELIVERY is not set");
}
