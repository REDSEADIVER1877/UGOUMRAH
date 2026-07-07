import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle, Circle, ChevronDown, ChevronRight, Upload,
  Globe, Clock, FileText, Shield, Plane, Hotel, Car,
  Phone, Download, Sparkles, User, MapPin, Calendar,
  CreditCard, Check, X, MessageCircle, Bot, Send,
  AlertTriangle, Zap, Star, ChevronUp, Lock,
} from "lucide-react";

// ─── Constants ───────────────────────────────────────────────────────────────
const G = "#D4AF37";
const NAVY = "#08131F";
const GLASS: React.CSSProperties = {
  background: "rgba(17,24,39,0.65)",
  backdropFilter: "blur(24px)",
  border: "1px solid rgba(255,255,255,0.08)",
};
const GLASS_GOLD: React.CSSProperties = {
  background: "rgba(212,175,55,0.08)",
  border: "1px solid rgba(212,175,55,0.22)",
};
const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" } as const,
  transition: { duration: 0.55, ease: "easeOut" as const },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const visaTypes = [
  { id: "umrah", icon: "🕌", name: "Umrah Visa", desc: "For Muslims performing Umrah pilgrimage", validity: "30 days", processing: "24–48 hrs", entries: "Single", fee: "SAR 300", badge: "Most Popular", badgeColor: G, features: ["Fast processing", "eVisa available", "Family groups"] },
  { id: "tourist", icon: "🌍", name: "Tourist eVisa", desc: "Explore Saudi Arabia's culture and landmarks", validity: "1 year", processing: "24 hrs", entries: "Multiple", fee: "SAR 440", badge: "Flexible", badgeColor: "#3b82f6", features: ["Multiple entries", "Online only", "49+ nationalities"] },
  { id: "transit", icon: "✈️", name: "Transit Visa", desc: "Short stay while transiting through Saudi Arabia", validity: "96 hours", processing: "48 hrs", entries: "Single", fee: "SAR 150", badge: "Short Stay", badgeColor: "#8b5cf6", features: ["Up to 96 hrs", "Airport lounges", "No sponsor needed"] },
  { id: "business", icon: "💼", name: "Business Visa", desc: "Meetings, conferences and trade visits", validity: "1 year", processing: "5 days", entries: "Multiple", fee: "SAR 600", badge: "Professional", badgeColor: "#10b981", features: ["Multiple entries", "Extendable", "Sponsor letter"] },
  { id: "family", icon: "👨‍👩‍👧", name: "Family Visit", desc: "Visit Saudi-resident family members", validity: "3 months", processing: "7 days", entries: "Single", fee: "SAR 250", badge: "Family", badgeColor: "#f59e0b", features: ["Extendable", "Kids included", "Sponsor required"] },
  { id: "gcc", icon: "🏛️", name: "GCC Resident", desc: "For residents of GCC countries with valid permits", validity: "30–90 days", processing: "48 hrs", entries: "Multiple", fee: "Free", badge: "GCC Only", badgeColor: "#06b6d4", features: ["GCC permit req.", "Easy online", "Fast approval"] },
  { id: "hajj", icon: "🤲", name: "Hajj Visa", desc: "Annual Hajj pilgrimage — Ministry-issued", validity: "Hajj season", processing: "Via Ministry", entries: "Single", fee: "Varies", badge: "Seasonal", badgeColor: "#ef4444", features: ["Ministry-issued", "Quota system", "Package required"] },
];

const eligSteps = [
  { id: "nationality", label: "Nationality", icon: Globe, options: ["United Kingdom", "United States", "Pakistan", "India", "Bangladesh", "Nigeria", "Indonesia", "Malaysia", "Turkey", "Egypt", "Other"] },
  { id: "passport", label: "Passport Type", icon: FileText, options: ["Regular Passport", "Official Passport", "Diplomatic Passport", "Emergency Travel Doc"] },
  { id: "residence", label: "Country of Residence", icon: MapPin, options: ["Same as nationality", "UAE", "Qatar", "Bahrain", "Kuwait", "Oman", "Other GCC", "Europe", "North America", "Other"] },
  { id: "purpose", label: "Purpose of Visit", icon: CheckCircle, options: ["Umrah (Pilgrimage)", "Tourism", "Business", "Family Visit", "Transit", "Hajj"] },
  { id: "date", label: "Planned Travel Date", icon: Calendar, options: ["Within 1 week", "2–4 weeks", "1–2 months", "2–3 months", "3+ months"] },
];

const timelineSteps = [
  { label: "Create Application", icon: FileText, desc: "Fill personal & travel details" },
  { label: "Upload Documents", icon: Upload, desc: "Passport, photo, supporting docs" },
  { label: "AI Review", icon: Sparkles, desc: "Instant quality & OCR check" },
  { label: "Payment", icon: CreditCard, desc: "Secure, encrypted payment" },
  { label: "Gov. Processing", icon: Shield, desc: "Saudi embassy / Ministry review" },
  { label: "Approved", icon: CheckCircle, desc: "Visa decision received" },
  { label: "Download", icon: Download, desc: "Get your e-Visa PDF" },
  { label: "Travel", icon: Plane, desc: "Fly to Saudi Arabia ✈️" },
];

const statusSteps = [
  { label: "Submitted", done: true },
  { label: "Under Review", done: true },
  { label: "Biometrics", done: true, note: "Waived" },
  { label: "Approved", done: true, active: true },
  { label: "Issued", done: false },
  { label: "Downloaded", done: false },
];

const processingTimes = [
  { type: "Tourist eVisa", time: "24 hours", icon: "⚡", color: "#22c55e", desc: "Online, instant decision" },
  { type: "Umrah Visa", time: "24–48 hrs", icon: "🕌", color: G, desc: "Fast track available" },
  { type: "Business Visa", time: "5 days", icon: "💼", color: "#3b82f6", desc: "Embassy review" },
  { type: "Family Visit", time: "7 days", icon: "👨‍👩‍👧", color: "#f59e0b", desc: "Sponsor verification" },
];

