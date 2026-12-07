import { contactMaxLength } from "@/data/contact";
import type { UiStrings } from "@/data/ui";
import type { ContactFormErrors, ContactFormValues, FieldName } from "@/types/contact";

type Messages = UiStrings["contact"]["errors"];

// Local part, "@", domain labels, and a TLD of 2+ letters. Deliberately
// practical rather than full RFC 5322.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
// Digits with optional leading "+", spaces, dashes, dots, brackets or "|".
const PHONE_CHARS_PATTERN = /^\+?[\d\s\-().|]+$/;
const PHONE_MIN_DIGITS = 7;
const PHONE_MAX_DIGITS = 15;
const MESSAGE_MIN_LENGTH = 10;

const tooLong = (m: Messages, field: FieldName, value: string): string | undefined =>
  value.length > contactMaxLength[field] ? m.tooLong(contactMaxLength[field]) : undefined;

/**
 * Validates the contact form. Returns an empty object when everything is valid.
 * `m` holds the error messages in the visitor's language.
 */
export function validateContactForm(values: ContactFormValues, m: Messages): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const budget = values.budget.trim();
  const message = values.message.trim();

  if (!name) errors.name = m.nameRequired;
  else if (name.length < 2) errors.name = m.nameShort;
  else errors.name = tooLong(m, "name", name);

  if (!email) errors.email = m.emailRequired;
  else if (!EMAIL_PATTERN.test(email)) errors.email = m.emailInvalid;
  else errors.email = tooLong(m, "email", email);

  // Optional: only validated when filled in.
  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (
      !PHONE_CHARS_PATTERN.test(phone) ||
      digits < PHONE_MIN_DIGITS ||
      digits > PHONE_MAX_DIGITS
    ) {
      errors.phone = m.phoneInvalid;
    }
  }

  if (budget) errors.budget = tooLong(m, "budget", budget);

  if (!message) errors.message = m.messageRequired;
  else if (message.length < MESSAGE_MIN_LENGTH) errors.message = m.messageShort(MESSAGE_MIN_LENGTH);
  else errors.message = tooLong(m, "message", message);

  // Drop keys whose check passed so callers can test emptiness with Object.keys.
  (Object.keys(errors) as FieldName[]).forEach((key) => {
    if (!errors[key]) delete errors[key];
  });
  return errors;
}
