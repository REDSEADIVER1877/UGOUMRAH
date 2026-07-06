import { Link } from "wouter";
import { Bot, ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionContainer } from "@/components/common/SectionContainer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ConciergeMessageItem } from "@/types/content";

interface AIConciergeSectionProps {
  messages: ConciergeMessageItem[];
}

/** Dark glass chat mock introducing the AI Concierge. */
export function AIConciergeSection({ messages }: AIConciergeSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[hsl(205_62%_7%)] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[hsl(var(--logo-blue))]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[hsl(var(--heritage-gold))]/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <ScrollReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/70">
            <Sparkles className="h-3.5 w-3.5 text-[hsl(var(--heritage-gold))]" />
            AI Concierge
          </span>
          <h2 className="mt-6 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            A concierge that plans in your voice
          </h2>
          <p className="mt-4 max-w-md text-pretty text-white/70">
            Describe your dates, your family, your pace. The concierge drafts a
            full itinerary — hotels, transfers, and rituals support — ready to
            refine or book.
          </p>
          <Button asChild size="lg" variant="gold" className="mt-8 gap-2">
            <Link href="/ai-concierge">
              Talk to the concierge
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="rounded-[1.75rem] border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-2xl sm:p-7">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[hsl(var(--heritage-gold))]/20 text-[hsl(var(--heritage-gold))]">
                <Bot className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-medium">UGOUmrah Concierge</p>
                <p className="text-xs text-white/50">Online · replies instantly</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    message.role === "user"
                      ? "ml-auto bg-white/15 text-white"
                      : "bg-white/[0.08] text-white/85",
                  )}
                >
                  {message.text}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
