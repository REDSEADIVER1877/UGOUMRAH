import { Link } from "wouter";
import { motion } from "framer-motion";
import { iconMap } from "@/lib/icon-map";
import { Container } from "@/components/common/Container";
import { motionTokens } from "@/lib/design-tokens";
import type { QuickLinkItem } from "@/types/content";

interface QuickLinksSectionProps {
  links: QuickLinkItem[];
}

/** Row of quick-access icon links sitting below the hero search bar. */
export function QuickLinksSection({ links }: QuickLinksSectionProps) {
  return (
    <section id="quick-links" className="bg-[var(--home-bg-primary)] pb-16 pt-12 sm:pb-20">
      <Container>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {links.map((link, index) => {
            const Icon = iconMap[link.icon];
            return (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: motionTokens.viewportMargin }}
                transition={{
                  duration: motionTokens.duration.base,
                  delay: index * 0.05,
                  ease: motionTokens.ease.entrance,
                }}
              >
                <Link
                  href={link.href}
                  className="flex flex-col items-center gap-2 rounded-[16px] border p-4 text-center transition-transform hover:-translate-y-1"
                  style={{ background: "var(--home-bg-card)", borderColor: "var(--home-border-glass)" }}
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    style={{ background: "rgba(212, 175, 55, 0.12)", color: "var(--home-gold-primary)" }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-[var(--home-text-primary)]">{link.label}</span>
                  <span className="text-xs text-[var(--home-text-muted)]">{link.subtitle}</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
