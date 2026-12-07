import type { Metadata } from "next";

import WorkPage from "@/components/pages/WorkPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("work", "en");

export default function Page() {
  return <WorkPage locale="en" />;
}
