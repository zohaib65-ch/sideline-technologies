import type { Metadata } from "next";

import HomePage from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("home", "nl");

export default function Page() {
  return <HomePage locale="nl" />;
}
