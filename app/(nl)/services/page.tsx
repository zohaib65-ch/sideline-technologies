import type { Metadata } from "next";

import ServicesPage from "@/components/pages/ServicesPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("services", "nl");

export default function Page() {
  return <ServicesPage locale="nl" />;
}
