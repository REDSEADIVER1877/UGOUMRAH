import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import {
  Facebook, Instagram, Twitter, Youtube, Linkedin,
  ArrowRight, Heart, MapPin, Phone, Mail, Headphones,
  Mail as MailIcon, Award, Handshake, Tag, Clock,
} from "lucide-react";
import footerData from "@/data/footer.json";
import type { FooterContent } from "@/types/content";
import footerKaaba from "@/assets/footer-kaaba.png";

const footer = footerData as FooterContent;

const GOLD = "#C9A84C";
const DARK = "#0a0d12";
const DARKER = "#07090d";

const socials = [
  { icon: Facebook,  label: "Facebook",  href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube,   label: "YouTube",   href: "#" },
  { icon: Twitter,   label: "Twitter",   href: "#" },
  { icon: Linkedin,  label: "LinkedIn",  href: "#" },
];

const trustBadges = [
  { icon: Award,      label: "HANDPICKED", sub: "EXPERIENCES" },
  { icon: Handshake,  label: "TRUSTED",    sub: "PARTNERS" },
  { icon: Tag,        label: "BEST PRICE", sub: "GUARANTEE" },
  { icon: Clock,      label: "24/7",       sub: "SUPPORT" },
];

const paymentMethods = ["VISA", "Mastercard", "mada", "Apple Pay"];

