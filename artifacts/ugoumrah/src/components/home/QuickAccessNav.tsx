import { Link } from "wouter";
import {
  Package,
  Building2,
  Plane,
  Car,
  CreditCard,
  Compass,
  Bot,
  Crown,
} from "lucide-react";
import "./QuickAccessNavigation.css";

const items = [
  { key: "packages",     Icon: Package,     title: "Packages",     subtitle: "Best Deals",      href: "/packages"     },
  { key: "hotels",       Icon: Building2,   title: "Hotels",        subtitle: "Near Haram",      href: "/hotels"       },
  { key: "flights",      Icon: Plane,       title: "Flights",       subtitle: "Best Prices",     href: "/flights"      },
  { key: "transfers",    Icon: Car,         title: "Transfers",     subtitle: "Comfort & Safe",  href: "/transfers"    },
  { key: "visa",         Icon: CreditCard,  title: "Visa",          subtitle: "Fast & Easy",     href: "/visa"         },
  { key: "tours",        Icon: Compass,     title: "Tours",         subtitle: "Spiritual Tours", href: "/tours"        },
  { key: "ai-concierge", Icon: Bot,         title: "AI Concierge",  subtitle: "24/7 Support",    href: "/ai-concierge" },
  { key: "umrah-plus",   Icon: Crown,       title: "Umrah+",        subtitle: "Explore More",    href: "/umrah-plus"   },
];

export function QuickAccessNav() {
  return (
    <div style={{ padding: "24px 24px 0", background: "#08131F" }}>
      <nav className="ugo-quick-access" aria-label="Quick access navigation">
        {items.map(({ key, Icon, title, subtitle, href }) => (
          <Link key={key} href={href} className="ugo-quick-item">
            <span className="ugo-icon-ring">
              <Icon strokeWidth={1.5} />
            </span>
            <span className="ugo-quick-title">{title}</span>
            <span className="ugo-quick-subtitle">{subtitle}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default QuickAccessNav;
