import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-mist px-4 text-center">
      <p className="mb-4 text-8xl font-extrabold uppercase text-forest md:text-9xl">404</p>
      <h1 className="mb-4 text-2xl font-bold uppercase text-evergreen md:text-3xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mb-8 max-w-md text-base text-evergreen md:text-lg">
        The page you&apos;re looking for was moved, removed, or never built. Unlike our software.
      </p>
      <Link
        href="/"
        className="rounded-full bg-evergreen px-8 py-3 text-base font-semibold text-white transition hover:bg-[#1a2f30]"
      >
        Back to home
      </Link>
    </main>
  );
}
