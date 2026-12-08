import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** Stand-in until the client supplies the real image. */
export default function ImagePlaceholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-cloud text-center text-sm text-slate-green",
        className
      )}
    >
      <ImageIcon aria-hidden="true" className="size-8" />
      <span className="px-4">{label}</span>
    </div>
  );
}
