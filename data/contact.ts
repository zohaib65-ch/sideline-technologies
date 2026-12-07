import type { ContactFormValues, FieldConfig, FieldName } from "@/types/contact";

/** Maximum characters accepted per field (also enforced by the inputs). */
export const contactMaxLength: Record<FieldName, number> = {
  name: 100,
  email: 254,
  phone: 25,
  budget: 50,
  message: 2000,
};

export const contactFields: FieldConfig[] = [
  {
    id: "name",
    label: "Your Name",
    type: "text",
    placeholder: "John",
    required: true,
    maxLength: contactMaxLength.name,
    autoComplete: "name",
  },
  {
    id: "email",
    label: "Email Address",
    type: "email",
    placeholder: "example@gmail.com",
    required: true,
    maxLength: contactMaxLength.email,
    autoComplete: "email",
  },
  {
    id: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "+00 | 000-0000000",
    required: false,
    maxLength: contactMaxLength.phone,
    autoComplete: "tel",
  },
  {
    id: "budget",
    label: "What's Your Budget?",
    type: "text",
    placeholder: "Your Budget",
    required: false,
    maxLength: contactMaxLength.budget,
    autoComplete: "off",
  },
];

export const contactInitialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  budget: "",
  message: "",
};
