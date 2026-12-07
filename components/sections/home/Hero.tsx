import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative flex min-h-[60vh] w-full items-center justify-start overflow-hidden bg-mist pb-8 pt-16 sm:min-h-[65vh] md:min-h-[70vh] md:pb-12">
      <div className="pointer-events-none absolute inset-0 -top-16 z-0 h-[120%] w-full select-none">
        <Image
          src="/images/hero-background-vector.svg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-15"
        />
      </div>
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-6xl flex-col items-start px-4 pt-6 text-left md:px-8 md:pt-8 lg:mt-24">
        <h1 className="mb-4 break-words uppercase leading-tight text-ink text-4xl sm:text-5xl md:mb-6 md:text-6xl lg:mb-8 lg:leading-[1.1] lg:text-7xl xl:text-8xl 2xl:text-9xl">
          Software that&apos;s actually used. We make it work.
        </h1>
        <p className="mb-6 max-w-xl text-sm text-ink sm:text-base md:mb-8 md:text-lg">
          Sideline builds software that works. No hassle, on time, on budget.
        </p>
        <Button
          asChild
          className="h-auto bg-ink px-6 py-3 text-base font-semibold text-white duration-300 hover:bg-[#1a2f30] sm:px-7 sm:text-lg md:px-8 md:py-4"
        >
          <Link href="/get-in-touch">Start your project</Link>
        </Button>
      </div>
    </section>
  );
}
