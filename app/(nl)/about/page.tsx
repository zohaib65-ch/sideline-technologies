import type { Metadata } from "next";

import AboutPage from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("about", "nl");

export default function Page() {
  return <AboutPage locale="nl" />;
}
