import { useState, useRef, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

/* ─── quick data ──────────────────────────────────────────────────── */
const QUICK_REPLIES = [
  "Best time for Umrah",
  "Visa requirements",
  "Hotels near Haram",
  "Umrah packages",
];

const BOT_REPLY = "I can help with that! The best time for Umrah is outside Hajj season — Ramadan for spirituality, or Shawwal–Dhul-Qa'dah for quieter pilgrimage.";

/* ─── atmospheric image ───────────────────────────────────────────── */
const ARCH_IMG =
  "https://images.unsplash.com/photo-1564769625905-50e93615e769?fm=jpg&q=85&w=700&auto=format&fit=crop";

/* ─── main section ────────────────────────────────────────────────── */
export function AppAndConciergeSection() {
  return (
    <section
      style={{
        background: "linear-gradient(180deg,#08131f 0%,#060e18 100%)",
        padding: "80px 0 88px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ambient glow top-right */}
      <div
        aria-hidden
        style={{
          position: "absolute", top: -120, right: -80,
          width: 600, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle,rgba(212,175,55,0.06) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1340, margin: "0 auto", padding: "0 28px",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>

        {/* LEFT ── App Promo */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <AppPromoCard />
        </motion.div>

        {/* RIGHT ── AI Concierge */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <ConciergeCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── App Promo Card ──────────────────────────────────────────────── */
function AppPromoCard() {
  return (
    <div style={{
      height: "100%",
      borderRadius: 28,
      border: "1px solid rgba(255,255,255,0.07)",
      background: "linear-gradient(140deg,rgba(15,28,45,0.95),rgba(8,16,26,0.95))",
      boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
      backdropFilter: "blur(20px)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      padding: "40px 40px 0",
      gap: 32,
    }}>
      {/* text */}
      <div>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.22em",
          color: "#D4AF37", textTransform: "uppercase", marginBottom: 14 }}>
          UGO Umrah App
        </p>
        <h2 style={{
          fontFamily: "'Cormorant Garamond','Georgia',serif",
          fontSize: "clamp(28px,2.8vw,42px)",
          fontWeight: 500,
          color: "#fff",
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          margin: "0 0 16px",
        }}>
          Your Journey,<br />In Your Hands
        </h2>
        <p style={{ fontSize: 14, color: "rgba(191,199,213,0.85)", lineHeight: 1.65,
          maxWidth: 320, margin: 0 }}>
          The UGOUmrah app makes every step easier, from planning to returning home.
        </p>

        {/* Store badges */}
        <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
          <StoreBadge store="apple" />
          <StoreBadge store="google" />
        </div>
      </div>

      {/* phones */}
      <div style={{ display: "flex", gap: 14, alignItems: "flex-end", justifyContent: "center" }}>
        <Phone screen="home" tilt={-3} />
        <Phone screen="journey" tilt={3} />
      </div>
    </div>
  );
}

/* ─── Store badges ────────────────────────────────────────────────── */
function StoreBadge({ store }: { store: "apple" | "google" }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        background: hov ? "#1a1a1a" : "#111",
        border: `1px solid ${hov ? "rgba(212,175,55,0.4)" : "rgba(255,255,255,0.15)"}`,
        borderRadius: 12,
        padding: "10px 18px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        color: "#fff",
      }}
    >
      {store === "apple" ? (
        <svg width="18" height="22" viewBox="0 0 814 1000" fill="white">
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.4-150.3-109.7C54.7 759.5 0 656.7 0 555.6c0-178.3 116.4-272.5 230.8-272.5 59.2 0 108.7 39.2 146.1 39.2 35.7 0 91.7-41.5 159.6-41.5 25.4 0 108.2 2.6 168.7 98.6zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
        </svg>
      ) : (
        <svg width="18" height="20" viewBox="0 0 512 512" fill="none">
          <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l232.6-232.6L47 0zm425.6 225.6l-58.9-33.9-65.7 64.5 65.7 64.5 60.1-34.5c17.4-9.8 17.4-26.8-.2-60.6zm-220.1 23.3L47 491.5l279.9-160.8-74.4-81.8z" fill="white"/>
        </svg>
      )}
      <div style={{ textAlign: "left", lineHeight: 1.2 }}>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", letterSpacing: "0.04em" }}>
          {store === "apple" ? "Download on the" : "Get it on"}
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>
          {store === "apple" ? "App Store" : "Google Play"}
        </div>
      </div>
    </button>
  );
}

/* ─── Phone mockup ────────────────────────────────────────────────── */
function Phone({ screen, tilt }: { screen: "home" | "journey"; tilt: number }) {
  return (
    <div style={{
      width: 148,
      height: 290,
      borderRadius: 28,
      border: "2px solid rgba(255,255,255,0.12)",
      background: "#040c14",
      boxShadow: "0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)",
      transform: `rotate(${tilt}deg)`,
      overflow: "hidden",
      flexShrink: 0,
      position: "relative",
    }}>
      {/* notch */}
      <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)",
        width: 50, height: 6, borderRadius: 3, background: "#0a1929", zIndex: 2 }} />

      {screen === "home" ? <PhoneHomeScreen /> : <PhoneJourneyScreen />}
    </div>
  );
}

function PhoneHomeScreen() {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* hero bg */}
      <div style={{
        flex: 1,
        background: "linear-gradient(180deg,#0a1929 0%,#1a0f00 60%,#3d2200 100%)",
        padding: "28px 12px 12px",
        display: "flex", flexDirection: "column", gap: 6,
      }}>
        {/* logo */}
        <div style={{ fontSize: 9, fontWeight: 800, color: "#D4AF37", letterSpacing: 1 }}>UGO<span style={{ color: "#fff" }}>Umrah</span></div>
        <div style={{ fontSize: 7, color: "rgba(255,255,255,0.4)", marginTop: -2 }}>BEYOND JOURNEY, WITH CARE</div>
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 11, fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>A Journey<br />That Changes<br /><span style={{ color: "#D4AF37" }}>Everything</span></div>
        <div style={{ marginTop: 8, background: "#D4AF37", borderRadius: 8, padding: "5px 10px",
          fontSize: 8, fontWeight: 700, color: "#08101a", textAlign: "center" }}>
          Plan My Umrah →
        </div>
      </div>
      {/* bottom nav */}
      <div style={{ height: 32, background: "#060f1a", display: "flex", alignItems: "center",
        justifyContent: "space-around", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {["⊞","♡","🔔","👤"].map((icon, i) => (
          <span key={i} style={{ fontSize: 11, opacity: i === 0 ? 1 : 0.3 }}>{icon}</span>
        ))}
      </div>
    </div>
  );
}

function PhoneJourneyScreen() {
  const items = [
    { icon: "✈", label: "Upcoming Trip", sub: "12 Days Ahead" },
    { icon: "🏨", label: "Makkah Hotel", sub: "Swissôtel Makkah" },
    { icon: "🏨", label: "Madinah Hotel", sub: "Anwar Al Madinah" },
    { icon: "📄", label: "Umrah Visa", sub: "Approved" },
  ];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#070f1a" }}>
      <div style={{ padding: "28px 12px 10px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>My Journey</div>
      </div>
      <div style={{ flex: 1, padding: "8px 0", overflowY: "hidden" }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8,
            padding: "7px 12px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, background: "rgba(212,175,55,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, flexShrink: 0 }}>
              {item.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 8, fontWeight: 600, color: "#fff", overflow: "hidden",
                textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.label}</div>
              <div style={{ fontSize: 7, color: "rgba(255,255,255,0.4)", overflow: "hidden",
                textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.sub}</div>
            </div>
            <span style={{ fontSize: 8, color: "rgba(255,255,255,0.2)" }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── AI Concierge Card ───────────────────────────────────────────── */
function ConciergeCard() {
  type Msg = { role: "assistant" | "user"; text: string };
  const [draft, setDraft]       = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", text: "Assalamu Alaikum,\nHow can I help you today?" },
  ]);
  const [typing, setTyping]     = useState(false);
  const bottomRef               = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 1 || typing) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages, typing]);

  function send(text: string) {
    if (!text.trim()) return;
    setMessages(m => [...m, { role: "user", text }]);
    setDraft("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { role: "assistant", text: BOT_REPLY }]);
    }, 1400);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    send(draft);
  }

  return (
    <div style={{
      height: "100%",
      borderRadius: 28,
      border: "1px solid rgba(255,255,255,0.07)",
      background: "linear-gradient(140deg,rgba(15,28,45,0.95),rgba(8,16,26,0.95))",
      boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
      backdropFilter: "blur(20px)",
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: "1fr auto",
    }}>
      {/* ── Chat panel ── */}
      <div style={{ padding: "36px 28px 28px", display: "flex", flexDirection: "column", gap: 16, overflow: "hidden" }}>

        {/* heading */}
        <div>
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.22em",
            color: "#D4AF37", textTransform: "uppercase", margin: "0 0 10px" }}>
            AI Concierge
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond','Georgia',serif",
            fontSize: "clamp(26px,2.6vw,38px)",
            fontWeight: 500,
            color: "#fff",
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            margin: "0 0 4px",
          }}>
            Your personal<br />guide, 24/7
          </h2>
        </div>

        {/* messages */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10,
          overflowY: "auto", scrollbarWidth: "none", maxHeight: 160 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              maxWidth: "88%",
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              background: msg.role === "user"
                ? "rgba(212,175,55,0.14)"
                : "rgba(255,255,255,0.07)",
              border: msg.role === "user"
                ? "1px solid rgba(212,175,55,0.25)"
                : "1px solid rgba(255,255,255,0.06)",
              borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              padding: "10px 14px",
              fontSize: 12.5,
              lineHeight: 1.55,
              color: "#e8edf3",
              whiteSpace: "pre-line",
            }}>
              {msg.text}
            </div>
          ))}
          {typing && (
            <div style={{
              alignSelf: "flex-start",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "16px 16px 16px 4px",
              padding: "10px 16px",
              display: "flex", gap: 4, alignItems: "center",
            }}>
              {[0,1,2].map(i => (
                <motion.div key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "#D4AF37" }}
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.18 }} />
              ))}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* quick replies */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {QUICK_REPLIES.map((label) => (
            <QuickChip key={label} label={label} onClick={() => send(label)} />
          ))}
        </div>

        {/* input */}
        <form onSubmit={handleSubmit} style={{
          display: "flex", alignItems: "center", gap: 10,
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 100,
          padding: "8px 8px 8px 18px",
        }}>
          <input
            value={draft}
            onChange={e => setDraft(e.target.value)}
            placeholder="Ask me anything..."
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              fontSize: 13,
              color: "#e8edf3",
            }}
          />
          <button type="submit" style={{
            width: 34, height: 34, borderRadius: "50%", border: "none", cursor: "pointer",
            background: "linear-gradient(135deg,#F3C969,#D4AF37)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <Send size={14} color="#08101a" />
          </button>
        </form>
      </div>

      {/* ── Atmospheric image panel ── */}
      <div style={{
        width: 180,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}>
        <img
          src={ARCH_IMG}
          alt="Islamic arch with lantern"
          loading="lazy"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* left fade into card */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right,rgba(8,16,26,0.92) 0%,rgba(8,16,26,0.3) 50%,transparent 100%)",
        }} />
        {/* bottom subtle overlay */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "30%",
          background: "linear-gradient(to top,rgba(8,16,26,0.7),transparent)",
        }} />
      </div>
    </div>
  );
}

/* ─── Quick chip button ───────────────────────────────────────────── */
function QuickChip({ label, onClick }: { label: string; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.05)",
        border: `1px solid ${hov ? "rgba(212,175,55,0.4)" : "rgba(255,255,255,0.1)"}`,
        borderRadius: 100,
        padding: "6px 14px",
        fontSize: 12,
        color: hov ? "#F3C969" : "rgba(191,199,213,0.9)",
        cursor: "pointer",
        transition: "all 0.2s ease",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </button>
  );
}

export default AppAndConciergeSection;
