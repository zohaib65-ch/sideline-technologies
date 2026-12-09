import { clientNames } from "@/data/cases";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * "We built or checked software for" + the client names.
 * `band`: full-width dark band (same colour as the CodeGuard block); otherwise an even logo wall for light sections.
 */
export default function ClientStrip({
  locale,
  className,
  band = false,
}: {
  locale: Locale;
  className?: string;
  band?: boolean;
}) {
  const label = ui[locale].detail.clientsLabel;

  if (band) {
    return (
      <section aria-label={label} className={cn("w-full bg-abyss py-12", className)}>
        <p className="mx-auto mb-8 w-full max-w-6xl px-4 text-center text-xs font-semibold tracking-wide text-sage uppercase md:px-8">
          {label}
        </p>
        <ul className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-5 px-4 md:gap-x-14 md:px-8">
          {clientNames.map((name) => (
            <li
              key={name}
              className="text-lg font-medium text-mint/90 transition-colors duration-300 hover:text-sage sm:text-xl md:text-2xl"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <p className="text-xs font-semibold tracking-wide text-slate-green uppercase">{label}</p>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-light bg-line-light sm:grid-cols-3 lg:grid-cols-6">
        {clientNames.map((name) => (
          <li
            key={name}
            className="flex items-center justify-center bg-mist px-3 py-5 text-center text-base font-medium text-evergreen sm:text-lg md:py-6"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
