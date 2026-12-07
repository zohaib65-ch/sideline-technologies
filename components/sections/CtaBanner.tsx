import Link from "next/link";

interface CtaBannerProps {
  eyebrow?: string;
}

export default function CtaBanner({ eyebrow = "Let's get started" }: CtaBannerProps) {
  return (
    <section className="mt-14 flex w-full flex-col items-center justify-center bg-abyss px-4 py-28 text-center md:mt-28">
      <div className="w-full max-w-3xl">
        <p className="mb-7 text-base font-medium tracking-wide text-white uppercase md:text-lg">
          {eyebrow}
        </p>
        <Link
          href="/get-in-touch"
          className="inline-block text-3xl whitespace-nowrap text-white uppercase transition-colors duration-300 hover:text-gray-200 md:text-5xl lg:text-6xl"
        >
          Start your project
          <span className="mt-2 block border-b-2 border-white" />
        </Link>
        <p className="mt-8 text-base font-medium text-white uppercase md:text-lg">
          Free conversation? 30 minutes, no obligations
        </p>
      </div>
    </section>
  );
}