const feeRows = [
  { label: "Government Fee", amount: "SAR 300", note: "Official Saudi Embassy fee", required: true },
  { label: "Medical Insurance", amount: "SAR 85", note: "Mandatory health coverage", required: true },
  { label: "UGOUmrah Service Fee", amount: "SAR 99", note: "Processing, tracking & support", required: true },
  { label: "Fast Track (+24h)", amount: "SAR 150", note: "Optional priority processing", required: false },
  { label: "Document Review", amount: "SAR 49", note: "Optional AI document check", required: false },
];

const docsByNat: Record<string, string[]> = {
  "United Kingdom": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Return flight booking", "Hotel confirmation", "Travel insurance", "Bank statement (3 months)"],
  "United States": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Return flight booking", "Hotel confirmation", "Travel insurance"],
  "Pakistan": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Mahram certificate (women under 45)", "Return flight booking", "Hotel confirmation", "Travel insurance", "Proof of residence"],
  "India": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Return flight booking", "Hotel confirmation", "Travel insurance", "Bank statement"],
  "Nigeria": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Yellow fever vaccination card", "Return flight booking", "Hotel confirmation", "Travel insurance", "Bank statement"],
  "Indonesia": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Return flight booking", "Hotel confirmation", "Travel insurance", "Mahram certificate (if applicable)"],
  "Bangladesh": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Mahram certificate (women)", "Return flight booking", "Hotel confirmation", "Travel insurance", "Bank statement"],
  "Other": ["Valid passport (6+ months)", "Passport-size photo (white bg)", "Return flight booking", "Hotel confirmation", "Travel insurance", "Additional documents may apply"],
};

const faqs = [
  { q: "How long does an Umrah visa take?", a: "Standard Umrah visas are processed within 24–48 hours. Fast track gets you approved within 12 hours with a priority fee." },
  { q: "Can I apply for multiple entries on one Umrah visa?", a: "Standard Umrah visas are single-entry. Multiple-entry is available on request for certain nationalities and travel patterns." },
  { q: "Do women need a Mahram?", a: "Recent Saudi reforms allow women 18+ to apply independently. Requirements vary by nationality — our AI Eligibility Checker will give you a personalised answer." },
  { q: "Can I extend my visa inside Saudi Arabia?", a: "Yes, extensions can be applied for via the Absher portal or through your sponsor. Our support team guides you through the full process." },
  { q: "What happens if my visa is rejected?", a: "We'll notify you immediately. Service fees are fully refunded. Government fees are non-refundable. Our team will review the reason and assist with reapplication." },
  { q: "Can children travel on the same application?", a: "Children under 18 can be added to a parent's application with their own passport photo and birth certificate." },
];

const readinessItems = [
  { label: "Visa Approved & Downloaded", icon: Shield, done: true },
  { label: "Passport (6+ months validity)", icon: FileText, done: true },
  { label: "Return Flights Booked", icon: Plane, done: true },
  { label: "Hotel Confirmed", icon: Hotel, done: false },
  { label: "Travel Insurance Active", icon: CheckCircle, done: false },
  { label: "Transfer Arranged", icon: Car, done: false },
  { label: "Saudi SIM / eSIM", icon: Phone, done: false },
];

