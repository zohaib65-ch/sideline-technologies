import { ArrowUpRightIcon } from "@/components/ui/icons";

export function BenefitPoints({ points, tone = "dark" }) {
  const textColor = tone === "dark" ? "text-gray-900" : "text-mint";
  return (
    <ul className="mt-6 flex flex-col gap-y-2">
      {points.map((point) => (
        <li key={point} className={`flex h-9 items-center gap-3 text-sm font-medium leading-6 md:h-10 ${textColor}`}>
          <span className="flex w-6 shrink-0 justify-center">
            <ArrowUpRightIcon className={`h-5 w-5 ${tone === "dark" ? "text-black" : "text-mint"}`} />
          </span>
          <span className="flex-1">{point}</span>
        </li>
      ))}
    </ul>
  );
}
