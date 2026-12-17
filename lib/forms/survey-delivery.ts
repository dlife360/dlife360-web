import "server-only";

/**
 * Sends the salary survey to its own Google Sheet (scripts/salary-survey-sheet.gs), never to email.
 * Survey answers and report email addresses go to separate tabs with nothing that links them.
 */
export async function saveToSurveySheet(data: { type: "survey"; answers: Record<string, string> } | { type: "report"; email: string }) {
  const { SURVEY_SHEET_WEBHOOK_URL, SURVEY_SHEET_WEBHOOK_SECRET } = process.env;
  if (!SURVEY_SHEET_WEBHOOK_URL) {
    // Local development only: confirm the flow without saving or logging any answers.
    if (process.env.NODE_ENV !== "production") return console.info(`[survey] ${data.type} validated. SURVEY_SHEET_WEBHOOK_URL is not set, so nothing was saved.`);
    throw new Error("SURVEY_SHEET_WEBHOOK_URL is not set");
  }
  const res = await fetch(SURVEY_SHEET_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: SURVEY_SHEET_WEBHOOK_SECRET ?? "", ...data }),
    signal: AbortSignal.timeout(15000),
  });
  const reply = await res.json().catch(() => null);
  if (!res.ok || !reply?.ok) throw new Error(`Survey sheet webhook failed (${res.status})`);
}
