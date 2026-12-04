// Upload rules, used in the browser and again on the server.
export const MB = 1024 * 1024;
export const LOGO = { max: 2 * MB, types: ["image/png", "image/svg+xml"] };
export const WRITEUP = {
  max: 10 * MB,
  types: ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  extensions: [".pdf", ".doc", ".docx"],
};
export const CASE_STUDY = { max: 10 * MB, count: 3, types: ["application/pdf"] };
/** Largest total upload per submission. Vercel functions reject request bodies over 4.5 MB. */
export const TOTAL_MB = Number(process.env.NEXT_PUBLIC_UPLOAD_TOTAL_MB) || 4;

function svgSize(source: string) {
  const tag = source.match(/<svg\b[^>]*>/i)?.[0];
  if (!tag) return null;
  const box = tag.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (box) return [Number(box[1]), Number(box[2])];
  const w = tag.match(/\swidth\s*=\s*["']([\d.]+)/i);
  const h = tag.match(/\sheight\s*=\s*["']([\d.]+)/i);
  return w && h ? [Number(w[1]), Number(h[1])] : null;
}

/** Checks the file's actual bytes, not just its name or reported type. Returns an error message or null. */
export async function checkLogo(file: File): Promise<string | null> {
  if (!LOGO.types.includes(file.type)) return "Upload a PNG or SVG file";
  if (file.size > LOGO.max) return "The logo must be 2 MB or smaller";
  let size: number[] | null = null;
  if (file.type === "image/png") {
    const head = new DataView(await file.slice(0, 24).arrayBuffer());
    if (head.byteLength < 24 || head.getUint32(0) !== 0x89504e47) return "That file is not a valid PNG";
    size = [head.getUint32(16), head.getUint32(20)];
  } else {
    const source = await file.text();
    if (/<script\b|\son\w+\s*=|javascript:|<foreignObject\b/i.test(source)) return "That SVG contains scripts. Export a plain SVG";
    size = svgSize(source);
  }
  if (!size) return "We couldn't read the logo's dimensions";
  if (Math.abs(size[0] - size[1]) > Math.max(size[0], size[1]) * 0.01) return "The logo must be square";
  return null;
}

export async function checkCaseStudy(file: File): Promise<string | null> {
  if (!CASE_STUDY.types.includes(file.type)) return `${file.name}: upload PDF files only`;
  if (file.size > CASE_STUDY.max) return `${file.name}: each PDF must be 10 MB or smaller`;
  if ((await file.slice(0, 5).text()) !== "%PDF-") return `${file.name}: that file is not a valid PDF`;
  return null;
}

export const totalError = (files: File[]) =>
  files.reduce((sum, f) => sum + f.size, 0) > TOTAL_MB * MB
    ? `Uploads can be ${TOTAL_MB} MB in total for now. Remove a file, or add a portfolio link and send large case studies by email.`
    : null;

/** Guest post drafts: PDF, DOC or DOCX up to 10 MB. Checks the real file signature, not just the name. */
export async function checkWriteup(file: File): Promise<string | null> {
  const name = file.name.toLowerCase();
  if (!WRITEUP.extensions.some((e) => name.endsWith(e))) return `${file.name}: upload a PDF, DOC or DOCX file`;
  if (file.size > WRITEUP.max) return `${file.name}: the file must be 10 MB or smaller`;
  if (file.size === 0) return `${file.name}: that file is empty`;
  const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const starts = (...bytes: number[]) => bytes.every((b, i) => head[i] === b);
  const ok = name.endsWith(".pdf") ? starts(0x25, 0x50, 0x44, 0x46, 0x2d) : name.endsWith(".docx") ? starts(0x50, 0x4b, 0x03, 0x04) : starts(0xd0, 0xcf, 0x11, 0xe0);
  return ok ? null : `${file.name}: that file doesn't look like a real ${name.endsWith(".pdf") ? "PDF" : name.endsWith(".docx") ? "DOCX" : "DOC"}`;
}
