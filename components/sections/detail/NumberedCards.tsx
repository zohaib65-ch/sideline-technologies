import type React from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { NumberedItem } from "@/types/content";

interface NumberedCardsProps {
  items: (NumberedItem & { extra?: React.ReactNode })[];
  columns?: 2 | 3 | 4;
  /** Put the small label under the title instead of next to the number. */
  metaAfterTitle?: boolean;
  /** Overrides the title size where a page's reference differs. */
  titleClassName?: string;
}

const columnClass = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

/** Cards numbered 01, 02, … with an optional small label (e.g. a duration). */
export default function NumberedCards({
  items,
  columns = 3,
  metaAfterTitle = false,
  titleClassName,
}: NumberedCardsProps) {
  return (
    <ol className={cn("grid grid-cols-1 gap-6", columnClass[columns])}>
      {items.map((item, index) => (
        <li key={item.title}>
          <Card className="h-full gap-4 rounded-2xl border-line-light bg-white shadow-none">
            <CardHeader className="gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-green">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.meta && !metaAfterTitle && (
                  <Badge variant="outline" className="border-line text-slate-green uppercase">
                    {item.meta}
                  </Badge>
                )}
              </div>
              <CardTitle
                className={cn("text-xl leading-tight font-medium text-evergreen", titleClassName)}
              >
                <h3>{item.title}</h3>
              </CardTitle>
              {item.meta && metaAfterTitle && (
                <Badge variant="outline" className="border-line text-slate-green uppercase">
                  {item.meta}
                </Badge>
              )}
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-base text-slate-green">
              <p>{item.text}</p>
              {item.extra}
            </CardContent>
          </Card>
        </li>
      ))}
    </ol>
  );
}
