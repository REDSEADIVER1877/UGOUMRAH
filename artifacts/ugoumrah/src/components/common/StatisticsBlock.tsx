import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { StatItem } from "@/types/content";

interface StatisticsBlockProps {
  stats: StatItem[];
}

export function StatisticsBlock({ stats }: StatisticsBlockProps) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((stat, index) => (
        <ScrollReveal key={stat.id} delay={index * 0.08}>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
