import { Link } from "wouter";
import footerData from "@/data/footer.json";
import type { FooterContent } from "@/types/content";
import { Container } from "@/components/common/Container";

const footer = footerData as FooterContent;

export function Footer() {
  return (
    <footer className="border-t border-border bg-sidebar text-sidebar-foreground">
      <Container className="py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <p className="text-lg font-bold tracking-tight">UGOUmrah</p>
            <p className="mt-2 text-sm text-sidebar-foreground/70">
              The complete digital ecosystem for Umrah — packages, hotels, flights,
              transfers, visas, and more.
            </p>
          </div>
          {footer.groups.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-semibold text-sidebar-foreground">{group.title}</p>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-sidebar-foreground/70 hover:text-sidebar-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-sidebar-border pt-6 text-sm text-sidebar-foreground/60">
          {footer.copyright}
        </div>
      </Container>
    </footer>
  );
}
