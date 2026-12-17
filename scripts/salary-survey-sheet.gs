/**
 * Salary survey → Google Sheet.
 * 1. Make a new Google Sheet. Extensions → Apps Script. Paste all of this and put a long random text in SECRET.
 * 2. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 3. In Vercel add SURVEY_SHEET_WEBHOOK_URL (the web app URL) and SURVEY_SHEET_WEBHOOK_SECRET (the same text), then redeploy.
 */
const SECRET = "change-me";

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (SECRET === "change-me" || data.secret !== SECRET) return reply(false);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (data.type === "survey") {
      const keys = Object.keys(data.answers);
      // Date only, so an answer cannot be matched to an email address by the time it arrived.
      const today = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd");
      tab("Answers", ["date", ...keys]).appendRow([today, ...keys.map((k) => safe(data.answers[k]))]);
    } else if (data.type === "report") {
      const sheet = tab("Report emails", ["email"]);
      sheet.appendRow([safe(data.email)]);
      // Kept in alphabetical order, so row order does not show when someone signed up.
      sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).sort(1);
    } else {
      return reply(false);
    }
    return reply(true);
  } finally {
    lock.releaseLock();
  }
}

function tab(name, headings) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(name);
  if (!sheet) {
    sheet = book.insertSheet(name);
    sheet.appendRow(headings);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

const safe = (v) => (/^[=+\-@\t\r]/.test(v) ? "'" + v : v); // stop cells being read as formulas
const reply = (ok) => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
