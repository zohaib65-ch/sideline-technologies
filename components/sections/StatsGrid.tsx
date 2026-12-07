import type { Stat } from "@/types/content";

interface StatsGridProps {
  stats: Stat[];
  variant?: "default" | "large";
}

export default function StatsGrid({ stats, variant = "default" }: StatsGridProps) {
  if (variant === "large") {
    return (
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-16 gap-y-12 xs:grid-cols-2 md:grid-cols-4 md:gap-x-20 lg:gap-x-24">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="mb-2 text-5xl font-medium leading-none tracking-brand text-forest sm:text-6xl md:text-7xl lg:text-8xl">
              {stat.value}
            </span>
            <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-forest sm:text-sm md:text-base">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-12 text-center md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label}>
          <p className="mb-2 text-5xl font-extrabold text-evergreen md:text-6xl">{stat.value}</p>
          <p className="text-xs font-semibold uppercase tracking-widest text-evergreen md:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
