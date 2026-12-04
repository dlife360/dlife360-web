"use client";

import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { useController, useFormContext, useWatch } from "react-hook-form";

export const inputClass =
  "min-h-12 w-full rounded-xl border border-dark/15 bg-white px-4 text-[16px] placeholder:text-muted aria-invalid:border-danger";

function useError(name: string) {
  const { formState: { errors } } = useFormContext();
  return (errors[name] as { message?: string } | undefined)?.message;
}

function Message({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  if (!error && !hint) return null;
  return <p id={id} role={error ? "alert" : undefined} className={`t-small ${error ? "text-danger" : "text-muted"}`}>{error ?? hint}</p>;
}

function Head({ htmlFor, label, optional, count }: { htmlFor: string; label: string; optional?: boolean; count?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center gap-2"><label htmlFor={htmlFor} className="t-small font-medium">{label}</label>{count}</span>
      {optional && <span className="t-small text-muted">(optional)</span>}
    </div>
  );
}

type Base = { name: string; label: string; hint?: string; optional?: boolean };

export function TextField({ name, label, hint, optional, ...rest }: Base & ComponentProps<"input">) {
  const id = useId();
  const error = useError(name);
  const { register } = useFormContext();
  return (
    <div className="flex flex-col gap-2">
      <Head htmlFor={id} label={label} optional={optional} />
      <input id={id} className={inputClass} aria-invalid={Boolean(error)} aria-describedby={`${id}-msg`} aria-required={!optional} {...rest} {...register(name)} />
      <Message id={`${id}-msg`} error={error} hint={hint} />
    </div>
  );
}

function Count({ name, max }: { name: string; max: number }) {
  const value = (useWatch({ name }) as string) ?? "";
  return <span className="t-small rounded-full border border-line px-2 text-muted">{value.length}/{max}</span>;
}

export function CountedField({ name, label, hint, optional, max, area, placeholder }: Base & { max: number; area?: boolean; placeholder?: string }) {
  const id = useId();
  const error = useError(name);
  const { register } = useFormContext();
  const props = { id, maxLength: max, placeholder, "aria-invalid": Boolean(error), "aria-describedby": `${id}-msg`, ...register(name) };
  return (
    <div className="flex flex-col gap-2">
      <Head htmlFor={id} label={label} optional={optional} count={<Count name={name} max={max} />} />
      {area ? <textarea rows={4} className={`${inputClass} py-3`} {...props} /> : <input className={inputClass} {...props} />}
      <Message id={`${id}-msg`} error={error} hint={hint} />
    </div>
  );
}

export function SelectField({ name, label, hint, placeholder, options }: Base & { placeholder?: string; options: readonly string[] }) {
  const id = useId();
  const error = useError(name);
  const { register } = useFormContext();
  return (
    <div className="flex flex-col gap-2">
      <Head htmlFor={id} label={label} />
      <div className="relative">
        <select id={id} className={`${inputClass} appearance-none pr-10`} aria-invalid={Boolean(error)} aria-describedby={`${id}-msg`} {...register(name)}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" aria-hidden />
      </div>
      <Message id={`${id}-msg`} error={error} hint={hint} />
    </div>
  );
}

/** Dropdown with checkboxes. */
export function MultiSelectField({ name, label, hint, placeholder, options, max }: Base & { placeholder: string; options: readonly string[]; max?: number }) {
  const id = useId();
  const error = useError(name);
  const { field: { value: stored, onChange, ref } } = useController({ name });
  const value = (stored as string[]) ?? [];
  return (
    <div className="flex flex-col gap-2">
      <span id={`${id}-label`} className="t-small font-medium">{label}</span>
      <details className="group" onKeyDown={(e) => e.key === "Escape" && e.currentTarget.removeAttribute("open")}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) e.currentTarget.removeAttribute("open"); }}>
        <summary ref={ref} aria-labelledby={`${id}-label`} tabIndex={0}
          className={`${inputClass} flex cursor-pointer list-none items-center justify-between gap-2 py-2.5 [&::-webkit-details-marker]:hidden ${error ? "border-danger" : ""}`}>
          <span className={value.length ? "" : "text-muted"}>{value.length ? value.join(", ") : placeholder}</span>
          <ChevronDown className="size-4 shrink-0 group-open:rotate-180" aria-hidden />
        </summary>
        <div role="group" aria-labelledby={`${id}-label`} tabIndex={-1} className="mt-2 grid max-h-64 overflow-y-auto rounded-xl border border-line bg-white p-2 shadow-card md:grid-cols-2">
          {options.map((o) => {
            const checked = value.includes(o);
            return (
              <label key={o} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2 hover:bg-grey">
                <input type="checkbox" className="size-4 accent-purple" checked={checked} disabled={!checked && max !== undefined && value.length >= max}
                  onChange={() => onChange(checked ? value.filter((v) => v !== o) : [...value, o])} />
                {o}
              </label>
            );
          })}
        </div>
      </details>
      <Message id={`${id}-msg`} error={error} hint={hint} />
    </div>
  );
}

