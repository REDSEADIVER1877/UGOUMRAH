import { motion } from "framer-motion";
import { iconMap } from "@/lib/icon-map";
import { Container } from "@/components/common/Container";
import { motionTokens } from "@/lib/design-tokens";
import type { TrustBadgeItem } from "@/types/content";

interface TrustBadgesSectionProps {
  badges: TrustBadgeItem[];
}

/** Row of reassurance badges shown above the footer. */
export function TrustBadgesSection({ badges }: TrustBadgesSectionProps) {
  return (
    <section id="trust-badges" className="border-t bg-[var(--home-bg-primary)] py-14" style={{ borderColor: "var(--home-border-glass)" }}>
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {badges.map((badge, index) => {
            const Icon = iconMap[badge.icon];
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: motionTokens.viewportMargin }}
                transition={{
                  duration: motionTokens.duration.base,
                  delay: index * 0.05,
                  ease: motionTokens.ease.entrance,
                }}
                className="flex flex-col items-center gap-2 text-center"
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                  style={{ background: "rgba(212, 175, 55, 0.12)", color: "var(--home-gold-primary)" }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-[var(--home-text-primary)]">{badge.title}</span>
                <span className="text-xs text-[var(--home-text-muted)]">{badge.subtitle}</span>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
