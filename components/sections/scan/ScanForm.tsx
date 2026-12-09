"use client";

import { cn } from "@/lib/utils";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Toaster, toast } from "sonner";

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
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { scanSchema, type ScanFormInput, type ScanFormValues } from "@/lib/validation/scan";

/**
 * Free-scan request. Front-end only for now: after validation it shows a short
 * loading state and a confirmation toast, then clears the form. Nothing is sent yet.
 */
export default function ScanForm({ locale }: { locale: Locale }) {
  const t = scanContent[locale].form;
  const f = ui[locale].form;
  const schema = useMemo(() => scanSchema(ui[locale].validation), [locale]);

  const form = useForm<ScanFormInput, unknown, ScanFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", url: "", reason: t.reasons[0] ?? "", consent: false },
    mode: "onTouched",
  });
  const { isSubmitting } = form.formState;

  // TODO: send the request to a backend once one exists.
  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    toast.success(t.toastTitle, { description: t.toastText });
    form.reset();
  };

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
                    className={cn(fieldClass, "placeholder:text-forest/50")}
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
      <Toaster position="bottom-right" richColors closeButton />
    </Card>
  );
}
