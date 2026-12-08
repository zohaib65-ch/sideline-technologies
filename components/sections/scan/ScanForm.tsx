"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { scanContent } from "@/data/scan";
import { siteConfig } from "@/data/site";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { ScanContent } from "@/types/content";

// Same brand overrides the contact form uses.
const fieldClass =
  "h-auto rounded-md border-gray-300 bg-white px-4 py-3 text-base text-forest shadow-none focus-visible:border-gray-300 focus-visible:ring-2 focus-visible:ring-forest md:text-base";
const errorFieldClass = "border-red-600 focus-visible:border-red-600 focus-visible:ring-red-600";
const labelClass = "mb-2 block text-sm font-semibold text-forest";

type Errors = ScanContent["form"]["errors"];
type FieldKey = keyof Errors;

function buildSchema(errors: Errors) {
  return z.object({
    name: z.string().trim().min(2, errors.name),
    email: z.string().trim().pipe(z.email(errors.email)),
    url: z
      .string()
      .trim()
      // Accept "app.example.com" as well as a full URL.
      .transform((value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`))
      .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: errors.url })),
    reason: z.string(),
    consent: z.literal("on", errors.consent),
  });
}

/**
 * Free-scan request. Like the contact form, the site is static, so it opens
 * the visitor's mail client with the filled-in details once Zod validation passes.
 */
export default function ScanForm({ locale }: { locale: Locale }) {
  const t = scanContent[locale].form;
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = buildSchema(t.errors).safeParse({
      name: data.get("name") ?? "",
      email: data.get("email") ?? "",
      url: data.get("url") ?? "",
      reason: data.get("reason") ?? "",
      consent: data.get("consent") ?? "",
    });

    if (!result.success) {
      const next: Partial<Record<FieldKey, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as FieldKey;
        next[key] ??= issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    const values = result.data;
    const body = [
      `${t.name}: ${values.name}`,
      `${t.email}: ${values.email}`,
      `${t.url}: ${values.url}`,
      `${t.reason}: ${values.reason || "-"}`,
      "",
      t.consent,
    ].join("\n");
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `${t.mailSubject}: ${values.url}`
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const errorText = (key: FieldKey) =>
    errors[key] ? (
      <p id={`scan-${key}-error`} className="mt-1 text-sm text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const describedBy = (key: FieldKey, extra?: string) =>
    [extra, errors[key] ? `scan-${key}-error` : undefined].filter(Boolean).join(" ") || undefined;

  if (submitted) {
    return (
      <Card className="gap-0 border-0 p-8 text-center" role="status">
        <p className="text-base text-forest">{t.thanks}</p>
      </Card>
    );
  }

  return (
    <Card className="gap-0 border-0 p-6 shadow-md md:p-10">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <Label htmlFor="scan-name" className={labelClass}>
              {t.name}
            </Label>
            <Input
              id="scan-name"
              name="name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("name")}
              className={cn(fieldClass, errors.name && errorFieldClass)}
            />
            {errorText("name")}
          </div>
          <div>
            <Label htmlFor="scan-email" className={labelClass}>
              {t.email}
            </Label>
            <Input
              id="scan-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={describedBy("email", "scan-email-hint")}
              className={cn(fieldClass, errors.email && errorFieldClass)}
            />
            {errorText("email")}
            <p id="scan-email-hint" className="mt-1 text-sm text-slate-green">
              {t.emailHint}
            </p>
          </div>
        </div>
        <div>
          <Label htmlFor="scan-url" className={labelClass}>
            {t.url}
          </Label>
          <Input
            id="scan-url"
            name="url"
            inputMode="url"
            placeholder="https://"
            aria-invalid={!!errors.url}
            aria-describedby={describedBy("url")}
            className={cn(fieldClass, errors.url && errorFieldClass)}
          />
          {errorText("url")}
        </div>
        <fieldset>
          <legend className={labelClass}>{t.reason}</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {t.reasons.map((reason, index) => (
              <label
                key={reason}
                className="flex cursor-pointer items-center gap-3 rounded-md border border-gray-300 px-4 py-3 text-base text-forest has-checked:border-forest has-checked:bg-mist"
              >
                <input
                  type="radio"
                  name="reason"
                  value={reason}
                  defaultChecked={index === 0}
                  className="size-4 accent-forest"
                />
                {reason}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className="flex items-start gap-3 text-sm text-forest">
            <input
              type="checkbox"
              name="consent"
              aria-invalid={!!errors.consent}
              aria-describedby={describedBy("consent")}
              className="mt-1 size-4 accent-forest"
            />
            <span>{t.consent}</span>
          </label>
          {errorText("consent")}
        </div>
        <Button type="submit" variant="brand" size="pill" className="self-start py-3 text-base">
          {t.submit}
        </Button>
      </form>
    </Card>
  );
}
