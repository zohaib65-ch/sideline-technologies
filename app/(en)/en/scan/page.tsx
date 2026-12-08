import type { Metadata } from "next";

import ScanPage from "@/components/pages/ScanPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("scan", "en");

export default function Page() {
  return <ScanPage locale="en" />;
}
