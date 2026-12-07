import type { Metadata } from "next";

import ContactPage from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("contact", "nl");

export default function Page() {
  return <ContactPage locale="nl" />;
}
