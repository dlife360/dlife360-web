"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ChevronDown, ListFilter, Search, X } from "lucide-react";
import { tierNotes, tiers } from "@/content/agencies";
import { categories } from "@/content/categories";
import { districts } from "@/content/districts";
import { directoryHref, type Filters } from "@/lib/directory";

const control = "min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-[16px]";

function Select({ label, name, value, onChange, all, options }: {
  label: string; name: string; value: string; onChange: (v: string) => void; all: string; options: { value: string; label: string }[];
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select name={name} value={value} onChange={(e) => onChange(e.target.value)} className={`${control} appearance-none pr-10`}>
        <option value="">{all}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" aria-hidden />
    </label>
  );
}

export function DirectorySearch({ initial }: { initial: Filters }) {
  const router = useRouter();
  const [f, setF] = useState(initial);
  const [panel, setPanel] = useState<"tiers" | "filter" | null>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const set = (key: "q" | "district" | "category" | "tier") => (value: string) => setF((old) => ({ ...old, [key]: value }));

  function apply(next: Filters) {
    sheet.current?.close();
    router.push(directoryHref({ ...next, page: 1 }), { scroll: false });
  }
  const submit = (e: FormEvent) => {
    e.preventDefault();
    apply(f);
  };
  const clear = () => {
    const empty = { q: "", district: "", category: "", tier: "", page: 1 };
    setF(empty);
    apply(empty);
  };

  const districtSelect = <Select label="District" name="district" value={f.district} onChange={set("district")} all="All 14 districts" options={districts.map((d) => ({ value: d, label: d }))} />;
  const categorySelect = <Select label="Category" name="category" value={f.category} onChange={set("category")} all="All 16 categories" options={categories.map((c) => ({ value: c.slug, label: c.name }))} />;
  const tierChips = (
    <fieldset>
      <legend className="t-small mb-2 text-muted">Tier</legend>
      <div className="flex flex-wrap gap-2">
        {["", ...tiers].map((t) => (
          <label key={t} title={t ? tierNotes[t as keyof typeof tierNotes] : undefined} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 has-checked:border-dark has-checked:bg-dark has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-purple">
            <input type="radio" name="tier" value={t} checked={f.tier === t} onChange={() => set("tier")(t)} className="sr-only" />
            {t || "All tiers"}
          </label>
        ))}
      </div>
      {f.tier in tierNotes && <p className="t-small mt-2 text-muted">{tierNotes[f.tier as keyof typeof tierNotes]}</p>}
    </fieldset>
  );
  const toggle = "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-line px-4 font-medium";
  const count = [f.district, f.category, f.tier].filter(Boolean).length;
  const badge = count > 0 && (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-purple text-[13px] font-semibold leading-none tabular-nums text-white pb-px pl-px">
      {count}<span className="sr-only"> active</span>
    </span>
  );

  return (
    <form action="/agencies" role="search" onSubmit={submit} className="rounded-(--panel-radius) bg-white p-2 shadow-card">
      <div className="flex flex-col gap-2.5 rounded-[calc(var(--panel-radius)-8px)] border border-line p-2.5 md:gap-3 md:p-4">
        <label className="relative block">
          <span className="sr-only">Search agencies or keywords</span>
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2" aria-hidden />
          <input type="search" name="q" value={f.q} onChange={(e) => set("q")(e.target.value)} placeholder="Search agencies" className={`${control} pl-11`} />
        </label>

        <div className="hidden gap-3 md:grid md:grid-cols-[1fr_1fr_auto]">
          {districtSelect}
          {categorySelect}
          <button type="submit" className="min-h-12 rounded-2xl bg-dark px-9 font-medium text-white hover:bg-purple">Search</button>
        </div>
        <div className="hidden justify-between md:flex">
          <button type="button" aria-expanded={panel === "tiers"} onClick={() => setPanel(panel === "tiers" ? null : "tiers")} className={toggle}>
            Tiers{f.tier && `: ${f.tier}`}
          </button>
          <button type="button" aria-expanded={panel === "filter"} onClick={() => setPanel(panel === "filter" ? null : "filter")} className={toggle}>
            <ListFilter className="size-4 shrink-0" aria-hidden /> Filter{badge}
          </button>
        </div>
        {panel && (
          <div className="hidden flex-wrap items-end justify-between gap-4 md:flex">
            {tierChips}
            <div className="flex gap-2">
              {panel === "filter" && <button type="button" onClick={clear} className={toggle}>Clear all</button>}
              <button type="submit" className="min-h-11 rounded-xl bg-dark px-5 font-medium text-white">Apply</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 md:hidden">
          <button type="button" onClick={() => sheet.current?.showModal()} className={`${toggle} min-h-12 min-w-0 justify-center !gap-1.5 !px-3`}>
            <ListFilter className="size-4 shrink-0" aria-hidden /> Filters{badge}
          </button>
          <button type="submit" className="min-h-12 rounded-xl bg-dark font-medium text-white">Search</button>
        </div>
      </div>

      {/* Mobile bottom sheet */}
      <dialog ref={sheet} aria-label="Filters" className="m-0 mt-auto max-h-[85dvh] w-full max-w-none rounded-t-3xl bg-white p-5 text-dark backdrop:bg-dark/50 md:hidden">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="t-h3">Filters</p>
            <button type="button" aria-label="Close filters" onClick={() => sheet.current?.close()} className="flex size-11 items-center justify-center"><X className="size-5" aria-hidden /></button>
          </div>
          {districtSelect}
          {categorySelect}
          {tierChips}
          <button type="button" onClick={() => apply(f)} className="whitespace-nowrap min-h-12 rounded-full bg-dark px-6 font-medium text-white">Show results</button>
          <button type="button" onClick={clear} className="whitespace-nowrap min-h-12 rounded-full bg-grey px-6 font-medium">Clear all</button>
        </div>
      </dialog>
    </form>
  );
}
