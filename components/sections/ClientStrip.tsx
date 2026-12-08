import { clientNames } from "@/data/cases";
import { ui } from "@/data/ui";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** "We built or checked software for" + the client names as an even logo wall. */
export default function ClientStrip({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <p className="text-xs font-semibold tracking-wide text-slate-green uppercase">
        {ui[locale].detail.clientsLabel}
      </p>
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
