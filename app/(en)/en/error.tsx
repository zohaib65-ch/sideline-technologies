"use client";

import ErrorView from "@/components/pages/ErrorView";

export default function ErrorPage(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorView locale="en" {...props} />;
}
