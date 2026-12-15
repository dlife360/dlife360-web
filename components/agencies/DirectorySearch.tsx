"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { categories } from "@/content/categories";
import { districts } from "@/content/districts";
import { directoryHref, type Filters } from "@/lib/directory";

const control = "min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-[16px]";

/** A dropdown with checkboxes, so people can pick more than one option. Nothing ticked means "all". */
function MultiSelect({ label, all, noun, value, onChange, options }: {
  label: string; all: string; noun: string; value: string[]; onChange: (v: string[]) => void; options: { value: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  const toggle = (v: string) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  const text = value.length === 0 ? all : value.length === 1 ? (options.find((o) => o.value === value[0])?.label ?? all) : `${value.length} ${noun}`;

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${label}: ${text}`}
        onClick={() => setOpen(!open)}
        className={`${control} flex items-center justify-between gap-2 text-left`}
      >
        <span className="truncate">{text}</span>
        <ChevronDown className={`size-4 shrink-0 transition ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div id={id} role="group" aria-label={label} className="absolute left-0 right-0 top-full z-40 mt-2 flex max-h-72 flex-col overflow-y-auto rounded-2xl border border-line bg-white p-2 shadow-lift">
          {options.map((o) => {
            const on = value.includes(o.value);
            return (
              <label key={o.value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 hover:bg-grey has-focus-visible:outline-2 has-focus-visible:outline-purple">
                <input type="checkbox" checked={on} onChange={() => toggle(o.value)} className="sr-only" />
                <span aria-hidden className={`flex size-5 shrink-0 items-center justify-center rounded-md border ${on ? "border-dark bg-dark text-white" : "border-line bg-white"}`}>
                  {on && <Check className="size-3.5" />}
                </span>
                {o.label}
              </label>
            );
          })}
          {value.length > 0 && (
            <button type="button" onClick={() => onChange([])} className="mt-1 min-h-11 rounded-xl px-3 text-left font-medium text-blue-ink underline underline-offset-4">
              Clear selection
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function DirectorySearch({ initial }: { initial: Filters }) {
  const router = useRouter();
  const [f, setF] = useState(initial);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push(directoryHref({ ...f, page: 1 }), { scroll: false });
  };

  const districtSelect = (
    <MultiSelect label="Districts" all="All 14 districts" noun="districts" value={f.districts} onChange={(districts) => setF((old) => ({ ...old, districts }))} options={districts.map((d) => ({ value: d, label: d }))} />
  );
  const categorySelect = (
    <MultiSelect label="Categories" all="All 16 categories" noun="categories" value={f.categories} onChange={(categories) => setF((old) => ({ ...old, categories }))} options={categories.map((c) => ({ value: c.slug, label: c.name }))} />
  );

  return (
    <form action="/agencies" role="search" onSubmit={submit} className="rounded-(--panel-radius) bg-white p-2 shadow-card">
      <div className="flex flex-col gap-2.5 rounded-[calc(var(--panel-radius)-8px)] border border-line p-2.5 md:gap-3 md:p-4">
        <label className="relative block">
          <span className="sr-only">Search agencies or keywords</span>
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2" aria-hidden />
          <input type="search" name="q" value={f.q} onChange={(e) => setF((old) => ({ ...old, q: e.target.value }))} placeholder="Search agencies" className={`${control} pl-11`} />
        </label>
        <div className="grid gap-2.5 md:grid-cols-[1fr_1fr_auto] md:gap-3">
          {districtSelect}
          {categorySelect}
          <button type="submit" className="min-h-12 rounded-2xl bg-dark px-9 font-medium text-white hover:bg-purple">Search</button>
        </div>
      </div>
    </form>
  );
}
