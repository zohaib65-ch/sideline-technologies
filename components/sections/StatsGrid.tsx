import { cn } from "@/lib/utils";
import type { Stat } from "@/types/content";

interface StatsGridProps {
  stats: Stat[];
  variant?: "default" | "large";
}

export default function StatsGrid({ stats, variant = "default" }: StatsGridProps) {
  if (variant === "large") {
    return (
      <div
        className={cn(
          "mx-auto grid grid-cols-1 gap-x-16 gap-y-12 xs:grid-cols-2 md:gap-x-20 lg:gap-x-24",
          stats.length > 2 ? "max-w-6xl xl:grid-cols-4" : "max-w-3xl"
        )}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="mb-2 text-4xl leading-none font-medium tracking-brand text-forest md:text-5xl">
              {stat.value}
            </span>
            <span className="mt-2 text-xs font-semibold tracking-widest text-forest uppercase sm:text-sm md:text-base">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-x-8 gap-y-12 text-center",
        stats.length > 2 ? "lg:grid-cols-4" : "mx-auto max-w-3xl"
      )}
    >
      {stats.map((stat) => (
        <div key={stat.label}>
          <p className="mb-2 text-4xl font-medium text-evergreen md:text-5xl lg:text-6xl">
            {stat.value}
          </p>
          <p className="text-xs font-semibold tracking-widest text-evergreen uppercase md:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
