import { Link } from "wouter";
import footerData from "@/data/footer.json";
import type { FooterContent } from "@/types/content";
import { Container } from "@/components/common/Container";

const footer = footerData as FooterContent;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[hsl(205_62%_7%)] text-white">
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <p className="font-serif text-xl font-medium tracking-tight">UGOUmrah</p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              A considered, single platform for the Umrah journey — packages,
              hotels, transfers, visas, and a personal AI concierge.
            </p>
          </div>
          {footer.groups.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-[hsl(var(--heritage-gold))]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-white/10 pt-6 text-sm text-white/40">
          {footer.copyright}
        </div>
      </Container>
    </footer>
  );
}
