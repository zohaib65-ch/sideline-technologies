import { CalendarCheck, Eye, LockKeyhole, type LucideIcon } from "lucide-react";

import { promises } from "@/data/about";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// One icon per promise, in the order of `promises`.
const icons: LucideIcon[] = [CalendarCheck, Eye, LockKeyhole];

interface PromiseListProps {
  locale: Locale;
  tone?: "light" | "dark";
  className?: string;
}

/** The three promises: fixed price and date, weekly progress, code stays yours. */
export default function PromiseList({ locale, tone = "light", className }: PromiseListProps) {
  const dark = tone === "dark";
  return (
    <ul className={cn("grid grid-cols-1 gap-6 md:grid-cols-3", className)}>
      {promises[locale].map((promise, index) => {
        const Icon = icons[index] ?? CalendarCheck;
        return (
          <li
            key={promise.title}
            className={cn(
              "flex flex-col gap-4 rounded-2xl border p-6 md:p-8",
              dark ? "border-line-dark text-mint" : "border-line-light bg-white text-slate-green"
            )}
          >
            <Icon
              aria-hidden="true"
              className={cn("size-7", dark ? "text-sage" : "text-evergreen")}
            />
            <h3
              className={cn(
                "text-xl font-medium tracking-tight md:text-2xl",
                dark ? "text-white" : "text-evergreen"
              )}
            >
              {promise.title}
            </h3>
            <p className="text-base">{promise.description}</p>
          </li>
        );
      })}
    </ul>
  );
}
