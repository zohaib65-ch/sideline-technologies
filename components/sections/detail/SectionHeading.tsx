import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  text?: string;
  tone?: "light" | "dark";
  as?: "h2" | "h3";
}

export default function SectionHeading({
  title,
  eyebrow,
  text,
  tone = "light",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className="mb-10 max-w-4xl">
      {eyebrow && (
        <p
          className={cn(
            "mb-4 text-sm font-medium tracking-wide uppercase md:text-base",
            dark ? "text-sage" : "text-slate-green"
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "font-medium tracking-tight uppercase",
          Tag === "h2" ? "text-2xl sm:text-3xl md:text-5xl" : "text-xl md:text-[22px]",
          dark ? "text-white" : "text-evergreen"
        )}
      >
        {title}
      </Tag>
      {text && (
        <p className={cn("mt-6 text-base md:text-lg", dark ? "text-mint" : "text-slate-green")}>
          {text}
        </p>
      )}
    </div>
  );
}
