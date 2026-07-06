import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { motionTokens } from "@/lib/design-tokens";

interface PageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

/** Wraps route content so navigating between pages fades instead of hard-cutting. */
export function PageTransition({ routeKey, children }: PageTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
