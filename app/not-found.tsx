import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-mist px-4 text-center">
      <p className="mb-4 text-8xl font-extrabold text-forest uppercase md:text-9xl">404</p>
      <h1 className="mb-4 text-2xl font-bold text-evergreen uppercase md:text-3xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mb-8 max-w-md text-base text-evergreen md:text-lg">
        The page you&apos;re looking for was moved, removed, or never built. Unlike our software.
      </p>
      <Button asChild variant="brand" size="pill" className="px-8 py-3 text-base">
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  );
}
