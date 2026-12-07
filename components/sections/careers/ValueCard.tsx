import { Card } from "@/components/ui/card";
import type { TitledItem } from "@/types/content";

export default function ValueCard({ title, description }: TitledItem) {
  return (
    <Card className="gap-0 border-0 p-6 shadow-sm">
      <h4 className="mb-2 text-lg font-bold text-forest">{title}</h4>
      <p className="text-base text-forest">{description}</p>
    </Card>
  );
}
