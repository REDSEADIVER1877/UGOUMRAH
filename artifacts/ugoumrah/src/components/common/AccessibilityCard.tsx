import { Card, CardContent } from "@/components/ui/card";
import { iconMap } from "@/lib/icon-map";
import type { AccessibilityItem } from "@/types/content";

interface AccessibilityCardProps {
  item: AccessibilityItem;
}

export function AccessibilityCard({ item }: AccessibilityCardProps) {
  const Icon = iconMap[item.icon];

  return (
    <Card className="h-full">
      <CardContent className="flex flex-col items-start gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/15 text-secondary-foreground">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </CardContent>
    </Card>
  );
}
