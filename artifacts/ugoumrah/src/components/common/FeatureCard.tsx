import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { iconMap } from "@/lib/icon-map";
import type { FeatureItem } from "@/types/content";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  feature: FeatureItem;
  className?: string;
}

export function FeatureCard({ feature, className }: FeatureCardProps) {
  const Icon = iconMap[feature.icon];

  const inner = (
    <Card className={cn("h-full transition-shadow hover:shadow-md", className)}>
      <CardContent className="flex flex-col items-start gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="font-semibold">{feature.title}</h3>
        <p className="text-sm text-muted-foreground">{feature.description}</p>
      </CardContent>
    </Card>
  );

  if (feature.href) {
    return (
      <Link href={feature.href} className="block h-full">
        {inner}
      </Link>
    );
  }

  return inner;
}
