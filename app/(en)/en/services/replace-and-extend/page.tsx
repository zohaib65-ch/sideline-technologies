import type { Metadata } from "next";

import ServiceDetailPage from "@/components/pages/ServiceDetailPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("serviceReplace", "en");

export default function Page() {
  return <ServiceDetailPage locale="en" service="replace" />;
}
