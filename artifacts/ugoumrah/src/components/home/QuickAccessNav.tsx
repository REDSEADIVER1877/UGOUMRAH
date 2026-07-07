import { Link } from "wouter";
import "./QuickAccessNavigation.css";

const svgMap: Record<string, string> = {
  packages: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 7L9 15.2L24 23.4L39 15.2L24 7Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 15.2V31.8L24 40L39 31.8V15.2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M24 23.4V40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M15.5 11.7L30.5 20M32.5 11.6L17.5 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  hotels: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 40V12L24 7L38 12V40" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 40H41" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M19 40V31H29V40" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 16H18M23 16H25M30 16H32M16 23H18M23 23H25M30 23H32" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 40H5V24H10M38 40H43V24H38" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  flights: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40 15L26.5 26.5L31 41L25 43L17.8 31.5L8 38L5 35L14.5 25.2L3 18L5 12L19.5 16.5L31 3C34 0.5 42.5 12 40 15Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  transfers: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 31V21.5C9 19.6 10.6 18 12.5 18H35.5C37.4 18 39 19.6 39 21.5V31" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13 18L15.2 11H32.8L35 18" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 31H41V37H7V31Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13 37V41M35 37V41" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15" cy="34" r="1.8" fill="currentColor"/><circle cx="33" cy="34" r="1.8" fill="currentColor"/></svg>`,
  visa: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="6" width="22" height="36" rx="3" stroke="currentColor" stroke-width="2"/><path d="M18 13H30M18 34H30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="24" r="6" stroke="currentColor" stroke-width="2"/><path d="M18 24H30M24 18C26 20 27 22 27 24C27 26 26 28 24 30M24 18C22 20 21 22 21 24C21 26 22 28 24 30" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  tours: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="14" r="7" stroke="currentColor" stroke-width="2"/><path d="M12 41C13.6 32.5 18.3 27.5 24 27.5C29.7 27.5 34.4 32.5 36 41" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 34H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M24 27.5V34" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  "ai-concierge": `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 6L38 14V30L24 42L10 30V14L24 6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="24" r="5" stroke="currentColor" stroke-width="2"/><path d="M24 11V15M24 33V37M11 24H15M33 24H37M15.5 15.5L18.3 18.3M29.7 29.7L32.5 32.5M32.5 15.5L29.7 18.3M18.3 29.7L15.5 32.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  "umrah-plus": `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 5L31 16H17L24 5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 16V34M32 16V34" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 34H36V41H12V34Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M24 19V30M18.5 24.5H29.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M9 22C6 24 6 30 9 32M39 22C42 24 42 30 39 32" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
};

const items = [
  { key: "packages",     title: "Packages",     subtitle: "Best Deals",      href: "/packages"     },
  { key: "hotels",       title: "Hotels",        subtitle: "Near Haram",      href: "/hotels"       },
  { key: "flights",      title: "Flights",       subtitle: "Best Prices",     href: "/flights"      },
  { key: "transfers",    title: "Transfers",     subtitle: "Comfort & Safe",  href: "/transfers"    },
  { key: "visa",         title: "Visa",          subtitle: "Fast & Easy",     href: "/visa"         },
  { key: "tours",        title: "Tours",         subtitle: "Spiritual Tours", href: "/tours"        },
  { key: "ai-concierge", title: "AI Concierge",  subtitle: "24/7 Support",    href: "/ai-concierge" },
  { key: "umrah-plus",   title: "Umrah+",        subtitle: "Explore More",    href: "/umrah-plus"   },
];

export function QuickAccessNav() {
  return (
    <div style={{ padding: "24px 24px 0", background: "#08131F" }}>
      <nav className="ugo-quick-access" aria-label="Quick access navigation">
        {items.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className="ugo-quick-item"
          >
            <span
              className="ugo-icon-ring"
              dangerouslySetInnerHTML={{ __html: svgMap[item.key] }}
            />
            <span className="ugo-quick-title">{item.title}</span>
            <span className="ugo-quick-subtitle">{item.subtitle}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default QuickAccessNav;
