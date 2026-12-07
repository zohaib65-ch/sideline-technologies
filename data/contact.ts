import type { ContactFormValues, FieldConfig } from "@/types/contact";

export const contactFields: FieldConfig[] = [
  { id: "name", label: "Your Name", type: "text", placeholder: "John", required: true },
  { id: "email", label: "Email Address", type: "email", placeholder: "example@gmail.com", required: true },
  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+00 | 000-0000000", required: false },
  { id: "budget", label: "What's Your Budget?", type: "text", placeholder: "Your Budget", required: false },
];

export const contactInitialValues: ContactFormValues = { name: "", email: "", phone: "", budget: "", message: "" };
