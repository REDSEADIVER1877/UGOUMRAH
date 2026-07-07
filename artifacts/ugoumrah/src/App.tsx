import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageTransition } from "@/components/motion/PageTransition";
import { useUIStore } from "@/lib/store/useUIStore";
import NotFound from "@/pages/not-found";

import Home from "@/pages/Home";
import Packages from "@/pages/Packages";
import PackageDetail from "@/pages/PackageDetail";
import Hotels from "@/pages/Hotels";
import HotelDetail from "@/pages/HotelDetail";
import Transfers from "@/pages/Transfers";
import Visa from "@/pages/Visa";
import Tours from "@/pages/Tours";
import Destinations from "@/pages/Destinations";
import UmrahPlus from "@/pages/UmrahPlus";
import Makkah from "@/pages/Makkah";
import Madinah from "@/pages/Madinah";
import AIConcierge from "@/pages/AIConcierge";
import PilgrimWallet from "@/pages/PilgrimWallet";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";

const queryClient = new QueryClient();

// Prevent the browser from restoring previous scroll positions on navigation
if (typeof window !== "undefined") {
  window.history.scrollRestoration = "manual";
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useUIStore((state) => state.theme);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "theme-brand");
    if (theme === "dark") root.classList.add("dark");
    if (theme === "brand") root.classList.add("theme-brand");
  }, [theme]);
  return <>{children}</>;
}

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [location]);
  return null;
}

function Router() {
  const [location] = useLocation();

  return (
    <>
      <ScrollToTop />
      <Switch>
        {/* Full-chrome-free routes — own layout, no Navbar/Footer */}
        <Route path="/destinations" component={Destinations} />

        {/* All other routes — wrapped in PageLayout */}
        <Route>
          <PageLayout>
            <PageTransition routeKey={location}>
              <Switch>
                <Route path="/" component={Home} />
                <Route path="/packages" component={Packages} />
                <Route path="/packages/:slug" component={PackageDetail} />
                <Route path="/hotels" component={Hotels} />
                <Route path="/hotels/:slug" component={HotelDetail} />
                <Route path="/transfers" component={Transfers} />
                <Route path="/visa" component={Visa} />
                <Route path="/tours" component={Tours} />
                <Route path="/umrah-plus" component={UmrahPlus} />
                <Route path="/makkah" component={Makkah} />
                <Route path="/madinah" component={Madinah} />
                <Route path="/ai-concierge" component={AIConcierge} />
                <Route path="/pilgrim-wallet" component={PilgrimWallet} />
                <Route path="/about" component={About} />
                <Route path="/contact" component={Contact} />
                <Route path="/login" component={Login} />
                <Route path="/dashboard" component={Dashboard} />
                <Route component={NotFound} />
              </Switch>
            </PageTransition>
          </PageLayout>
        </Route>
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
