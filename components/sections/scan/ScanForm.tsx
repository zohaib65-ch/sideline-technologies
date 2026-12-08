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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { scanContent } from "@/data/scan";
import { siteConfig } from "@/data/site";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { openMailto } from "@/lib/mailto";
import { scanSchema, type ScanFormInput, type ScanFormValues } from "@/lib/validation/scan";

type Status = "idle" | "success" | "error";

/**
 * Free-scan request. Like the contact form, the site is static, so it opens
 * the visitor's mail client with the filled-in details once validation passes.
 */
export default function ScanForm({ locale }: { locale: Locale }) {
  const t = scanContent[locale].form;
  const f = ui[locale].form;
  const schema = useMemo(() => scanSchema(ui[locale].validation), [locale]);
  const [status, setStatus] = useState<Status>("idle");

  const form = useForm<ScanFormInput, unknown, ScanFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", url: "", reason: t.reasons[0] ?? "", consent: false },
    mode: "onTouched",
  });
  const { isSubmitting } = form.formState;

  const onSubmit = async (values: ScanFormValues) => {
    const body = [
      `${t.name}: ${values.name}`,
      `${t.email}: ${values.email}`,
      `${t.url}: ${values.url}`,
      `${t.reason}: ${values.reason}`,
      "",
      t.consent,
    ].join("\n");

    try {
      await openMailto(siteConfig.email, `${t.mailSubject}: ${values.url}`, body);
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
        <p className="text-base text-forest">{t.thanks}</p>
        <Button variant="brand-outline" size="pill" onClick={() => setStatus("idle")}>
          {f.sendAnother}
        </Button>
      </Card>
    );
  }

  return (
    <Card className="gap-0 border-0 p-6 shadow-md md:p-10">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="content-start">
                  <FormLabel className={labelClass}>{t.name}</FormLabel>
                  <FormControl>
                    <Input autoComplete="name" aria-required className={fieldClass} {...field} />
                  </FormControl>
                  <FormMessage className={messageClass} />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="content-start">
                  <FormLabel className={labelClass}>{t.email}</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="email"
                      aria-required
                      className={fieldClass}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-sm text-slate-green">
                    {t.emailHint}
                  </FormDescription>
                  <FormMessage className={messageClass} />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="url"
            render={({ field }) => (
              <FormItem>
                <FormLabel className={labelClass}>{t.url}</FormLabel>
                <FormControl>
                  <Input
                    inputMode="url"
                    placeholder="https://"
                    aria-required
                    className={fieldClass}
                    {...field}
                  />
                </FormControl>
                <FormMessage className={messageClass} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <fieldset>
                  <legend className={`${labelClass} mb-2`}>{t.reason}</legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {t.reasons.map((reason) => (
                      <label
                        key={reason}
                        className="flex cursor-pointer items-center gap-3 rounded-md border border-gray-300 px-4 py-3 text-base text-forest transition-colors has-checked:border-forest has-checked:bg-mist"
                      >
                        <input
                          type="radio"
                          name={field.name}
                          value={reason}
                          checked={field.value === reason}
                          onChange={() => field.onChange(reason)}
                          onBlur={field.onBlur}
                          className="size-4 accent-forest"
                        />
                        {reason}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <FormMessage className={messageClass} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="consent"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-start gap-3">
                  <FormControl>
                    <input
                      type="checkbox"
                      name={field.name}
                      ref={field.ref}
                      checked={field.value}
                      onChange={(event) => field.onChange(event.target.checked)}
                      onBlur={field.onBlur}
                      aria-required
                      className="mt-1 size-4 shrink-0 accent-forest"
                    />
                  </FormControl>
                  <FormLabel className="text-sm leading-normal font-normal text-forest">
                    {t.consent}
                  </FormLabel>
                </div>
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
            variant="brand"
            size="pill"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="self-start py-3 text-base"
          >
            {isSubmitting && <Loader2 aria-hidden="true" className="animate-spin" />}
            {isSubmitting ? f.sending : t.submit}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
