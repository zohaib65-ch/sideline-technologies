import type { Metadata } from "next";

import CareersPage from "@/components/pages/CareersPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("careers", "nl");

export default function Page() {
  return <CareersPage locale="nl" />;
}
