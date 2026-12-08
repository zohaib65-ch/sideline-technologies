import { z } from "zod";

import { email, fullName, webAddress, type ValidationMessages } from "@/lib/validation/shared";

/** Free external scan request on /scan. Every field is required. */
export const scanSchema = (m: ValidationMessages) =>
  z.object({
    name: fullName(m),
    email: email(m),
    url: webAddress(m),
    reason: z.string().min(1, m.required),
    consent: z.boolean().refine((value) => value, m.consent),
  });

export type ScanFormInput = z.input<ReturnType<typeof scanSchema>>;
export type ScanFormValues = z.output<ReturnType<typeof scanSchema>>;
