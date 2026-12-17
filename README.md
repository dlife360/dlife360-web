# DLife360 website

Next.js (App Router, TypeScript), Tailwind CSS. Content lives in `/content`, shaped so a CMS can replace it later.

```bash
npm install
```
```bash
npm run dev
```

- Missing artwork: see `MISSING-IMAGES.md`.

## Deploy
Push to GitHub, import the repository in Vercel, and add the variables from `.env.example`.
Turn on Web Analytics in the Vercel project.

## Form delivery
Set `FORM_DELIVERY` to `resend` or `sheet`. Without it, production submissions show an error that asks people to email;
local development validates the form and sends nothing. Nothing is stored in the site.

**Uploads:** each file is limited as designed (logo 2 MB, PDFs 10 MB), but Vercel rejects requests over 4.5 MB, so the
combined limit is 4 MB. Full 10 MB case studies need direct-to-storage uploads (for example a private Vercel Blob store).

### Google Sheet option
In the sheet, open Extensions → Apps Script, paste this, add a script property `SECRET`, then deploy as a web app
(run as you, access: anyone). Use the web app URL as `GOOGLE_SHEET_WEBHOOK_URL`.

```js
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret || data.secret !== secret) return reply(false);
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(data.kind) || book.insertSheet(data.kind);
  const keys = Object.keys(data.fields);
  if (sheet.getLastRow() === 0) sheet.appendRow(["Received", "Reference", ...keys, "Files"]);
  const links = (data.files || []).map((f) =>
    DriveApp.createFile(Utilities.newBlob(Utilities.base64Decode(f.content), null, data.reference + "-" + f.filename)).getUrl());
  const safe = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v); // stop cells being read as formulas
  sheet.appendRow([new Date(), data.reference, ...keys.map((k) => safe(data.fields[k])), links.join("\n")]);
  return reply(true);
}
const reply = (ok) => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
```

## Salary survey
`/salary-survey` is an ad landing page, hidden from search engines and left out of the sitemap. Answers and report email addresses are saved to their own Google Sheet, never emailed. Set-up steps are at the top of `scripts/salary-survey-sheet.gs`; until `SURVEY_SHEET_WEBHOOK_URL` is set in Vercel, the live form shows an error on submit.

## Asking for changes without writing code
Open this repository in Claude (Claude Code on the web or the desktop app) and describe the change in plain words, for example "change the FAQ answer on For agencies" or "add a Facebook link in the footer". Claude works on a branch and opens a **pull request**; Vercel adds a preview link to it. Open the preview, and if it looks right press **Merge** on GitHub. Merging updates the live site.

Articles, FAQs, agency listings and Google titles and descriptions are edited in **Sanity Studio**, with no pull request needed. See `CLAUDE.md` for the rules agents follow.
