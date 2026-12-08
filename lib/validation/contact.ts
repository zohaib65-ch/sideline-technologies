import { z } from "zod";

import { contactMaxLength } from "@/data/contact";
import {
  email,
  fullName,
  optionalPhone,
  optionalText,
  requiredText,
  type ValidationMessages,
} from "@/lib/validation/shared";

const MESSAGE_MIN_LENGTH = 10;

/** Contact form on /get-in-touch. Name, email and message are required. */
export const contactSchema = (m: ValidationMessages) =>
  z.object({
    name: fullName(m, contactMaxLength.name),
    email: email(m, contactMaxLength.email),
    phone: optionalPhone(m, contactMaxLength.phone),
    budget: optionalText(m, contactMaxLength.budget),
    message: requiredText(
      m,
      contactMaxLength.message,
      MESSAGE_MIN_LENGTH,
      m.messageShort(MESSAGE_MIN_LENGTH)
    ),
  });

export type ContactFormInput = z.input<ReturnType<typeof contactSchema>>;
export type ContactFormValues = z.output<ReturnType<typeof contactSchema>>;