const contacts = [
  { icon: MapPin,      text: "Jeddah, Kingdom of Saudi Arabia" },
  { icon: Phone,       text: "+966 12 345 6789" },
  { icon: Mail,        text: "info@ugoumrah.com" },
  { icon: Headphones,  text: "24/7 Support Center" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setEmail("");
  }

  return (
    <footer style={{ background: DARK, color: "#fff", fontFamily: "'Inter',sans-serif" }}>

      {/* ── Main top section ── */}
      <div style={{ position: "relative", overflow: "hidden" }}>

        {/* Kaaba background photo — right side */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "52%",
            height: "100%",
            backgroundImage: `url(${footerKaaba})`,
            backgroundSize: "cover",
            backgroundPosition: "30% center",
            maskImage: "linear-gradient(to right, transparent 0%, transparent 12%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.65) 55%, black 80%, black 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, transparent 12%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.65) 55%, black 80%, black 100%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 40px 48px", position: "relative", zIndex: 1 }}>

          {/* Grid: brand + 4 columns */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "260px repeat(4, 1fr)",
            gap: "32px 24px",
            alignItems: "start",
          }}>

            {/* ── Brand column ── */}
            <div>
              {/* Logo */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <div style={{
                  width: 42,
                  height: 42,
                  background: `linear-gradient(135deg,${GOLD},#a07828)`,
                  clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a0d12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 22V10l9-8 9 8v12" />
                    <path d="M9 22V16h6v6" />
                    <path d="M12 2v4" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.02em", color: "#fff" }}>
                    <span style={{ color: GOLD }}>UGO</span>Umrah
                  </div>
                  <div style={{ fontSize: 8.5, letterSpacing: "0.18em", color: GOLD, textTransform: "uppercase", marginTop: 2 }}>
                    Beyond Journey, It's a Call
                  </div>
                </div>
              </div>

              {/* Description */}
              <p style={{ fontSize: 13.5, color: "rgba(210,218,230,0.75)", lineHeight: 1.65, marginTop: 18, marginBottom: 0, maxWidth: 230 }}>
                UGOUmrah is your trusted companion for a seamless spiritual journey.
                We serve with care, comfort and excellence—every step of the way.
              </p>

              {/* Decorative divider */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "20px 0" }}>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(to right,${GOLD},transparent)` }} />
                <svg width="10" height="10" viewBox="0 0 10 10" fill={GOLD}>
                  <polygon points="5,0 10,5 5,10 0,5" />
                </svg>
              </div>

              {/* Contact info */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {contacts.map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
                    <Icon size={14} style={{ color: GOLD, marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 12.5, color: "rgba(210,218,230,0.75)", lineHeight: 1.4 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ── 4 link columns ── */}
            {footer.groups.map((group) => (
              <div key={group.title}>
                <p style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: GOLD,
                  textTransform: "uppercase",
                  margin: "0 0 10px",
                }}>
                  {group.title}
                </p>
                {/* Gold underline bar */}
                <div style={{ width: 28, height: 2, background: GOLD, borderRadius: 1, marginBottom: 16 }} />
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        style={{
                          fontSize: 13.5,
                          color: "rgba(210,218,230,0.72)",
                          textDecoration: "none",
                          transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = GOLD)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(210,218,230,0.72)")}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ── Newsletter band ── */}
          <div style={{
            marginTop: 40,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(201,168,76,0.22)",
            borderRadius: 12,
            padding: "24px 28px",
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: 20,
            alignItems: "center",
            maxWidth: "62%",
          }}>
            {/* Icon */}
            <div style={{
              width: 52,
              height: 52,
              borderRadius: 10,
              background: "rgba(201,168,76,0.12)",
              border: `1px solid rgba(201,168,76,0.3)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <MailIcon size={22} style={{ color: GOLD }} />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", color: GOLD, textTransform: "uppercase", margin: "0 0 4px" }}>
                  Stay Updated
                </p>
                <p style={{ fontSize: 16, fontWeight: 700, color: "#fff", margin: "0 0 3px", lineHeight: 1.2 }}>
                  Subscribe to our newsletter
                </p>
                <p style={{ fontSize: 12.5, color: "rgba(210,218,230,0.6)", margin: 0, lineHeight: 1.4 }}>
                  Get the latest updates, spiritual reminders and exclusive offers.
                </p>
              </div>
              <form onSubmit={handleSubmit} style={{ display: "flex", alignItems: "center", gap: 0, flexShrink: 0, minWidth: 280 }}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRight: "none",
                    borderRadius: "8px 0 0 8px",
                    padding: "10px 14px",
                    fontSize: 13,
                    color: "#fff",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "0 8px 8px 0",
                    background: GOLD,
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    flexShrink: 0,
                  }}
                >
                  <ArrowRight size={16} color="#0a0d12" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* ── Sub-footer separator ── */}
      <div style={{ position: "relative", borderTop: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{
          position: "absolute",
          top: -8,
          left: "50%",
          transform: "translateX(-50%)",
          background: DARK,
          padding: "0 12px",
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill={GOLD}>
            <polygon points="6,0 12,6 6,12 0,6" />
          </svg>
        </div>
      </div>

      {/* ── Sub-footer middle band ── */}
      <div style={{ background: DARKER, padding: "24px 40px" }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          flexWrap: "wrap",
        }}>

          {/* Follow Us */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: GOLD, textTransform: "uppercase", whiteSpace: "nowrap" }}>
              Follow Us
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(210,218,230,0.7)",
                    textDecoration: "none",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = GOLD;
                    e.currentTarget.style.color = GOLD;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                    e.currentTarget.style.color = "rgba(210,218,230,0.7)";
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {trustBadges.map(({ icon: Icon, label, sub }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Icon size={22} style={{ color: GOLD, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#fff", lineHeight: 1.1, letterSpacing: "0.04em" }}>{label}</div>
                  <div style={{ fontSize: 10, color: "rgba(210,218,230,0.55)", letterSpacing: "0.08em" }}>{sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Secure payments */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: GOLD, textTransform: "uppercase", whiteSpace: "nowrap" }}>
              Secure Payments
            </span>
            <div style={{ display: "flex", gap: 6 }}>
              {paymentMethods.map((m) => (
                <div key={m} style={{
                  padding: "4px 10px",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 5,
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}>
                  {m}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ background: DARKER, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "14px 40px" }}>
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <p style={{ fontSize: 12.5, color: "rgba(210,218,230,0.45)", margin: 0 }}>
            {footer.copyright}
          </p>

          {/* Center logo icon */}
          <div style={{
            width: 32,
            height: 32,
            background: `linear-gradient(135deg,${GOLD},#a07828)`,
            clipPath: "polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0a0d12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 22V10l9-8 9 8v12" />
              <path d="M9 22V16h6v6" />
            </svg>
          </div>

          <p style={{ fontSize: 12.5, color: "rgba(210,218,230,0.45)", margin: 0, display: "flex", alignItems: "center", gap: 5 }}>
            Made with <Heart size={12} style={{ color: GOLD }} /> for Pilgrims
          </p>
        </div>
      </div>

    </footer>
  );
}
