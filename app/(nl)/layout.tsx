import type { Metadata } from "next";
import type React from "react";

import SiteShell from "@/components/layout/SiteShell";
import { rootMetadata } from "@/lib/seo";

export const metadata: Metadata = rootMetadata("nl");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="nl">{children}</SiteShell>;
}