export function ChoiceField({ name, label, hint, optional, options, type = "radio", columns }: Base & { options: readonly string[]; type?: "radio" | "checkbox"; columns?: 1 | 2 }) {
  const id = useId();
  const error = useError(name);
  const { register } = useFormContext();
  const layout = columns === 1 ? "flex flex-col" : columns === 2 ? "grid md:grid-cols-2 md:gap-x-6" : "flex flex-col md:flex-row md:flex-wrap md:gap-x-6";
  return (
    <fieldset className="flex flex-col gap-3" aria-describedby={`${id}-msg`}>
      <legend className="mb-3 flex w-full justify-between gap-2 font-medium leading-6">
        {label}{optional && <span className="font-normal text-muted">(optional)</span>}
      </legend>
      <Message id={`${id}-msg`} hint={hint} />
      <div className={layout}>
        {options.map((o) => (
          <label key={o} className="flex min-h-11 cursor-pointer items-center gap-3 leading-6">
            <input type={type} value={o} className="size-4.5 shrink-0 accent-purple" {...register(name)} />
            {o}
          </label>
        ))}
      </div>
      {error && <Message id={`${id}-err`} error={error} />}
    </fieldset>
  );
}

export function CheckField({ name, children }: { name: string; children: ReactNode }) {
  const id = useId();
  const error = useError(name);
  const { register } = useFormContext();
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-start gap-2.5 py-2.5">
        <input type="checkbox" className="mt-0.5 size-4.5 shrink-0 accent-purple" aria-invalid={Boolean(error)} aria-describedby={`${id}-msg`} {...register(name)} />
        <span>{children}</span>
      </label>
      <Message id={`${id}-msg`} error={error} />
    </div>
  );
}

export function PhoneField({ name, label, placeholder, codes }: { name: string; label: string; placeholder: string; codes: readonly string[] }) {
  const id = useId();
  const error = useError(name);
  const { register } = useFormContext();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-small font-medium">{label}</label>
      <div className={`flex min-h-12 items-center rounded-xl border bg-white focus-within:border-purple ${error ? "border-danger" : "border-dark/15"}`}>
        <select aria-label="Country code" className="min-h-11 rounded-l-xl bg-transparent pl-3 pr-1 text-[16px]" {...register("dialCode")}>
          {codes.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <span aria-hidden className="mx-2 h-6 w-px bg-line" />
        <input id={id} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={`${id}-msg`}
          className="min-h-11 min-w-0 flex-1 rounded-r-xl bg-transparent pr-4 text-[16px]" {...register(name)} />
      </div>
      <Message id={`${id}-msg`} error={error} />
    </div>
  );
}

export function FormGroup({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5 border-t border-line py-6 first:border-t-0">
      {title && <h3 className="t-h4 font-semibold">{title}</h3>}
      {children}
    </section>
  );
}
