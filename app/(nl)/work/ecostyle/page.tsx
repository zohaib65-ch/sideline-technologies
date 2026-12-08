import type { Metadata } from "next";

import CaseDetailPage from "@/components/pages/CaseDetailPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("caseEcostyle", "nl");

export default function Page() {
  return <CaseDetailPage locale="nl" caseKey="ecostyle" />;
}
