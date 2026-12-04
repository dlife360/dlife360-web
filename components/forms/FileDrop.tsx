"use client";

import { useId, useState } from "react";
import { FileText, X } from "lucide-react";

export function FileDrop({ label, accept, hint, files, multiple, max = 1, check, onChange, error: outerError }: {
  label: string; accept: string; hint: string; files: File[]; multiple?: boolean; max?: number;
  check: (file: File) => Promise<string | null>; onChange: (files: File[]) => void; error?: string;
}) {
  const id = useId();
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  async function add(list: FileList | null) {
    if (!list?.length) return;
    setError("");
    const next = multiple ? [...files] : [];
    for (const file of Array.from(list)) {
      const problem = await check(file);
      if (problem) { setError(problem); continue; }
      if (next.length >= max) { setError(`You can add up to ${max} files`); break; }
      next.push(file);
    }
    onChange(next);
  }
  const message = error || outerError;

  return (
    <div className="flex flex-col gap-2">
      <span className="t-small font-medium">{label}</span>
      <label htmlFor={id}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); void add(e.dataTransfer.files); }}
        className={`flex min-h-[90px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed p-4 text-center has-focus-visible:outline-2 has-focus-visible:outline-purple ${over ? "border-purple bg-purple-10" : "border-purple-25 bg-purple/[0.04]"} ${message ? "border-danger" : ""}`}>
        <span>Drag files here or <span className="font-medium text-purple">browse</span></span>
        <span className="t-small text-muted">{hint}</span>
        <input id={id} type="file" accept={accept} multiple={multiple} className="sr-only" aria-label={label} aria-describedby={`${id}-msg`}
          onChange={(e) => { void add(e.target.files); e.target.value = ""; }} />
      </label>
      {files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="t-small flex items-center gap-3 rounded-xl border border-line pl-3">
              <FileText className="size-4 shrink-0" aria-hidden />
              <span className="min-w-0 flex-1 truncate">{f.name}</span>
              <span className="text-muted">{(f.size / 1048576).toFixed(1)} MB</span>
              <button type="button" aria-label={`Remove ${f.name}`} onClick={() => onChange(files.filter((_, n) => n !== i))} className="flex size-11 items-center justify-center"><X className="size-4" aria-hidden /></button>
            </li>
          ))}
        </ul>
      )}
      {message && <p id={`${id}-msg`} role="alert" className="t-small text-danger">{message}</p>}
    </div>
  );
}
