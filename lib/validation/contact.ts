import { contactMaxLength } from "@/data/contact";
import type { ContactFormErrors, ContactFormValues, FieldName } from "@/types/contact";

// Local part, "@", domain labels, and a TLD of 2+ letters. Deliberately
// practical rather than full RFC 5322.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
// Digits with optional leading "+", spaces, dashes, dots, brackets or "|".
const PHONE_CHARS_PATTERN = /^\+?[\d\s\-().|]+$/;
const PHONE_MIN_DIGITS = 7;
const PHONE_MAX_DIGITS = 15;
const MESSAGE_MIN_LENGTH = 10;

const tooLong = (field: FieldName, value: string): string | undefined =>
  value.length > contactMaxLength[field]
    ? `Please keep this under ${contactMaxLength[field]} characters.`
    : undefined;

/** Validates the contact form. Returns an empty object when everything is valid. */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const budget = values.budget.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Please enter your full name.";
  else errors.name = tooLong("name", name);

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  else errors.email = tooLong("email", email);

  // Optional: only validated when filled in.
  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (
      !PHONE_CHARS_PATTERN.test(phone) ||
      digits < PHONE_MIN_DIGITS ||
      digits > PHONE_MAX_DIGITS
    ) {
      errors.phone = "Please enter a valid phone number.";
    }
  }

  if (budget) errors.budget = tooLong("budget", budget);

  if (!message) errors.message = "Please tell us about your project.";
  else if (message.length < MESSAGE_MIN_LENGTH)
    errors.message = `Please tell us a bit more (at least ${MESSAGE_MIN_LENGTH} characters).`;
  else errors.message = tooLong("message", message);

  // Drop keys whose check passed so callers can test emptiness with Object.keys.
  (Object.keys(errors) as FieldName[]).forEach((key) => {
    if (!errors[key]) delete errors[key];
  });
  return errors;
}
