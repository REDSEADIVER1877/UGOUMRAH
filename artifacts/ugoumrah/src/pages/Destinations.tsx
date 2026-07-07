import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, Clock, Star, Plane } from "lucide-react";

/* ── city data ─────────────────────────────────────────────────────── */
const CITIES = [
  {
    id: "makkah",
    name: "Makkah",
    subtitle: "The Holy City",
    image: "https://images.pexels.com/photos/11895059/pexels-photo-11895059.jpeg?cs=tinysrgb&w=1920",
    tags: ["SPIRITUAL", "HOLY", "PILGRIMAGE"],
    about: "The holiest city in Islam — home to Masjid al-Haram and the sacred Kaaba, the focal point of Muslim prayer worldwide. Every Muslim who is able is called to make the pilgrimage here at least once in their lifetime.",
    highlights: ["Masjid al-Haram", "The Kaaba", "Zamzam Well", "Mount Arafat", "Mina Valley"],
    facts: [
      { icon: MapPin,  label: "Location",   value: "Hijaz Region, Western Saudi Arabia" },
      { icon: Clock,   label: "Best Time",  value: "Oct – Feb (Cooler, ideal for Umrah)"  },
      { icon: Plane,   label: "Nearest Airport", value: "King Abdulaziz Int'l, Jeddah (80km)" },
      { icon: Star,    label: "Holiness",   value: "1st Holiest Site in Islam" },
    ],
    ctaPrimary:   { label: "BOOK UMRAH PACKAGE", href: "/packages"   },
    ctaSecondary: { label: "EXPLORE HOTELS",     href: "/hotels"      },
  },
  {
    id: "madinah",
    name: "Madinah",
    subtitle: "The City of the Prophet",
    image: "https://images.pexels.com/photos/31297474/pexels-photo-31297474/free-photo-of-madinah.jpeg?auto=compress&cs=tinysrgb&w=1920",
    tags: ["PEACEFUL", "PROPHETIC", "SPIRITUAL"],
    about: "Al-Madinah Al-Munawwarah — the Radiant City — where the Prophet Muhammad ﷺ lived and is buried. A city of immense serenity and spiritual depth, anchored by the magnificent Al-Masjid an-Nabawi.",
    highlights: ["Al-Masjid an-Nabawi", "Masjid Quba", "Uhud Mountain", "Al-Baqi Cemetery", "Qiblatain Mosque"],
    facts: [
      { icon: MapPin,  label: "Location",   value: "Hejaz Region, Northwestern Saudi Arabia" },
      { icon: Clock,   label: "Best Time",  value: "Year-round (milder than Makkah)"         },
      { icon: Plane,   label: "Airport",    value: "Prince Mohammad Bin Abdulaziz (PMU)"      },
      { icon: Star,    label: "Holiness",   value: "2nd Holiest Site in Islam" },
    ],
    ctaPrimary:   { label: "BOOK MADINAH STAY",  href: "/packages" },
    ctaSecondary: { label: "EXPLORE HOTELS",     href: "/hotels"   },
  },
  {
    id: "alula",
    name: "AlUla",
    subtitle: "Timeless Heritage",
    image: "https://images.unsplash.com/photo-1704645622368-6a56a5c98c30?fm=jpg&q=90&w=1920&auto=format&fit=crop",
    tags: ["UNESCO", "HERITAGE", "ADVENTURE"],
    about: "An extraordinary open-air museum of civilisations — ancient Nabataean tombs carved into rose-red sandstone, dramatic canyons, lush oases, and the UNESCO World Heritage Site of Hegra (Mada'in Salih).",
    highlights: ["Hegra (Mada'in Salih)", "Elephant Rock", "AlUla Old Town", "Dadan Kingdom", "Harrat Uwayrid"],
    facts: [
      { icon: MapPin,  label: "Location",   value: "Al Madinah Province, Northwest KSA"   },
      { icon: Clock,   label: "Best Time",  value: "Nov – Mar (cooler desert climate)"    },
      { icon: Plane,   label: "Airport",    value: "Prince Abdul Majeed Airport (ULH)"    },
      { icon: Star,    label: "Heritage",   value: "UNESCO World Heritage (Hegra, 2008)"  },
    ],
    ctaPrimary:   { label: "EXPLORE TOURS",      href: "/tours"    },
    ctaSecondary: { label: "VIEW PACKAGES",      href: "/packages" },
  },
  {
    id: "red-sea",
    name: "Red Sea",
    subtitle: "Natural Paradise",
    image: "https://images.unsplash.com/photo-1546456073-6712f79251bb?fm=jpg&q=90&w=1920&auto=format&fit=crop",
    tags: ["NATURE", "DIVING", "LUXURY"],
    about: "One of the world's most biodiverse and pristine marine environments — crystal-clear turquoise waters, untouched coral gardens, white-sand islands, and Saudi Arabia's emerging luxury coastal resorts.",
    highlights: ["Farasan Islands", "Umluj (Saudi Maldives)", "NEOM Coastline", "Yanbu Waterfront", "Jizan Archipelago"],
    facts: [
      { icon: MapPin,  label: "Coastline",  value: "1,800 km along western Saudi Arabia"       },
      { icon: Clock,   label: "Best Time",  value: "Oct – Apr (warm but not scorching)"         },
      { icon: Plane,   label: "Gateway",    value: "Jeddah or Yanbu International Airports"     },
      { icon: Star,    label: "Marine Life","value": "1,200+ fish species & 300+ coral types"   },
    ],
    ctaPrimary:   { label: "BOOK COASTAL PACKAGE", href: "/packages" },
    ctaSecondary: { label: "EXPLORE TOURS",        href: "/tours"    },
  },
  {
    id: "riyadh",
    name: "Riyadh",
    subtitle: "The Capital",
    image: "https://images.unsplash.com/photo-1653395356764-1b03e2557f52?fm=jpg&q=90&w=1920&auto=format&fit=crop",
    tags: ["CAPITAL", "CULTURE", "MODERN"],
    about: "Saudi Arabia's dynamic capital — a city of striking contrasts where ancient mud-brick forts stand beside gleaming supertowers. The historic Diriyah district and thriving arts scene make it an unmissable cultural destination.",
    highlights: ["Diriyah Heritage District", "Kingdom Centre Tower", "National Museum of Saudi Arabia", "Edge of the World", "Masmak Fortress"],
    facts: [
      { icon: MapPin,  label: "Location",   value: "Nejd Plateau, Central Saudi Arabia"        },
      { icon: Clock,   label: "Best Time",  value: "Oct – Mar (mild, cultural festivals)"       },
      { icon: Plane,   label: "Airport",    value: "King Khalid International Airport (RUH)"   },
      { icon: Star,    label: "Vision 2030","value": "Global arts & culture hub"               },
    ],
    ctaPrimary:   { label: "EXPLORE RIYADH TOURS",  href: "/tours"    },
    ctaSecondary: { label: "VIEW PACKAGES",         href: "/packages" },
  },
  {
    id: "jeddah",
    name: "Jeddah",
    subtitle: "The Gateway",
    image: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?fm=jpg&q=90&w=1920&auto=format&fit=crop",
    tags: ["GATEWAY", "COASTAL", "UNESCO"],
    about: "The cosmopolitan gateway to the Hijaz — a vibrant Red Sea port city with a UNESCO-listed historic Al-Balad district, world-class waterfront promenade, and the world's tallest unsupported flagpole.",
    highlights: ["Al-Balad (UNESCO Old Town)", "King Fahd Fountain", "The Corniche", "Floating Mosque", "Jeddah Waterfront"],
    facts: [
      { icon: MapPin,  label: "Location",   value: "Red Sea Coast, Makkah Province"           },
      { icon: Clock,   label: "Best Time",  value: "Oct – Apr (comfortable sea breeze)"        },
      { icon: Plane,   label: "Airport",    value: "King Abdulaziz Int'l Airport (JED)"       },
      { icon: Star,    label: "UNESCO",     value: "Al-Balad Historic District (2014)"        },
    ],
    ctaPrimary:   { label: "EXPLORE JEDDAH",    href: "/tours"    },
    ctaSecondary: { label: "VIEW PACKAGES",     href: "/packages" },
  },
];

