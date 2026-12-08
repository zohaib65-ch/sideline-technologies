"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Loader2 } from "lucide-react";

import { fieldClass, labelClass, messageClass } from "@/components/sections/form-styles";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactFields, contactInitialValues, contactMaxLength } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { openMailto } from "@/lib/mailto";
import { cn } from "@/lib/utils";
import {
  contactSchema,
  type ContactFormInput,
  type ContactFormValues,
} from "@/lib/validation/contact";

type Status = "idle" | "success" | "error";

export default function ContactForm({ locale }: { locale: Locale }) {
  const t = ui[locale].contact;
  const f = ui[locale].form;
  const schema = useMemo(() => contactSchema(ui[locale].validation), [locale]);
  const [status, setStatus] = useState<Status>("idle");

  const form = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: contactInitialValues,
    mode: "onTouched",
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (values: ContactFormValues) => {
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

    try {
      await openMailto(siteConfig.email, t.mailSubject(values.name), body);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <Card className="items-center gap-3 border-0 p-8 text-center" role="status">
        <CircleCheck aria-hidden="true" className="size-10 text-evergreen" />
        <h3 className="text-xl font-bold text-forest">{t.thanks}</h3>
        <p className="text-base text-forest">
          {t.thanksText}{" "}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold underline">
            {siteConfig.email}
          </a>
          .
        </p>
        <Button variant="brand-outline" size="pill" onClick={() => setStatus("idle")}>
          {f.sendAnother}
        </Button>
      </Card>
    );
  }

  return (
    <Form {...form}>
      <form className="flex flex-col gap-7" noValidate onSubmit={form.handleSubmit(onSubmit)}>
        {contactFields[locale].map((field) => (
          <FormField
            key={field.id}
            control={form.control}
            name={field.id}
            render={({ field: input }) => (
              <FormItem>
                <FormLabel className={labelClass}>
                  {field.label}
                  {!field.required && (
                    <span className="font-normal text-slate-green">{t.optional}</span>
                  )}
                </FormLabel>
                <FormControl>
                  <Input
                    type={field.type}
                    placeholder={field.placeholder}
                    maxLength={field.maxLength}
                    autoComplete={field.autoComplete}
                    aria-required={field.required}
                    className={fieldClass}
                    {...input}
                  />
                </FormControl>
                <FormMessage className={messageClass} />
              </FormItem>
            )}
          />
        ))}

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClass}>{t.message}</FormLabel>
              <FormControl>
                <Textarea
                  rows={4}
                  placeholder={t.messagePlaceholder}
                  maxLength={contactMaxLength.message}
                  aria-required
                  className={cn(fieldClass, "field-sizing-fixed resize-none")}
                  {...field}
                />
              </FormControl>
              <FormMessage className={messageClass} />
            </FormItem>
          )}
        />

        {status === "error" && (
          <p role="alert" className="flex items-start gap-2 text-sm text-red-600">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              {f.error}{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold underline">
                {siteConfig.email}
              </a>
              .
            </span>
          </p>
        )}

        <Button
          type="submit"
          variant="forest"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="mt-2 h-auto self-start px-8 py-2 text-base"
        >
          {isSubmitting && <Loader2 aria-hidden="true" className="animate-spin" />}
          {isSubmitting ? f.sending : t.send}
        </Button>
      </form>
    </Form>
  );
}
