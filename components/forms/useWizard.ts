"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm, type DefaultValues, type FieldValues, type Resolver } from "react-hook-form";
import type { z } from "zod";

/**
 * Multi-step form state. Each step is validated against its own schema, and answers
 * (never files or consent) are saved to localStorage as the person types.
 */
export function useWizard<T extends FieldValues>(key: string, schemas: readonly z.ZodType[], defaults: DefaultValues<T>) {
  const [step, setStep] = useState(0);

  const resolver: Resolver<T> = async (values, context, options) => {
    const result = await zodResolver(schemas[step] as never)(values as never, context, options as never);
    // Keep every answer, not only the fields of the current step.
    return (Object.keys(result.errors).length ? result : { values, errors: {} }) as never;
  };
  const form = useForm<T>({ resolver, defaultValues: defaults, shouldUnregister: false });
  const { reset, watch } = form;
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (saved?.values) {
        reset({ ...(defaults as object), ...saved.values, consent: false } as never);
        setStep(Math.min(Math.max(0, Number(saved.step) || 0), schemas.length - 1));
      }
    } catch {
      // Storage is unavailable or the saved draft is unreadable: start fresh.
    }
    setRestored(true);
    // Restore once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!restored) return;
    const save = (values: unknown) => {
      try {
        localStorage.setItem(key, JSON.stringify({ step, values: { ...(values as object), consent: false } }));
      } catch {}
    };
    save(form.getValues());
    const sub = watch(save);
    return () => sub.unsubscribe();
  }, [key, step, restored, watch, form]);

  const clear = () => {
    setRestored(false);
    try {
      localStorage.removeItem(key);
    } catch {}
  };

  return { form, step, setStep, restored, clear };
}