const aiResponses: Record<string, string> = {
  "My passport expires in 5 months.": "⚠️ Most Saudi visas require your passport to be valid for at least 6 months beyond your travel date. You'll need to renew your passport before applying. Need help timing this with your Umrah trip?",
  "I have dual nationality.": "✅ Having dual nationality is generally fine. Use the passport from the country that offers you the easiest visa pathway. For UK/US citizens, the Saudi eVisa is the fastest route.",
  "Can children apply?": "✅ Yes, children can apply! Under-18s are added to a parent's application. You'll need their passport, a passport photo, and a birth certificate. Group pricing applies.",
  "Can I enter through Jeddah?": "✅ Absolutely. King Abdulaziz International Airport (JED) in Jeddah is the main entry point for Umrah pilgrims. Our transfers page has direct JED→Makkah routes.",
  "What if my visa is rejected?": "We'll notify you the moment we receive a rejection decision. Our service fees are fully refunded. Government fees cannot be refunded, but we'll analyse the reason and help you file a strong reapplication.",
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function Visa() {
  // Eligibility Checker
  const [eligStep, setEligStep] = useState(0);
  const [eligAnswers, setEligAnswers] = useState<Record<string, string>>({});
  const [eligResult, setEligResult] = useState(false);

  // FAQ
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Docs by nationality
  const [selectedNat, setSelectedNat] = useState("United Kingdom");

  // Upload
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, boolean>>({ passport: false, photo: false, flight: false, hotel: false, insurance: false });
  const [dragOver, setDragOver] = useState("");

  // Fees toggle
  const [fastTrack, setFastTrack] = useState(false);
  const [docReview, setDocReview] = useState(false);

  // Readiness
  const [ready, setReady] = useState(readinessItems.map(r => r.done));

  // AI Chat
  const [chatMsgs, setChatMsgs] = useState<{ from: "user" | "bot"; text: string }[]>([
    { from: "bot", text: "👋 Hello! I'm your AI Visa Assistant. Ask me anything about Saudi visa requirements, eligibility, documents, or your application." },
  ]);
  const [chatInput, setChatInput] = useState("");

  // Visa type hover
  const [hoveredVisa, setHoveredVisa] = useState<string | null>(null);

  // Section refs for smooth scroll
  const eligRef = useRef<HTMLDivElement>(null);

  function sendChat(text: string) {
    const msg = text || chatInput.trim();
    if (!msg) return;
    setChatMsgs(prev => [...prev, { from: "user", text: msg }]);
    setChatInput("");
    setTimeout(() => {
      const reply = aiResponses[msg] || "Great question! For personalised guidance, please complete the eligibility checker above or contact our visa team directly. We typically respond within 2 hours.";
      setChatMsgs(prev => [...prev, { from: "bot", text: reply }]);
    }, 800);
  }

  const totalFee = 484 + (fastTrack ? 150 : 0) + (docReview ? 49 : 0);

  const readinessCount = ready.filter(Boolean).length;

  return (
    <div style={{ background: NAVY, minHeight: "100vh", color: "#fff", fontFamily: "Inter, sans-serif" }}>

      {/* ── HERO ────────────────────────────────────────────────────────────── */}
      <section style={{ position: "relative", height: "100vh", minHeight: 640, display: "flex", alignItems: "flex-end", paddingBottom: 80, overflow: "hidden" }}>
        {/* Background */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0a1a2e 0%, #0d1f3c 40%, #071220 100%)" }} />
        {/* Ambient glow */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 60% 40%, rgba(212,175,55,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 40% 60% at 15% 70%, rgba(59,130,246,0.05) 0%, transparent 60%)" }} />
        {/* Bottom fade */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 300, background: "linear-gradient(0deg, rgba(8,19,31,1) 0%, transparent 100%)" }} />

        {/* Passport decorative SVG element */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ position: "absolute", right: "8%", top: "50%", transform: "translateY(-50%)", width: 340, height: 420, borderRadius: 24, overflow: "hidden", ...GLASS, boxShadow: "0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.12)" }}
        >
          <div style={{ background: "linear-gradient(135deg, #1a3a5c 0%, #0d2640 40%, #08131F 100%)", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, padding: 32 }}>
            <div style={{ fontSize: 64 }}>🛂</div>
            <div style={{ width: 60, height: 2, background: `linear-gradient(90deg, transparent, ${G}, transparent)` }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ color: G, fontFamily: "Playfair Display, serif", fontSize: 18, marginBottom: 8 }}>Kingdom of Saudi Arabia</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, letterSpacing: 3 }}>VISA CENTER</div>
            </div>
            <div style={{ width: "100%", height: 1, background: "rgba(255,255,255,0.06)" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
              {["Umrah Visa", "Tourist eVisa", "Business Visa"].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8, background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.12)" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: G, boxShadow: `0 0 8px ${G}` }} />
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`, color: "#08131F", fontWeight: 700, fontSize: 12, letterSpacing: 2, padding: "8px 20px", borderRadius: 20 }}>APPLY NOW</div>
          </div>
        </motion.div>

        {/* Content */}
        <div style={{ position: "relative", maxWidth: 1440, margin: "0 auto", padding: "0 40px 0 40px", width: "100%" }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.28)", borderRadius: 20, padding: "6px 16px", marginBottom: 20 }}>
              <Shield size={13} color={G} />
              <span style={{ color: G, fontSize: 11, letterSpacing: 2, fontWeight: 600 }}>SAUDI VISA CENTER</span>
            </div>
            <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(42px, 6vw, 80px)", fontWeight: 700, lineHeight: 1.08, marginBottom: 20, maxWidth: 700 }}>
              Your Visa,<br />
              <span style={{ color: G }}>Handled with Care</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 18, lineHeight: 1.7, maxWidth: 520, marginBottom: 36 }}>
              Everything you need to enter Saudi Arabia — guided step by step, from eligibility to approval.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button
                onClick={() => eligRef.current?.scrollIntoView({ behavior: "smooth" })}
                style={{ background: `linear-gradient(135deg, ${G} 0%, #b8962e 100%)`, color: "#08131F", fontWeight: 700, fontSize: 15, padding: "14px 32px", borderRadius: 12, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
              >
                <CheckCircle size={16} /> Apply Now
              </button>
              <button
                onClick={() => eligRef.current?.scrollIntoView({ behavior: "smooth" })}
                style={{ ...GLASS, color: "#fff", fontWeight: 600, fontSize: 15, padding: "14px 28px", borderRadius: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}
              >
                <Sparkles size={15} color={G} /> Check Eligibility
              </button>
              <button style={{ background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.40)", color: "#c084fc", fontWeight: 600, fontSize: 15, padding: "14px 28px", borderRadius: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <Bot size={15} /> AI Visa Assistant
              </button>
            </div>
          </motion.div>

          {/* Live badges */}
          <div style={{ display: "flex", gap: 12, marginTop: 48, flexWrap: "wrap" }}>
            {[
              { dot: "#22c55e", label: "eVisa Approved in 24 hrs" },
              { dot: G, label: "7 Visa Types Supported" },
              { dot: "#3b82f6", label: "49+ Eligible Nationalities" },
            ].map(b => (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 8, ...GLASS, borderRadius: 20, padding: "7px 14px" }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: b.dot, boxShadow: `0 0 8px ${b.dot}` }} />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN LAYOUT ─────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 40px 100px", display: "flex", gap: 32, alignItems: "flex-start" }}>

        {/* ── LEFT CONTENT ────────────────────────────────────────────────── */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* ── SECTION 1: VISA TYPES ──────────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Visa Types" title="Choose Your Visa" sub="Seven pathways into the Kingdom — find the one that fits your journey." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {visaTypes.map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  onMouseEnter={() => setHoveredVisa(v.id)}
                  onMouseLeave={() => setHoveredVisa(null)}
                  style={{
                    ...GLASS, borderRadius: 16, padding: 24, cursor: "pointer",
                    border: hoveredVisa === v.id ? `1px solid ${v.badgeColor}55` : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: hoveredVisa === v.id ? `0 8px 40px ${v.badgeColor}22` : "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <span style={{ fontSize: 32 }}>{v.icon}</span>
                    <span style={{ background: `${v.badgeColor}22`, border: `1px solid ${v.badgeColor}55`, color: v.badgeColor, fontSize: 10, fontWeight: 700, letterSpacing: 1, padding: "3px 8px", borderRadius: 8 }}>{v.badge}</span>
                  </div>
                  <div style={{ fontFamily: "Playfair Display, serif", fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{v.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginBottom: 16, lineHeight: 1.5 }}>{v.desc}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
                    {[
                      { label: "Validity", val: v.validity },
                      { label: "Processing", val: v.processing },
                      { label: "Entries", val: v.entries },
                      { label: "Fee", val: v.fee },
                    ].map(r => (
                      <div key={r.label} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "8px 10px" }}>
                        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, letterSpacing: 1, marginBottom: 2 }}>{r.label.toUpperCase()}</div>
                        <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontWeight: 600 }}>{r.val}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {v.features.map(f => (
                      <div key={f} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <Check size={11} color="#22c55e" />
                        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.55)" }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button style={{ marginTop: 16, width: "100%", background: hoveredVisa === v.id ? `linear-gradient(135deg, ${G}, #b8962e)` : "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, color: hoveredVisa === v.id ? "#08131F" : "#fff", fontWeight: 600, fontSize: 13, padding: "10px 0", cursor: "pointer", transition: "all 0.25s" }}>
                    Apply for {v.name}
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ── SECTION 2: AI ELIGIBILITY CHECKER ─────────────────────────── */}
          <motion.section ref={eligRef} {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="AI Eligibility Checker" title="Do You Qualify?" sub="Answer 5 quick questions — our AI will tell you exactly which visa you need." gold="⭐" />
            <div style={{ ...GLASS, borderRadius: 24, padding: "36px 40px", position: "relative", overflow: "hidden" }}>
              {/* Purple glow */}
              <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

              {!eligResult ? (
                <>
                  {/* Progress */}
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
                    {eligSteps.map((s, i) => (
                      <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700,
                          background: i < eligStep ? `linear-gradient(135deg, ${G}, #b8962e)` : i === eligStep ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.06)",
                          border: i === eligStep ? `2px solid ${G}` : i < eligStep ? "none" : "1px solid rgba(255,255,255,0.10)",
                          color: i < eligStep ? "#08131F" : i === eligStep ? G : "rgba(255,255,255,0.3)",
                          boxShadow: i === eligStep ? `0 0 16px rgba(212,175,55,0.35)` : "none",
                        }}>
                          {i < eligStep ? <Check size={14} /> : i + 1}
                        </div>
                        {i < eligSteps.length - 1 && (
                          <div style={{ width: 28, height: 2, borderRadius: 1, background: i < eligStep ? `linear-gradient(90deg, ${G}, rgba(212,175,55,0.4))` : "rgba(255,255,255,0.08)" }} />
                        )}
                      </div>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div key={eligStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                      {eligStep < eligSteps.length && (() => {
                        const s = eligSteps[eligStep];
                        const Icon = s.icon;
                        return (
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                              <div style={{ width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", ...GLASS_GOLD }}>
                                <Icon size={20} color={G} />
                              </div>
                              <div>
                                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: 2, marginBottom: 2 }}>STEP {eligStep + 1} OF {eligSteps.length}</div>
                                <div style={{ fontFamily: "Playfair Display, serif", fontSize: 22, fontWeight: 700 }}>{s.label}</div>
                              </div>
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10 }}>
                              {s.options.map(opt => (
                                <button key={opt}
                                  onClick={() => {
                                    setEligAnswers(prev => ({ ...prev, [s.id]: opt }));
                                    if (eligStep < eligSteps.length - 1) setEligStep(p => p + 1);
                                    else setEligResult(true);
                                  }}
                                  style={{
                                    padding: "12px 16px", borderRadius: 10, cursor: "pointer", textAlign: "left",
                                    background: eligAnswers[s.id] === opt ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.04)",
                                    border: eligAnswers[s.id] === opt ? `1px solid ${G}` : "1px solid rgba(255,255,255,0.08)",
                                    color: eligAnswers[s.id] === opt ? G : "rgba(255,255,255,0.75)",
                                    fontSize: 13, fontWeight: eligAnswers[s.id] === opt ? 600 : 400,
                                    transition: "all 0.2s",
                                  }}
                                >{opt}</button>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </motion.div>
                  </AnimatePresence>

                  {eligStep > 0 && (
                    <button onClick={() => setEligStep(p => p - 1)} style={{ marginTop: 20, background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                      ← Back
                    </button>
                  )}
                </>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
                  <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <div style={{ fontSize: 56, marginBottom: 12 }}>✅</div>
                    <div style={{ fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 700, marginBottom: 8 }}>You Qualify!</div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 16 }}>Based on your answers, here's your personalised visa recommendation:</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
                    {[
                      { label: "Recommended Visa", val: eligAnswers.purpose?.includes("Umrah") ? "Umrah Visa" : eligAnswers.purpose?.includes("Tourism") ? "Saudi Tourist eVisa" : "Umrah Visa", icon: "🕌" },
                      { label: "Estimated Approval", val: "24–48 hours", icon: "⏱️" },
                      { label: "Suggested Package", val: "Premium Umrah", icon: "⭐" },
                    ].map(item => (
                      <div key={item.label} style={{ ...GLASS_GOLD, borderRadius: 14, padding: "18px 20px", textAlign: "center" }}>
                        <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, letterSpacing: 1, marginBottom: 4 }}>{item.label.toUpperCase()}</div>
                        <div style={{ color: G, fontWeight: 700, fontSize: 15 }}>{item.val}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                    <button style={{ background: `linear-gradient(135deg, ${G}, #b8962e)`, color: "#08131F", fontWeight: 700, fontSize: 14, padding: "12px 28px", borderRadius: 10, border: "none", cursor: "pointer" }}>
                      Start Application →
                    </button>
                    <button onClick={() => { setEligResult(false); setEligStep(0); setEligAnswers({}); }} style={{ ...GLASS, color: "#fff", fontSize: 14, padding: "12px 20px", borderRadius: 10, cursor: "pointer" }}>
                      Start Over
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.section>

          {/* ── SECTION 3: REQUIREMENTS ─────────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Requirements" title="Documents by Nationality" sub="Select your nationality to see exactly what you need." />
            <div style={{ ...GLASS, borderRadius: 20, padding: 32 }}>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
                {Object.keys(docsByNat).map(nat => (
                  <button key={nat}
                    onClick={() => setSelectedNat(nat)}
                    style={{
                      padding: "8px 16px", borderRadius: 8, fontSize: 13, cursor: "pointer",
                      background: selectedNat === nat ? `linear-gradient(135deg, ${G}, #b8962e)` : "rgba(255,255,255,0.05)",
                      border: selectedNat === nat ? "none" : "1px solid rgba(255,255,255,0.08)",
                      color: selectedNat === nat ? "#08131F" : "rgba(255,255,255,0.7)",
                      fontWeight: selectedNat === nat ? 700 : 400,
                    }}>
                    {nat}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={selectedNat} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
                    {docsByNat[selectedNat]?.map((doc, i) => (
                      <div key={doc} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderRadius: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.30)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Check size={13} color="#22c55e" />
                        </div>
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", lineHeight: 1.4 }}>{doc}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.section>

          {/* ── SECTION 4: APPLICATION TIMELINE ─────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Process" title="Step-by-Step Timeline" sub="From application to boarding — here's your complete visa journey." />
            <div style={{ position: "relative", paddingLeft: 32 }}>
              {/* Vertical line */}
              <div style={{ position: "absolute", left: 15, top: 20, bottom: 20, width: 2, background: `linear-gradient(180deg, ${G} 0%, rgba(212,175,55,0.2) 100%)` }} />
              {timelineSteps.map((step, i) => {
                const Icon = step.icon;
                const done = i < 4;
                const active = i === 4;
                return (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    style={{ display: "flex", gap: 20, marginBottom: i < timelineSteps.length - 1 ? 24 : 0, position: "relative" }}
                  >
                    <div style={{ width: 32, height: 32, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, marginLeft: -16, background: done ? `linear-gradient(135deg, ${G}, #b8962e)` : active ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.06)", border: active ? `2px solid ${G}` : done ? "none" : "1px solid rgba(255,255,255,0.10)", boxShadow: active ? `0 0 20px rgba(212,175,55,0.4)` : done ? `0 0 12px rgba(212,175,55,0.2)` : "none" }}>
                      {done ? <Check size={14} color="#08131F" /> : <Icon size={14} color={active ? G : "rgba(255,255,255,0.3)"} />}
                    </div>
                    <div style={{ paddingTop: 4, paddingBottom: 16 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                        <span style={{ fontWeight: 700, fontSize: 15, color: done ? "#fff" : active ? G : "rgba(255,255,255,0.4)" }}>{step.label}</span>
                        {done && <span style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.30)", color: "#22c55e", fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 6 }}>Done</span>}
                        {active && <span style={{ background: `rgba(212,175,55,0.12)`, border: `1px solid rgba(212,175,55,0.35)`, color: G, fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 6 }}>In Progress</span>}
                      </div>
                      <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{step.desc}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* ── SECTION 5: UPLOAD CENTER ─────────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Upload Center" title="Upload Your Documents" sub="Drag & drop your files — our AI checks quality, extracts data, and validates instantly." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
              {[
                { key: "passport", label: "Passport", icon: FileText, desc: "Bio-data page, clear & full colour" },
                { key: "photo", label: "Passport Photo", icon: User, desc: "White background, 35×45mm" },
                { key: "flight", label: "Flight Booking", icon: Plane, desc: "Return itinerary or e-ticket" },
                { key: "hotel", label: "Hotel Confirmation", icon: Hotel, desc: "Booking confirmation email" },
                { key: "insurance", label: "Travel Insurance", icon: Shield, desc: "Policy covering Saudi Arabia" },
              ].map(doc => (
                <div
                  key={doc.key}
                  onDragOver={e => { e.preventDefault(); setDragOver(doc.key); }}
                  onDragLeave={() => setDragOver("")}
                  onDrop={e => { e.preventDefault(); setDragOver(""); setUploadedDocs(p => ({ ...p, [doc.key]: true })); }}
                  onClick={() => setUploadedDocs(p => ({ ...p, [doc.key]: !p[doc.key] }))}
                  style={{
                    ...GLASS, borderRadius: 14, padding: 20, cursor: "pointer", textAlign: "center",
                    border: uploadedDocs[doc.key] ? "1px solid rgba(34,197,94,0.4)" : dragOver === doc.key ? `1px solid ${G}` : "1px dashed rgba(255,255,255,0.15)",
                    background: uploadedDocs[doc.key] ? "rgba(34,197,94,0.07)" : dragOver === doc.key ? "rgba(212,175,55,0.07)" : "rgba(17,24,39,0.45)",
                    transition: "all 0.25s",
                  }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", background: uploadedDocs[doc.key] ? "rgba(34,197,94,0.14)" : "rgba(255,255,255,0.05)" }}>
                    {uploadedDocs[doc.key] ? <Check size={20} color="#22c55e" /> : <doc.icon size={20} color={G} />}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6, color: uploadedDocs[doc.key] ? "#22c55e" : "#fff" }}>{doc.label}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, lineHeight: 1.5, marginBottom: 12 }}>{doc.desc}</div>
                  {uploadedDocs[doc.key] ? (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, color: "#22c55e", fontSize: 12, fontWeight: 600 }}>
                      <Check size={12} /> Uploaded ✓
                    </div>
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, color: "rgba(255,255,255,0.35)", fontSize: 12 }}>
                      <Upload size={12} /> Drop or click
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* AI features strip */}
            <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
              {["🔍 Auto image quality check", "📄 Passport OCR extraction", "🤖 Face validation", "⚠️ Expiry date warning"].map(f => (
                <div key={f} style={{ ...GLASS, borderRadius: 20, padding: "6px 14px", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{f}</div>
              ))}
            </div>
          </motion.section>

          {/* ── SECTION 6: STATUS TRACKER ────────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Application #UGO-2024-8847" title="Visa Status Tracker" sub="Live updates on your application — refreshed every 30 minutes." gold="⭐⭐⭐⭐⭐" />
            <div style={{ ...GLASS, borderRadius: 24, padding: "36px 40px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -40, left: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,197,94,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />

              {/* Status bar */}
              <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 32, overflowX: "auto" }}>
                {statusSteps.map((s, i) => (
                  <div key={s.label} style={{ display: "flex", alignItems: "center", flex: i < statusSteps.length - 1 ? "1 1 0" : "0 0 auto" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, flexShrink: 0 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700,
                        background: s.done ? (s.active ? `linear-gradient(135deg, #22c55e, #16a34a)` : `linear-gradient(135deg, ${G}, #b8962e)`) : "rgba(255,255,255,0.06)",
                        border: s.active ? "2px solid #22c55e" : s.done ? "none" : "1px solid rgba(255,255,255,0.10)",
                        boxShadow: s.active ? "0 0 30px rgba(34,197,94,0.55), 0 0 60px rgba(34,197,94,0.25)" : s.done ? `0 0 14px rgba(212,175,55,0.30)` : "none",
                        animation: s.active ? "pulse 2s infinite" : "none",
                      }}>
                        {s.done ? <Check size={18} color={s.active ? "#fff" : "#08131F"} /> : <Circle size={16} color="rgba(255,255,255,0.2)" />}
                      </div>
                      <span style={{ fontSize: 11, fontWeight: s.active ? 700 : 500, color: s.active ? "#22c55e" : s.done ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.25)", whiteSpace: "nowrap" }}>
                        {s.label}
                        {s.note && <span style={{ display: "block", fontSize: 9, color: "rgba(255,255,255,0.35)", textAlign: "center" }}>{s.note}</span>}
                      </span>
                    </div>
                    {i < statusSteps.length - 1 && (
                      <div style={{ flex: 1, height: 2, background: s.done ? `linear-gradient(90deg, ${G}, rgba(212,175,55,0.4))` : "rgba(255,255,255,0.07)", margin: "0 4px", marginBottom: 28 }} />
                    )}
                  </div>
                ))}
              </div>

              {/* Current status card */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                {[
                  { label: "Current Status", val: "✅ Approved", color: "#22c55e" },
                  { label: "Reference", val: "UGO-2024-8847", color: G },
                  { label: "Visa Valid Until", val: "14 Aug 2025", color: "#fff" },
                ].map(item => (
                  <div key={item.label} style={{ ...GLASS_GOLD, borderRadius: 12, padding: "16px 18px" }}>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: 1, marginBottom: 6 }}>{item.label.toUpperCase()}</div>
                    <div style={{ color: item.color, fontWeight: 700, fontSize: 16 }}>{item.val}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button style={{ background: `linear-gradient(135deg, ${G}, #b8962e)`, color: "#08131F", fontWeight: 700, fontSize: 14, padding: "12px 24px", borderRadius: 10, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                  <Download size={15} /> Download Visa PDF
                </button>
                <button style={{ ...GLASS, color: "#fff", fontSize: 14, padding: "12px 20px", borderRadius: 10, cursor: "pointer" }}>Share via WhatsApp</button>
              </div>
            </div>
          </motion.section>

          {/* ── SECTION 7: PROCESSING TIMES ──────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Speed" title="Processing Times" sub="Current average approval times — updated daily from embassy data." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {processingTimes.map((p, i) => (
                <motion.div key={p.type} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ ...GLASS, borderRadius: 16, padding: 24, textAlign: "center" }}>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{p.icon}</div>
                  <div style={{ color: p.color, fontFamily: "Playfair Display, serif", fontSize: 28, fontWeight: 700, marginBottom: 6, textShadow: `0 0 20px ${p.color}55` }}>{p.time}</div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{p.type}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{p.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ── SECTION 8: VISA FEES ──────────────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Pricing" title="Visa Fees" sub="Full cost breakdown — no hidden charges." />
            <div style={{ ...GLASS, borderRadius: 20, overflow: "hidden" }}>
              {feeRows.map((row, i) => (
                <div key={row.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 28px", borderBottom: i < feeRows.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none", background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    {!row.required && (
                      <button
                        onClick={() => row.label.includes("Fast") ? setFastTrack(p => !p) : setDocReview(p => !p)}
                        style={{ width: 22, height: 22, borderRadius: 6, border: "none", cursor: "pointer", background: (row.label.includes("Fast") ? fastTrack : docReview) ? `linear-gradient(135deg, ${G}, #b8962e)` : "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                      >
                        {(row.label.includes("Fast") ? fastTrack : docReview) ? <Check size={12} color="#08131F" /> : null}
                      </button>
                    )}
                    {row.required && <Lock size={14} color={G} />}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
                        {row.label}
                        {row.required && <span style={{ background: "rgba(212,175,55,0.12)", border: "1px solid rgba(212,175,55,0.25)", color: G, fontSize: 9, padding: "2px 6px", borderRadius: 4, letterSpacing: 1 }}>REQUIRED</span>}
                        {!row.required && <span style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.4)", fontSize: 9, padding: "2px 6px", borderRadius: 4, letterSpacing: 1 }}>OPTIONAL</span>}
                      </div>
                      <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginTop: 2 }}>{row.note}</div>
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: row.required ? "#fff" : (row.label.includes("Fast") ? fastTrack : docReview) ? G : "rgba(255,255,255,0.3)" }}>{row.amount}</div>
                </div>
              ))}
              {/* Total */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 28px", background: `linear-gradient(135deg, rgba(212,175,55,0.10), rgba(212,175,55,0.05))`, borderTop: `1px solid rgba(212,175,55,0.20)` }}>
                <div style={{ fontFamily: "Playfair Display, serif", fontSize: 18, fontWeight: 700 }}>Total</div>
                <div style={{ color: G, fontFamily: "Playfair Display, serif", fontSize: 24, fontWeight: 700 }}>SAR {totalFee}</div>
              </div>
            </div>
          </motion.section>

          {/* ── SECTION 9: AI VISA ASSISTANT ──────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="AI Assistant" title="Ask Anything" sub="Get instant answers about Saudi visa requirements, eligibility, and your application." gold="⭐⭐⭐⭐⭐" />
            <div style={{ ...GLASS, borderRadius: 24, padding: 0, overflow: "hidden" }}>
              {/* Chat header */}
              <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(168,85,247,0.18)", border: "1px solid rgba(168,85,247,0.40)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={18} color="#c084fc" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>UGO AI Visa Assistant</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, color: "#22c55e", fontSize: 11 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", animation: "pulse 2s infinite" }} /> Online — typically replies in seconds
                  </div>
                </div>
              </div>
              {/* Messages */}
              <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14, minHeight: 280, maxHeight: 360, overflowY: "auto" }}>
                {chatMsgs.map((msg, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", flexDirection: msg.from === "user" ? "row-reverse" : "row" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, background: msg.from === "bot" ? "rgba(168,85,247,0.18)" : `rgba(212,175,55,0.18)`, border: msg.from === "bot" ? "1px solid rgba(168,85,247,0.30)" : `1px solid rgba(212,175,55,0.30)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {msg.from === "bot" ? <Bot size={14} color="#c084fc" /> : <User size={14} color={G} />}
                    </div>
                    <div style={{ maxWidth: "75%", padding: "10px 14px", borderRadius: msg.from === "user" ? "12px 4px 12px 12px" : "4px 12px 12px 12px", background: msg.from === "bot" ? "rgba(255,255,255,0.04)" : `rgba(212,175,55,0.10)`, border: msg.from === "bot" ? "1px solid rgba(255,255,255,0.07)" : `1px solid rgba(212,175,55,0.20)`, fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.85)" }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              {/* Suggestions */}
              <div style={{ padding: "0 24px 16px", display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["My passport expires in 5 months.", "I have dual nationality.", "Can children apply?", "Can I enter through Jeddah?"].map(s => (
                  <button key={s} onClick={() => sendChat(s)} style={{ ...GLASS, borderRadius: 16, padding: "6px 12px", fontSize: 12, color: "rgba(255,255,255,0.6)", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)" }}>{s}</button>
                ))}
              </div>
              {/* Input */}
              <div style={{ padding: "0 16px 16px", display: "flex", gap: 10 }}>
                <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat(chatInput)}
                  placeholder="Ask about your visa..."
                  style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.10)", borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 14, outline: "none" }} />
                <button onClick={() => sendChat(chatInput)} style={{ background: `linear-gradient(135deg, ${G}, #b8962e)`, border: "none", borderRadius: 10, width: 44, height: 44, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Send size={16} color="#08131F" />
                </button>
              </div>
            </div>
          </motion.section>

          {/* ── SECTION 10: FAQ ───────────────────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="FAQ" title="Common Questions" sub="Answers to the most frequently asked visa questions." />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {faqs.map((faq, i) => (
                <div key={i} style={{ ...GLASS, borderRadius: 14, overflow: "hidden" }}>
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px", background: "none", border: "none", color: "#fff", cursor: "pointer", textAlign: "left", gap: 16 }}>
                    <span style={{ fontWeight: 600, fontSize: 15, lineHeight: 1.4 }}>{faq.q}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }} style={{ flexShrink: 0 }}>
                      <ChevronDown size={18} color={G} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                        <div style={{ padding: "0 24px 20px", color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.7 }}>{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ── SECTION 11: TRAVEL READINESS ─────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Pre-Departure" title="Travel Readiness" sub="Everything checked before you fly. Tap to mark each item complete." />
            <div style={{ ...GLASS, borderRadius: 20, padding: 32 }}>
              {/* Progress */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{readinessCount}/{ready.length} Complete</span>
                  <span style={{ color: readinessCount === ready.length ? "#22c55e" : G, fontWeight: 700, fontSize: 14 }}>
                    {readinessCount === ready.length ? "✅ Ready to Travel!" : `${ready.length - readinessCount} remaining`}
                  </span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                  <motion.div animate={{ width: `${(readinessCount / ready.length) * 100}%` }} transition={{ duration: 0.5 }} style={{ height: "100%", borderRadius: 3, background: `linear-gradient(90deg, ${G}, #22c55e)` }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
                {readinessItems.map((item, i) => (
                  <div key={item.label} onClick={() => setReady(prev => prev.map((v, j) => j === i ? !v : v))} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 10, cursor: "pointer", background: ready[i] ? "rgba(34,197,94,0.07)" : "rgba(255,255,255,0.03)", border: ready[i] ? "1px solid rgba(34,197,94,0.30)" : "1px solid rgba(255,255,255,0.06)", transition: "all 0.2s" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: ready[i] ? "rgba(34,197,94,0.18)" : "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {ready[i] ? <Check size={15} color="#22c55e" /> : <item.icon size={15} color="rgba(255,255,255,0.3)" />}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: ready[i] ? 600 : 400, color: ready[i] ? "#fff" : "rgba(255,255,255,0.55)", textDecoration: "none" }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* ── SECTION 12: DOWNLOAD CENTER ──────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="Download Center" title="Your Visa Documents" sub="All files in one place — download, share, or print." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
              {[
                { label: "Visa PDF", icon: FileText, color: "#22c55e", ready: true },
                { label: "Invoice", icon: CreditCard, color: G, ready: true },
                { label: "Insurance Policy", icon: Shield, color: "#3b82f6", ready: true },
                { label: "Travel Letter", icon: MessageCircle, color: "#8b5cf6", ready: false },
                { label: "Emergency Numbers", icon: Phone, color: "#ef4444", ready: true },
                { label: "QR Code", icon: Zap, color: G, ready: true },
              ].map(item => (
                <div key={item.label} style={{ ...GLASS, borderRadius: 14, padding: "20px 16px", textAlign: "center", opacity: item.ready ? 1 : 0.45 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${item.color}18`, border: `1px solid ${item.color}33`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                    <item.icon size={20} color={item.color} />
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 12 }}>{item.label}</div>
                  <button disabled={!item.ready} style={{ background: item.ready ? `linear-gradient(135deg, ${G}, #b8962e)` : "rgba(255,255,255,0.05)", border: "none", borderRadius: 8, color: item.ready ? "#08131F" : "rgba(255,255,255,0.3)", fontWeight: 600, fontSize: 12, padding: "8px 14px", cursor: item.ready ? "pointer" : "not-allowed", display: "flex", alignItems: "center", gap: 5, margin: "0 auto" }}>
                    <Download size={12} /> {item.ready ? "Download" : "Pending"}
                  </button>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ── SECTION 13: EMERGENCY ─────────────────────────────────────────── */}
          <motion.section {...reveal} style={{ marginBottom: 80 }}>
            <SectionHeader eyebrow="24/7 Support" title="Emergency Help" sub="We're here around the clock for passport, visa, and airport emergencies." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
              {[
                { icon: "🛂", title: "Lost Passport", desc: "Contact your embassy immediately. Our team will guide you.", color: "#ef4444" },
                { icon: "⏰", title: "Visa Expired", desc: "Overstay support and emergency extensions via Absher.", color: "#f59e0b" },
                { icon: "✈️", title: "Airport Assistance", desc: "Missed flight or immigration issue? Call us from the gate.", color: "#3b82f6" },
                { icon: "🏛️", title: "Embassy Contacts", desc: "Direct contacts for all Saudi embassies worldwide.", color: G },
              ].map(item => (
                <div key={item.title} style={{ ...GLASS, borderRadius: 14, padding: 22 }}>
                  <div style={{ fontSize: 30, marginBottom: 12 }}>{item.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{item.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, lineHeight: 1.5, marginBottom: 14 }}>{item.desc}</div>
                  <button style={{ background: `${item.color}18`, border: `1px solid ${item.color}40`, color: item.color, fontSize: 12, fontWeight: 600, padding: "7px 14px", borderRadius: 8, cursor: "pointer" }}>Get Help</button>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, ...GLASS, borderRadius: 16, padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>24/7 Emergency Visa Hotline</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>Available in Arabic, English, Urdu, and Bahasa</div>
              </div>
              <button style={{ background: `linear-gradient(135deg, ${G}, #b8962e)`, color: "#08131F", fontWeight: 700, fontSize: 15, padding: "12px 28px", borderRadius: 12, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <Phone size={16} /> Call Now
              </button>
            </div>
          </motion.section>

        </div>{/* end left column */}

        {/* ── RIGHT SIDEBAR ────────────────────────────────────────────────── */}
        <div style={{ width: 300, flexShrink: 0, position: "sticky", top: 88 }}>
          <div style={{ ...GLASS, borderRadius: 20, padding: 24, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, ...GLASS_GOLD, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FileText size={16} color={G} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Journey Summary</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>Ref: UGO-2024-8847</div>
              </div>
            </div>
            {[
              { label: "Nationality", val: "🇬🇧 United Kingdom" },
              { label: "Travel Date", val: "14 Aug 2025" },
              { label: "Visa Type", val: "Umrah Visa" },
              { label: "Status", val: "✅ Approved", highlight: true },
              { label: "Package", val: "Premium Umrah" },
              { label: "Flights", val: "LHR → JED → LHR" },
              { label: "Hotel", val: "Fairmont Makkah" },
              { label: "Transfer", val: "VIP Mercedes" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 12 }}>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{item.label}</span>
                <span style={{ color: item.highlight ? "#22c55e" : "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: 600, textAlign: "right", maxWidth: 160 }}>{item.val}</span>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 16, marginTop: 4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>Visa Fee</span>
                <span style={{ fontWeight: 700, color: G, fontSize: 15 }}>SAR {totalFee}</span>
              </div>
              <button style={{ width: "100%", background: `linear-gradient(135deg, ${G}, #b8962e)`, color: "#08131F", fontWeight: 700, fontSize: 14, padding: "14px 0", borderRadius: 12, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Continue Application <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* AI features */}
          <div style={{ ...GLASS, borderRadius: 20, padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Sparkles size={16} color="#c084fc" />
              <span style={{ fontWeight: 700, fontSize: 13, color: "#c084fc" }}>Premium AI Features</span>
            </div>
            {[
              "🔍 Passport OCR scanner",
              "🤖 Face verification",
              "⚠️ Expiry date warnings",
              "📋 Auto-fill forms",
              "🔔 Real-time status alerts",
              "🔒 Secure document vault",
              "📱 Push notifications",
              "👨‍👩‍👧 Group applications",
            ].map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "rgba(255,255,255,0.6)", fontSize: 12 }}>
                <Check size={11} color="#22c55e" /> {f}
              </div>
            ))}
          </div>
        </div>

      </div>{/* end main layout */}
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ eyebrow, title, sub, gold }: { eyebrow: string; title: string; sub: string; gold?: string }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <div style={{ width: 3, height: 20, background: `linear-gradient(180deg, #D4AF37, rgba(212,175,55,0.3))`, borderRadius: 2 }} />
        <span style={{ color: "#D4AF37", fontSize: 11, letterSpacing: 2.5, fontWeight: 600 }}>{eyebrow.toUpperCase()}</span>
        {gold && <span style={{ fontSize: 12 }}>{gold}</span>}
      </div>
      <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 700, marginBottom: 10, lineHeight: 1.15 }}>{title}</h2>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.6, maxWidth: 600 }}>{sub}</p>
    </div>
  );
}