/* ── design tokens ─────────────────────────────────────────────────── */
const DARK     = "#04080f";
const GOLD     = "#D4AF37";
const GOLD_LT  = "#F3C969";
const MUTED    = "rgba(191,199,213,0.68)";
const BORDER   = "rgba(255,255,255,0.09)";
const TOP_H    = 52;
const PANEL_W  = 156;

/* ══════════════════════════════════════════════════════════════════ */
export default function Destinations() {
  const [activeId, setActiveId] = useState("makkah");
  const city = CITIES.find((c) => c.id === activeId)!;

  return (
    <div style={{
      width: "100vw", height: "100vh", overflow: "hidden",
      background: DARK, display: "flex", flexDirection: "column",
      fontFamily: "'Inter','Helvetica Neue',sans-serif",
      color: "#fff",
    }}>
      {/* ── Top bar ───────────────────────────────────────────────── */}
      <div style={{
        height: TOP_H, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 28px",
        background: "rgba(4,8,15,0.92)",
        borderBottom: `1px solid ${BORDER}`,
        backdropFilter: "blur(12px)",
        zIndex: 50,
      }}>
        <Link href="/" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          fontSize: 11, fontWeight: 700, letterSpacing: "0.16em",
          color: "rgba(255,255,255,0.55)", textDecoration: "none",
          textTransform: "uppercase",
        }}>
          <ArrowLeft style={{ width: 13, height: 13 }} />
          HOME
        </Link>

        <span style={{
          fontSize: 12, fontWeight: 700, letterSpacing: "0.30em",
          color: GOLD, textTransform: "uppercase",
        }}>
          UGO UMRAH
        </span>

        <Link href="/packages" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
          background: GOLD, color: "#08101a",
          padding: "7px 20px",
          textDecoration: "none", textTransform: "uppercase",
        }}>
          BOOK NOW
        </Link>
      </div>

      {/* ── Main area ─────────────────────────────────────────────── */}
      <div style={{
        flex: 1, display: "flex", overflow: "hidden",
        height: `calc(100vh - ${TOP_H}px)`,
      }}>
        {/* ── Left: fullscreen city image + content ─────────────── */}
        <div style={{
          flex: 1, position: "relative", overflow: "hidden",
        }}>
          {/* Background images — AnimatePresence for crossfade */}
          <AnimatePresence mode="sync">
            <motion.img
              key={city.id + "-bg"}
              src={city.image}
              alt={city.name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover", objectPosition: "center",
              }}
            />
          </AnimatePresence>

          {/* Overlay — heavy left & bottom gradient */}
          <div style={{
            position: "absolute", inset: 0,
            background: [
              "linear-gradient(to right, rgba(4,8,15,0.90) 0%, rgba(4,8,15,0.50) 50%, rgba(4,8,15,0.15) 100%)",
              "linear-gradient(to top, rgba(4,8,15,0.97) 0%, rgba(4,8,15,0.50) 40%, transparent 70%)",
            ].join(", "),
          }} />

          {/* City content — positioned bottom-left */}
          <AnimatePresence mode="wait">
            <motion.div
              key={city.id + "-content"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "absolute",
                left: 60, bottom: 52,
                maxWidth: 520,
                zIndex: 10,
              }}
            >
              {/* Eyebrow */}
              <p style={{
                fontSize: 10, fontWeight: 700, letterSpacing: "0.28em",
                color: GOLD, textTransform: "uppercase", margin: "0 0 14px",
              }}>
                UGO UMRAH
              </p>

              {/* City name */}
              <h1 style={{
                fontFamily: "'Cormorant Garamond','Playfair Display',Georgia,serif",
                fontSize: "clamp(58px,7.5vw,92px)",
                fontWeight: 400, color: "#fff",
                lineHeight: 0.90, letterSpacing: "-0.02em",
                margin: "0 0 18px",
              }}>
                {city.name}
              </h1>

              {/* Tags */}
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", margin: "0 0 22px" }}>
                {city.tags.map((tag) => (
                  <span key={tag} style={{
                    fontSize: 9, fontWeight: 700, letterSpacing: "0.18em",
                    border: `1px solid rgba(212,175,55,0.55)`,
                    padding: "3px 11px", color: "rgba(212,175,55,0.88)",
                    textTransform: "uppercase",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* About */}
              <p style={{
                fontSize: 9.5, fontWeight: 700, letterSpacing: "0.22em",
                color: "rgba(191,199,213,0.42)", textTransform: "uppercase",
                margin: "0 0 8px",
              }}>
                ABOUT
              </p>
              <p style={{
                fontSize: 13, color: MUTED, lineHeight: 1.70,
                margin: "0 0 18px", maxWidth: 440,
              }}>
                {city.about}
              </p>

              {/* Highlights */}
              <div style={{
                display: "flex", flexWrap: "wrap", gap: 6,
                margin: "0 0 20px",
              }}>
                {city.highlights.map((h) => (
                  <span key={h} style={{
                    fontSize: 10.5, padding: "3px 10px",
                    border: `1px solid rgba(255,255,255,0.14)`,
                    color: "rgba(255,255,255,0.68)",
                  }}>
                    {h}
                  </span>
                ))}
              </div>

              {/* Facts row */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr",
                gap: "8px 20px", margin: "0 0 26px",
              }}>
                {city.facts.slice(0, 4).map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <Icon style={{ width: 12, height: 12, color: GOLD, marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{
                        fontSize: 9, fontWeight: 700, letterSpacing: "0.14em",
                        color: "rgba(191,199,213,0.40)", textTransform: "uppercase",
                        marginBottom: 1,
                      }}>
                        {label}
                      </div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.78)", lineHeight: 1.4 }}>
                        {value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA buttons — stacked vertically like the reference */}
              <div style={{ display: "flex", flexDirection: "column", gap: 9, width: "fit-content" }}>
                <Link href={city.ctaPrimary.href} style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  background: "rgba(212,175,55,0.14)",
                  border: `1px solid ${GOLD}`,
                  padding: "12px 28px",
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
                  color: GOLD_LT, textDecoration: "none", textTransform: "uppercase",
                }}>
                  {city.ctaPrimary.label}
                  <ArrowRight style={{ width: 13, height: 13 }} />
                </Link>
                <Link href={city.ctaSecondary.href} style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  border: `1px solid ${BORDER}`,
                  padding: "12px 28px",
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.14em",
                  color: "rgba(255,255,255,0.70)", textDecoration: "none", textTransform: "uppercase",
                }}>
                  {city.ctaSecondary.label}
                  <ArrowRight style={{ width: 13, height: 13 }} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* City subtitle & counter — top-left corner */}
          <div style={{
            position: "absolute", top: 24, left: 60,
            display: "flex", alignItems: "center", gap: 14, zIndex: 10,
          }}>
            <span style={{
              fontSize: 11, color: "rgba(191,199,213,0.55)",
              letterSpacing: "0.06em",
            }}>
              {city.subtitle}
            </span>
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: "0.16em",
              color: "rgba(212,175,55,0.50)", textTransform: "uppercase",
            }}>
              {String(CITIES.findIndex((c) => c.id === activeId) + 1).padStart(2, "0")} / {String(CITIES.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* ── Right: city thumbnail panel (scrollable, fixed-height thumbs) ── */}
        <div style={{
          width: PANEL_W, flexShrink: 0,
          background: "rgba(4,8,15,0.80)",
          backdropFilter: "blur(18px)",
          borderLeft: `1px solid ${BORDER}`,
          overflowY: "auto",
          overflowX: "hidden",
          /* hide scrollbar visually but keep it functional */
          scrollbarWidth: "none",
        }}>
          {CITIES.map((c, i) => {
            const isActive = c.id === activeId;
            return (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                style={{
                  width: "100%",
                  height: 80,
                  position: "relative", overflow: "hidden",
                  border: "none", padding: 0, cursor: "pointer",
                  display: "block",
                  borderBottom: i < CITIES.length - 1 ? `1px solid ${BORDER}` : "none",
                  outline: "none",
                  flexShrink: 0,
                }}
              >
                {/* Thumbnail image */}
                <img
                  src={c.image}
                  alt={c.name}
                  style={{
                    position: "absolute", inset: 0,
                    width: "100%", height: "100%",
                    objectFit: "cover",
                    filter: isActive ? "brightness(0.70)" : "brightness(0.35)",
                    transform: isActive ? "scale(1.06)" : "scale(1)",
                    transition: "all 0.40s ease",
                  }}
                />

                {/* Overlay */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(4,8,15,0.85) 0%, transparent 60%)",
                }} />

                {/* Active left border */}
                {isActive && (
                  <motion.div
                    layoutId="activeBorder"
                    style={{
                      position: "absolute", left: 0, top: 0, bottom: 0,
                      width: 3, background: GOLD,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}

                {/* City name */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "4px 10px 6px",
                }}>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      style={{
                        fontSize: 7.5, fontWeight: 700, letterSpacing: "0.16em",
                        color: GOLD, textTransform: "uppercase",
                        margin: "0 0 1px", lineHeight: 1,
                      }}
                    >
                      {c.subtitle}
                    </motion.p>
                  )}
                  <p style={{
                    fontSize: isActive ? 12.5 : 11.5,
                    fontWeight: 700,
                    fontFamily: "'Cormorant Garamond',Georgia,serif",
                    color: isActive ? "#fff" : "rgba(255,255,255,0.58)",
                    margin: 0, lineHeight: 1,
                    transition: "all 0.25s ease",
                  }}>
                    {c.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
