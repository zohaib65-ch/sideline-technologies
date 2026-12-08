import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Point } from "@/types/content";

interface PointListProps {
  items: (Point | string)[];
  tone?: "light" | "dark";
  className?: string;
}

/** Arrow bullet list; a point's optional title is shown in bold before its text. */
export default function PointList({ items, tone = "light", className }: PointListProps) {
  const dark = tone === "dark";
  return (
    <ul className={cn("flex flex-col gap-4", className)}>
      {items.map((item) => {
        const point = typeof item === "string" ? { text: item } : item;
        return (
          <li
            key={`${point.title ?? ""}${point.text}`}
            className={cn("flex gap-3 text-base md:text-lg", dark ? "text-mint" : "text-evergreen")}
          >
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={2.5}
              className={cn("mt-1 size-5 shrink-0", dark ? "text-sage" : "text-evergreen")}
            />
            <span>
              {point.title && (
                <strong className={cn("font-semibold", dark && "text-white")}>
                  {point.title}{" "}
                </strong>
              )}
              {point.text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
