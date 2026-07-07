import { Link } from "wouter";
import { motion } from "framer-motion";
import { iconMap } from "@/lib/icon-map";
import { motionTokens } from "@/lib/design-tokens";
import type { QuickLinkItem } from "@/types/content";

interface QuickLinksSectionProps {
  links: QuickLinkItem[];
}

/**
 * 8-item quick-access row sitting immediately below the floating search bar,
 * on the dark navy page background — no card borders, just icon + label +
 * subtitle on the dark surface, matching the reference screenshot exactly.
 */
export function QuickLinksSection({ links }: QuickLinksSectionProps) {
  return (
    <section
      id="quick-links"
      className="bg-[var(--home-bg-primary)] pb-12 pt-10"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-4 gap-y-6 sm:grid-cols-8">
          {links.map((link, index) => {
            const Icon = iconMap[link.icon];
            return (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: motionTokens.duration.base,
                  delay: 0.6 + index * 0.05,
                  ease: motionTokens.ease.entrance,
                }}
              >
                <Link
                  href={link.href}
                  className="group flex flex-col items-center gap-2 text-center"
                >
                  <span
                    className="flex h-[52px] w-[52px] items-center justify-center rounded-full border transition-all group-hover:scale-105 group-hover:border-[rgba(212,175,55,0.5)] group-hover:bg-[rgba(212,175,55,0.12)]"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      borderColor: "rgba(255,255,255,0.10)",
                    }}
                  >
                    <Icon
                      className="h-5 w-5 transition-colors group-hover:text-[#D4AF37]"
                      style={{ color: "rgba(255,255,255,0.75)" }}
                    />
                  </span>
                  <span className="text-[13px] font-semibold text-white">
                    {link.label}
                  </span>
                  <span
                    className="text-[11px] leading-tight"
                    style={{ color: "rgba(255,255,255,0.42)" }}
                  >
                    {link.subtitle}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
