import type { Localized } from "@/types/content";
import type { ContactFormInput } from "@/lib/validation/contact";
import type { FieldConfig, FieldName } from "@/types/contact";

/** Maximum characters accepted per field (also enforced by the inputs). */
export const contactMaxLength: Record<FieldName, number> = {
  name: 100,
  email: 254,
  phone: 25,
  budget: 50,
  message: 2000,
};

type FieldText = Pick<FieldConfig, "label" | "placeholder">;
type FieldBase = Omit<FieldConfig, "label" | "placeholder">;

const fieldBase: FieldBase[] = [
  {
    id: "name",
    type: "text",
    required: true,
    maxLength: contactMaxLength.name,
    autoComplete: "name",
  },
  {
    id: "email",
    type: "email",
    required: true,
    maxLength: contactMaxLength.email,
    autoComplete: "email",
  },
  {
    id: "phone",
    type: "tel",
    required: false,
    maxLength: contactMaxLength.phone,
    autoComplete: "tel",
  },
  {
    id: "budget",
    type: "text",
    required: false,
    maxLength: contactMaxLength.budget,
    autoComplete: "off",
  },
];

const fieldText: Localized<Record<FieldBase["id"], FieldText>> = {
  nl: {
    name: { label: "Je naam", placeholder: "Jan" },
    email: { label: "E-mailadres", placeholder: "voorbeeld@gmail.com" },
    phone: { label: "Telefoonnummer", placeholder: "+31 | 06-12345678" },
    budget: { label: "Wat is je budget?", placeholder: "Je budget" },
  },
  en: {
    name: { label: "Your Name", placeholder: "John" },
    email: { label: "Email Address", placeholder: "example@gmail.com" },
    phone: { label: "Phone Number", placeholder: "+00 | 000-0000000" },
    budget: { label: "What's Your Budget?", placeholder: "Your Budget" },
  },
};

export const contactFields: Localized<FieldConfig[]> = {
  nl: fieldBase.map((field) => ({ ...field, ...fieldText.nl[field.id] })),
  en: fieldBase.map((field) => ({ ...field, ...fieldText.en[field.id] })),
};

export const contactInitialValues: ContactFormInput = {
  name: "",
  email: "",
  phone: "",
  budget: "",
  message: "",
};
