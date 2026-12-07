import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TitledItem } from "@/types/content";

export default function ValueCard({
  title,
  description,
  className,
}: TitledItem & { className?: string }) {
  return (
    <Card className={cn("gap-0 border-0 p-6 shadow-sm", className)}>
      <h3 className="mb-2 text-lg font-medium text-forest">{title}</h3>
      <p className="text-base text-forest">{description}</p>
    </Card>
  );
}
