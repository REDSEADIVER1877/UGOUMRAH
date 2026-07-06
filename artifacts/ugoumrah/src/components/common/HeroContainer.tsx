import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "./Container";
import { motionTokens } from "@/lib/design-tokens";
import type { HeroContent } from "@/types/content";
import { cn } from "@/lib/utils";

interface HeroContainerProps {
  content: HeroContent;
  className?: string;
  children?: React.ReactNode;
}

export function HeroContainer({ content, className, children }: HeroContainerProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-20 sm:py-28",
        className,
      )}
    >
      <Container className="relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.duration.slow, ease: motionTokens.ease.entrance }}
          className="flex max-w-3xl flex-col items-center"
        >
          {content.eyebrow && (
            <span className="mb-4 rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
              {content.eyebrow}
            </span>
          )}
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {content.title}
          </h1>
          {content.subtitle && (
            <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              {content.subtitle}
            </p>
          )}
          {(content.primaryCta || content.secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {content.primaryCta && (
                <Button asChild size="lg">
                  <Link href={content.primaryCta.href}>{content.primaryCta.label}</Link>
                </Button>
              )}
              {content.secondaryCta && (
                <Button asChild size="lg" variant="outline">
                  <Link href={content.secondaryCta.href}>{content.secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          )}
        </motion.div>
        {children && <div className="mt-10 w-full">{children}</div>}
      </Container>
    </section>
  );
}
