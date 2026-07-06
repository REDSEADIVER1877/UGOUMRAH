import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube, Linkedin, ArrowRight, Heart } from "lucide-react";
import footerData from "@/data/footer.json";
import type { FooterContent } from "@/types/content";
import { Container } from "@/components/common/Container";

const footer = footerData as FooterContent;

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setEmail("");
  }

  return (
    <footer
      className="border-t text-[var(--home-text-primary)]"
      style={{ background: "var(--home-bg-primary)", borderColor: "var(--home-border-glass)" }}
    >
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="col-span-2 lg:col-span-1">
            <p className="font-serif text-xl font-medium tracking-tight">UGOUmrah</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[var(--home-text-muted)]">
              Inspired Journey, Elevated
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--home-text-secondary)]">
              UGOUmrah is your all-in-one platform for a spiritual journey
              elevated with trust and comfort.
            </p>
          </div>
          {footer.groups.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--home-text-muted)]">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--home-text-secondary)] transition-colors hover:text-[var(--home-gold-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--home-text-muted)]">
              Stay Updated
            </p>
            <p className="mt-4 text-sm text-[var(--home-text-secondary)]">
              Get the latest offers, spiritual reminders and travel tips.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
                className="w-full rounded-full border px-4 py-2.5 text-sm text-[var(--home-text-primary)] outline-none placeholder:text-[var(--home-text-muted)]"
                style={{ borderColor: "var(--home-border-light)", background: "rgba(255,255,255,0.04)" }}
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--home-bg-primary)]"
                style={{ background: "linear-gradient(135deg, var(--home-gold-light), var(--home-gold-primary))" }}
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-center gap-6 border-t pt-6 text-sm text-[var(--home-text-muted)] sm:flex-row sm:justify-between"
          style={{ borderColor: "var(--home-border-glass)" }}
        >
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:text-[var(--home-gold-primary)]"
                style={{ borderColor: "var(--home-border-light)" }}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p>{footer.copyright}</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5" style={{ color: "var(--home-gold-primary)" }} /> for Pilgrims
          </p>
        </div>
      </Container>
    </footer>
  );
}
