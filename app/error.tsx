"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-mist px-4 text-center">
      <p className="mb-4 text-8xl font-extrabold text-forest uppercase md:text-9xl">Oops</p>
      <h1 className="mb-4 text-2xl font-bold text-evergreen uppercase md:text-3xl">
        Something went wrong
      </h1>
      <p className="mb-8 max-w-md text-base text-evergreen md:text-lg">
        An unexpected error occurred. Try again, or head back to the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button variant="brand" size="pill" className="px-8 py-3 text-base" onClick={reset}>
          Try again
        </Button>
        <Button asChild variant="brand-outline" size="pill" className="px-8 py-3 text-base">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </main>
  );
}
