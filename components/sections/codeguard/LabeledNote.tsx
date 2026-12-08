import { cn } from "@/lib/utils";
import type { LabeledText } from "@/types/content";

/** Small boxed note with an uppercase label, e.g. "Our guarantee". */
export default function LabeledNote({
  note,
  tone = "light",
}: {
  note: LabeledText;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "rounded-2xl border p-6",
        dark ? "border-line-dark text-mint" : "border-line-light bg-white text-slate-green"
      )}
    >
      <p
        className={cn(
          "mb-2 text-xs font-semibold tracking-wide uppercase",
          dark ? "text-sage" : "text-evergreen"
        )}
      >
        {note.label}
      </p>
      <p className="text-base">{note.text}</p>
    </div>
  );
}
