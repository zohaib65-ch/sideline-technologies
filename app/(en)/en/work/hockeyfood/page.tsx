import type { Metadata } from "next";

import CaseDetailPage from "@/components/pages/CaseDetailPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("caseHockeyfood", "en");

export default function Page() {
  return <CaseDetailPage locale="en" caseKey="hockeyfood" />;
}
