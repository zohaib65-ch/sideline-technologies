import { z } from "zod";

import type { UiStrings } from "@/data/ui";

/** Validation messages in the visitor's language (from `ui[locale].validation`). */
export type ValidationMessages = UiStrings["validation"];

// Digits with optional leading "+", spaces, dashes, dots, brackets or "|".
const PHONE_CHARS_PATTERN = /^\+?[\d\s\-().|]+$/;
const PHONE_MIN_DIGITS = 7;
const PHONE_MAX_DIGITS = 15;

/** Required free text with a minimum and maximum length (after trimming). */
export const requiredText = (m: ValidationMessages, max: number, min = 1, minMessage?: string) =>
  z
    .string()
    .trim()
    .min(1, m.required)
    .min(min, minMessage ?? m.required)
    .max(max, m.tooLong(max));

/** Optional free text: empty is fine, otherwise capped at `max`. */
export const optionalText = (m: ValidationMessages, max: number) =>
  z.string().trim().max(max, m.tooLong(max));

export const fullName = (m: ValidationMessages, max = 100) => requiredText(m, max, 2, m.nameShort);

export const email = (m: ValidationMessages, max = 254) =>
  z.string().trim().min(1, m.required).max(max, m.tooLong(max)).pipe(z.email(m.email));

/** Optional phone number: 7–15 digits, common separators allowed. */
export const optionalPhone = (m: ValidationMessages, max = 25) =>
  z
    .string()
    .trim()
    .max(max, m.tooLong(max))
    .refine((value) => {
      if (!value) return true;
      const digits = value.replace(/\D/g, "").length;
      return (
        PHONE_CHARS_PATTERN.test(value) && digits >= PHONE_MIN_DIGITS && digits <= PHONE_MAX_DIGITS
      );
    }, m.phone);

/** A public web address; "app.example.com" is accepted and gets "https://" added. */
export const webAddress = (m: ValidationMessages, max = 2048) =>
  z
    .string()
    .trim()
    .min(1, m.required)
    .max(max, m.tooLong(max))
    .transform((value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`))
    .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: m.url }));
