import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { CTAConfig } from "@/types/content";

interface CTABlockProps {
  title: string;
  description?: string;
  primaryCta: CTAConfig;
  secondaryCta?: CTAConfig;
}

export function CTABlock({ title, description, primaryCta, secondaryCta }: CTABlockProps) {
  return (
    <ScrollReveal>
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
        <h2 className="text-balance text-2xl font-bold sm:text-3xl">{title}</h2>
        {description && (
          <p className="max-w-xl text-pretty text-primary-foreground/85">{description}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" variant="secondary">
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          {secondaryCta && (
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}
