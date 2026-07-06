import type { ReactNode } from "react";
import { useLocation } from "wouter";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { cn } from "@/lib/utils";

interface PageLayoutProps {
  children: ReactNode;
}

/**
 * Shared shell every route renders inside. Every page gets the same
 * navigation and footer so future visual redesigns only need to touch this
 * one file (or the Navbar/Footer components it composes) to update the
 * entire app's chrome.
 *
 * The Navbar is fixed/overlaid so it can be transparent over the homepage
 * hero. On every other route (no hero behind it) `main` needs top padding
 * to clear the fixed bar.
 */
export function PageLayout({ children }: PageLayoutProps) {
  const [location] = useLocation();
  const isHome = location === "/";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className={cn("flex-1", !isHome && "pt-[72px]")}>{children}</main>
      <Footer />
    </div>
  );
}
