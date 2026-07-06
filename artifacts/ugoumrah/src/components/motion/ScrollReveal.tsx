import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { motionTokens } from "@/lib/design-tokens";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Fade + rise scroll reveal used across sections. Shared so motion feels consistent app-wide. */
export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: motionTokens.viewportMargin }}
      transition={{ duration: motionTokens.duration.base, delay, ease: motionTokens.ease.entrance }}
    >
      {children}
    </motion.div>
  );
}
