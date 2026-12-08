/** Shapes for the contact form on /get-in-touch. Values are typed from the Zod schema. */

export type FieldName = "name" | "email" | "phone" | "budget" | "message";

export interface FieldConfig {
  id: Exclude<FieldName, "message">;
  label: string;
  type: "text" | "email" | "tel";
  placeholder: string;
  required: boolean;
  maxLength: number;
  autoComplete: string;
}
