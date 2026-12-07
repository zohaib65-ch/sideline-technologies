/** Shapes for the contact form on /get-in-touch. */

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  budget: string;
  message: string;
}

export type FieldName = keyof ContactFormValues;
export type ContactFormErrors = Partial<Record<FieldName, string>>;

export interface FieldConfig {
  id: Exclude<FieldName, "message">;
  label: string;
  type: "text" | "email" | "tel";
  placeholder: string;
  required: boolean;
  maxLength: number;
  autoComplete: string;
}
