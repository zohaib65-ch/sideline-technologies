import type { Metadata } from "next";

import CodeGuardPage from "@/components/pages/CodeGuardPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("codeguard", "en");

export default function Page() {
  return <CodeGuardPage locale="en" />;
}
