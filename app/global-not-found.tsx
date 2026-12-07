import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { nohemi } from "@/lib/fonts";

import "@/styles/globals.css";

// Shown for any unknown URL in either language, so the copy is bilingual.
export const metadata: Metadata = {
  title: "404 | Sideline Technologies",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="nl" className={nohemi.variable} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <main className="flex min-h-screen w-full flex-col items-center justify-center bg-mist px-4 text-center">
          <p className="mb-4 text-8xl font-extrabold text-forest uppercase md:text-9xl">404</p>
          <h1 className="mb-2 text-2xl font-bold text-evergreen uppercase md:text-3xl">
            Deze pagina bestaat niet
          </h1>
          <p lang="en" className="mb-8 text-lg font-medium text-slate-green uppercase">
            This page doesn&apos;t exist
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild variant="brand" size="pill" className="px-8 py-3 text-base">
              <Link href="/">Naar home</Link>
            </Button>
            <Button asChild variant="brand-outline" size="pill" className="px-8 py-3 text-base">
              <Link href="/en/" lang="en">
                Back to home
              </Link>
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
