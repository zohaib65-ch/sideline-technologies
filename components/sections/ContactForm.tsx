"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactFields, contactInitialValues, contactMaxLength } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import type { ContactFormErrors, ContactFormValues, FieldName } from "@/types/contact";
import { cn } from "@/lib/utils";
import { validateContactForm } from "@/lib/validation/contact";

// Brand overrides for the Shadcn Input/Textarea defaults.
const fieldClass =
  "h-auto rounded-md border-gray-300 bg-white px-4 py-3 text-base text-forest shadow-none focus-visible:border-gray-300 focus-visible:ring-2 focus-visible:ring-forest md:text-base";
const labelClass = "mb-2 block text-sm font-semibold text-forest";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function ContactForm({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  const [values, setValues] = useState<ContactFormValues>(contactInitialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values, t.errors);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const body = [
      `${t.mailLabels.name}: ${values.name}`,
      `${t.mailLabels.email}: ${values.email}`,
      values.phone && `${t.mailLabels.phone}: ${values.phone}`,
      values.budget && `${t.mailLabels.budget}: ${values.budget}`,
      "",
      values.message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      t.mailSubject(values.name)
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card className="gap-0 border-0 p-8 text-center" role="status">
        <h3 className="mb-2 text-xl font-bold text-forest">{t.thanks}</h3>
        <p className="text-base text-forest">
          {t.thanksText}{" "}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold underline">
            {siteConfig.email}
          </a>
          .
        </p>
      </Card>
    );
  }

  return (
    <form className="flex flex-col gap-7" noValidate onSubmit={handleSubmit}>
      {contactFields[locale].map((field) => (
        <div key={field.id}>
          <Label className={labelClass} htmlFor={field.id}>
            {field.label}
            {!field.required && (
              <span className="pl-1 font-normal text-slate-green">{t.optional}</span>
            )}
          </Label>
          <Input
            type={field.type}
            id={field.id}
            name={field.id}
            placeholder={field.placeholder}
            value={values[field.id]}
            maxLength={field.maxLength}
            autoComplete={field.autoComplete}
            required={field.required}
            onChange={handleChange}
            aria-invalid={Boolean(errors[field.id])}
            aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
            className={fieldClass}
          />
          <FieldError id={`${field.id}-error`} message={errors[field.id]} />
        </div>
      ))}

      <div>
        <Label className={labelClass} htmlFor="message">
          {t.message}
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder={t.messagePlaceholder}
          value={values.message}
          maxLength={contactMaxLength.message}
          required
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(fieldClass, "field-sizing-fixed resize-none")}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      <Button type="submit" variant="forest" className="mt-2 h-auto self-start px-8 py-2 text-base">
        {t.send}
      </Button>
    </form>
  );
}
