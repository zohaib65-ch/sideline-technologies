import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface BenefitPointsProps {
  points: string[];
  tone?: "dark" | "light";
}

export function BenefitPoints({ points, tone = "dark" }: BenefitPointsProps) {
  const textColor = tone === "dark" ? "text-gray-900" : "text-mint";
  return (
    <ul className="mt-6 flex flex-col gap-y-2">
      {points.map((point) => (
        <li
          key={point}
          className={cn(
            "flex h-9 items-center gap-3 text-sm leading-6 font-medium md:h-10",
            textColor
          )}
        >
          <span className="flex w-6 shrink-0 justify-center">
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={2.5}
              className={cn("h-5 w-5", tone === "dark" ? "text-black" : "text-mint")}
            />
          </span>
          <span className="flex-1">{point}</span>
        </li>
      ))}
    </ul>
  );
}
