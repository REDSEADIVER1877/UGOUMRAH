import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface PageLayoutProps {
  children: ReactNode;
}

/**
 * Shared shell every route renders inside. Every page gets the same
 * navigation and footer so future visual redesigns only need to touch this
 * one file (or the Navbar/Footer components it composes) to update the
 * entire app's chrome.
 */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
