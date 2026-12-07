import type { Metadata } from "next";

import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Get In Touch",
  description:
    "Tell us about your project. We'll tell you honestly if we can help. Free 30-minute conversation, no obligations.",
  alternates: { canonical: "/get-in-touch" },
};

export default function GetInTouchPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-mist">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-8 md:py-24">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col items-start">
              <h1 className="text-left text-4xl leading-tight text-forest uppercase md:text-5xl lg:text-6xl">
                Let&apos;s talk
              </h1>
            </div>
            <div>
              <h2 className="mb-8 text-lg leading-tight text-forest uppercase md:text-2xl">
                Tell us about your project. We&apos;ll tell you honestly if we can help.
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
