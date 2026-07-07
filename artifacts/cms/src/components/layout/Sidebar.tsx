import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";

const NAV = [
  { group: "Content", items: [
    { href: "/", label: "Dashboard", icon: "⊞" },
    { href: "/destinations", label: "Destinations", icon: "🌍" },
    { href: "/countries", label: "Countries", icon: "🗺" },
    { href: "/cities", label: "Cities", icon: "🏙" },
    { href: "/resources", label: "Landmarks", icon: "🕌" },
    { href: "/experiences", label: "Experiences", icon: "✨" },
  ]},
  { group: "Accommodation", items: [
    { href: "/accommodations", label: "Accommodations", icon: "🏨" },
    { href: "/umrah-hotels", label: "Umrah Hotels", icon: "🕋" },
  ]},
  { group: "Journeys", items: [
    { href: "/faith-journey", label: "Faith Journey", icon: "📖" },
    { href: "/tours", label: "Tours", icon: "🚌" },
    { href: "/packages", label: "Packages", icon: "📦" },
  ]},
];

export default function Sidebar() {
  const [location] = useLocation();
  const { logout } = useAuth();

  return (
    <aside className="w-56 shrink-0 bg-sidebar text-sidebar-foreground flex flex-col h-screen sticky top-0">
      <div className="px-4 py-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-amber-500 flex items-center justify-center text-black font-bold text-xs">U</div>
          <div>
            <div className="text-white font-semibold text-sm leading-none">UGOUmrah</div>
            <div className="text-slate-400 text-xs mt-0.5">CMS Admin</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {NAV.map(({ group, items }) => (
          <div key={group} className="mb-4">
            <div className="px-2 mb-1 text-xs font-medium text-slate-500 uppercase tracking-wider">{group}</div>
            {items.map(({ href, label, icon }) => {
              const active = location === href || (href !== "/" && location.startsWith(href));
              return (
                <Link key={href} href={href}>
                  <a className={`flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors mb-0.5 ${
                    active
                      ? "bg-sidebar-accent text-white font-medium"
                      : "text-slate-400 hover:text-white hover:bg-sidebar-accent/60"
                  }`}>
                    <span className="text-base">{icon}</span>
                    {label}
                  </a>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="px-3 py-3 border-t border-sidebar-border">
        <button
          onClick={logout}
          className="w-full text-left px-2 py-1.5 rounded-md text-sm text-slate-400 hover:text-white hover:bg-sidebar-accent/60 transition-colors flex items-center gap-2.5"
        >
          <span>↩</span> Sign out
        </button>
      </div>
    </aside>
  );
}
