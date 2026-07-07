import { Link } from "wouter";
import { motion } from "framer-motion";
import { iconMap } from "@/lib/icon-map";
import type { QuickLinkItem } from "@/types/content";

interface QuickLinksSectionProps {
  links: QuickLinkItem[];
}

export function QuickLinksSection({ links }: QuickLinksSectionProps) {
  return (
    <section className="pb-10 pt-8" style={{ background: "#08101a" }}>
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-8">
          {links.map((link, i) => {
            const Icon = iconMap[link.icon];
            return (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.65 + i * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <Link
                  href={link.href}
                  className="group flex flex-col items-center gap-2 text-center"
                >
                  <span
                    className="flex h-[52px] w-[52px] items-center justify-center rounded-full border transition-all duration-200 group-hover:scale-110"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      borderColor: "rgba(255,255,255,0.10)",
                    }}
                  >
                    <Icon
                      className="h-[22px] w-[22px] transition-colors duration-200 group-hover:text-[#D4AF37]"
                      style={{ color: "rgba(255,255,255,0.70)" }}
                    />
                  </span>
                  <span className="text-[13px] font-semibold text-white">{link.label}</span>
                  <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.40)" }}>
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
