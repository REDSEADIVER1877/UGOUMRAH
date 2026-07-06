import { useState, type FormEvent } from "react";
import { Bot, Send } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";
import type { ConciergeMessageItem, ConciergeQuickReply, AppPromoContent } from "@/types/content";

interface AppAndConciergeSectionProps {
  appPromo: AppPromoContent;
  messages: ConciergeMessageItem[];
  quickReplies: ConciergeQuickReply[];
}

/** Two-column promo: mobile app download card + AI Concierge chat preview. */
export function AppAndConciergeSection({ appPromo, messages, quickReplies }: AppAndConciergeSectionProps) {
  const [draft, setDraft] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setDraft("");
  }

  return (
    <section id="app-and-concierge" className="bg-[var(--home-bg-primary)] py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ScrollReveal>
            <div
              className="flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[24px] border p-8 sm:p-10"
              style={{ background: "var(--home-bg-card)", borderColor: "var(--home-border-glass)", boxShadow: "var(--home-shadow-card)" }}
            >
              <div>
                <h3 className="font-serif text-[36px] font-medium leading-tight text-[var(--home-text-primary)]">
                  {appPromo.title}
                </h3>
                <p className="mt-4 max-w-sm text-pretty text-[var(--home-text-secondary)]">
                  {appPromo.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <span
                    className="flex items-center gap-2 rounded-[12px] border px-4 py-2 text-sm text-[var(--home-text-primary)]"
                    style={{ borderColor: "var(--home-border-light)" }}
                  >
                    App Store
                  </span>
                  <span
                    className="flex items-center gap-2 rounded-[12px] border px-4 py-2 text-sm text-[var(--home-text-primary)]"
                    style={{ borderColor: "var(--home-border-light)" }}
                  >
                    Google Play
                  </span>
                </div>
              </div>
              <div className="flex justify-center gap-4">
                {appPromo.screenshots.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt="UGOUmrah app screen"
                    loading="lazy"
                    className="h-56 w-32 rounded-[16px] border object-cover"
                    style={{ borderColor: "var(--home-border-light)" }}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div
              className="flex h-full flex-col rounded-[24px] border p-6 sm:p-8"
              style={{ background: "var(--home-bg-card)", borderColor: "var(--home-border-glass)", boxShadow: "var(--home-shadow-card)" }}
            >
              <div className="flex items-center gap-3 border-b pb-4" style={{ borderColor: "var(--home-border-glass)" }}>
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ background: "rgba(212, 175, 55, 0.15)", color: "var(--home-gold-primary)" }}
                >
                  <Bot className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-serif text-lg text-[var(--home-text-primary)]">AI Concierge</p>
                  <p className="text-xs text-[var(--home-text-muted)]">Your personal guide, 24/7</p>
                </div>
              </div>

              <div className="mt-5 flex flex-1 flex-col gap-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "max-w-[85%] rounded-[16px] px-4 py-2.5 text-sm leading-relaxed text-[var(--home-text-primary)]",
                      message.role === "user" ? "ml-auto" : "",
                    )}
                    style={{
                      background: message.role === "user" ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.06)",
                    }}
                  >
                    {message.text}
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply.id}
                    type="button"
                    className="rounded-full border px-3.5 py-1.5 text-xs text-[var(--home-text-secondary)] transition-colors hover:text-[var(--home-text-primary)]"
                    style={{ borderColor: "var(--home-border-light)" }}
                  >
                    {reply.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="mt-5 flex items-center gap-2">
                <input
                  className="w-full rounded-full border px-4 py-2.5 text-sm text-[var(--home-text-primary)] outline-none placeholder:text-[var(--home-text-muted)]"
                  style={{ borderColor: "var(--home-border-light)", background: "rgba(255,255,255,0.04)" }}
                  placeholder="Ask me anything..."
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label="Message the AI concierge"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--home-bg-primary)]"
                  style={{ background: "linear-gradient(135deg, var(--home-gold-light), var(--home-gold-primary))" }}
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
