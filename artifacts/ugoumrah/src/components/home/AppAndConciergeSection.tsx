import { useState, useRef, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

const QUICK_REPLIES = [
  "Best time for Umrah",
  "Visa requirements",
  "Hotels near Haram",
  "Umrah packages",
];
const BOT_REPLY =
  "The best time for Umrah is outside Hajj season — Ramadan for spirituality, or Shawwal–Dhul-Qa'dah for a quieter pilgrimage. Shall I show available packages?";

const PHONES_IMG = "/app-phones.png";
const ARCH_IMG   = "/arch-lantern.png";

/* ─── section wrapper ─────────────────────────────────────────────── */
export function AppAndConciergeSection() {
  return (
    <section style={{ background:"#08131F", padding:"80px 0 88px" }}>
      <div style={{
        maxWidth:1600, margin:"0 auto", padding:"0 20px",
        display:"grid", gridTemplateColumns:"1fr 1fr", gap:20,
        alignItems:"stretch",
      }}>
        <motion.div
          initial={{ opacity:0, x:-32 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, margin:"-60px" }}
          transition={{ duration:0.7, ease:[0.22,1,0.36,1] }}
          style={{ display:"flex" }}
        >
          <AppPromoCard />
        </motion.div>

        <motion.div
          initial={{ opacity:0, x:32 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, margin:"-60px" }}
          transition={{ duration:0.7, delay:0.1, ease:[0.22,1,0.36,1] }}
          style={{ display:"flex" }}
        >
          <ConciergeCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════
   LEFT CARD — phones fill left half, text on right
   ════════════════════════════════════════════════════════════════════ */
function AppPromoCard() {
  return (
    <div style={{
      flex:1, borderRadius:20, overflow:"hidden",
      background:"#0c1622",
      border:"1px solid rgba(255,255,255,0.06)",
      boxShadow:"0 20px 60px rgba(0,0,0,0.5)",
      display:"grid",
      gridTemplateColumns:"55% 45%",
      minHeight:460,
    }}>
      {/* ── phone image — all-edge fades so phones dissolve into the card ── */}
      <div style={{ position:"relative", overflow:"hidden", background:"#0c1622" }}>
        <img
          src={PHONES_IMG}
          alt="UGOUmrah app screens"
          style={{
            position:"absolute", inset:0,
            width:"100%", height:"100%",
            objectFit:"contain",
            objectPosition:"center center",
          }}
        />
        {/* top fade */}
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"35%",
          background:"linear-gradient(to bottom, #0c1622 0%, transparent 100%)" }}/>
        {/* bottom fade */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"35%",
          background:"linear-gradient(to top, #0c1622 0%, transparent 100%)" }}/>
        {/* left fade */}
        <div style={{ position:"absolute", top:0, bottom:0, left:0, width:"25%",
          background:"linear-gradient(to right, #0c1622 0%, transparent 100%)" }}/>
        {/* right fade — blends into text panel */}
        <div style={{ position:"absolute", top:0, bottom:0, right:0, width:"40%",
          background:"linear-gradient(to left, #0c1622 0%, transparent 100%)" }}/>
      </div>

      {/* ── text + badges ── */}
      <div style={{
        display:"flex", flexDirection:"column", justifyContent:"center",
        padding:"44px 32px 44px 4px", gap:20,
      }}>
        <div>
          <p style={{
            fontSize:10.5, fontWeight:700, letterSpacing:"0.2em",
            color:"#D4AF37", textTransform:"uppercase", margin:"0 0 14px",
          }}>UGO Umrah App</p>

          <h2 style={{
            fontFamily:"'Playfair Display','Georgia',serif",
            fontSize:"clamp(28px,2.5vw,40px)", fontWeight:700,
            color:"#fff", lineHeight:1.08, margin:"0 0 16px",
          }}>
            Your <span style={{ color:"#D4AF37" }}>Journey,</span><br/>
            In Your <span style={{ color:"#D4AF37" }}>Hands</span>
          </h2>

          <p style={{
            fontSize:13.5, color:"rgba(185,195,210,0.72)",
            lineHeight:1.65, margin:0,
          }}>
            The UGOUmrah app makes every step easier,<br/>
            from planning to returning home.
          </p>
        </div>

        {/* full-width store badges */}
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <StoreBadge store="apple"/>
          <StoreBadge store="google"/>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════
   RIGHT CARD — dark AI panel left (60%) + arch photo right (40%)
   ════════════════════════════════════════════════════════════════════ */
function ConciergeCard() {
  type Msg = { role:"assistant"|"user"; text:string };
  const [draft,  setDraft]  = useState("");
  const [msgs,   setMsgs]   = useState<Msg[]>([
    { role:"assistant", text:"Assalamu Alaikum,\nHow can I help you today?" },
  ]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if (msgs.length > 1 || typing)
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior:"smooth" });
  }, [msgs, typing]);

  function send(text:string) {
    if (!text.trim()) return;
    setMsgs(m=>[...m,{ role:"user", text }]);
    setDraft("");
    setTyping(true);
    setTimeout(()=>{
      setTyping(false);
      setMsgs(m=>[...m,{ role:"assistant", text:BOT_REPLY }]);
    }, 1400);
  }

  return (
    <div style={{
      flex:1, borderRadius:20, overflow:"hidden",
      display:"grid", gridTemplateColumns:"60% 40%",
      border:"1px solid rgba(255,255,255,0.06)",
      boxShadow:"0 20px 60px rgba(0,0,0,0.5)",
      minHeight:460,
    }}>
      {/* ── left: dark panel ── */}
      <div style={{
        background:"#0c1622",
        padding:"36px 28px 32px",
        display:"flex", flexDirection:"column", gap:18,
      }}>
        <div>
          <h2 style={{
            fontFamily:"'Playfair Display','Georgia',serif",
            fontSize:"clamp(26px,2.4vw,38px)", fontWeight:700,
            color:"#fff", lineHeight:1.08, margin:"0 0 6px",
          }}>AI Concierge</h2>
          <p style={{ fontSize:13.5, color:"#D4AF37", fontWeight:500, margin:0 }}>
            Your personal guide, 24/7
          </p>
        </div>

        {/* chat container */}
        <div style={{
          flex:1, background:"rgba(255,255,255,0.035)",
          border:"1px solid rgba(255,255,255,0.08)",
          borderRadius:14,
          padding:"16px 14px 14px",
          display:"flex", flexDirection:"column", gap:10,
        }}>
          {/* message scroll area */}
          <div
            ref={scrollRef}
            style={{
              flex:1, display:"flex", flexDirection:"column", gap:8,
              overflowY:"auto", scrollbarWidth:"none", maxHeight:108,
            }}
          >
            {msgs.map((msg,i)=>(
              <div key={i} style={{
                maxWidth:"90%",
                alignSelf: msg.role==="user" ? "flex-end" : "flex-start",
                background: msg.role==="user"
                  ? "rgba(212,175,55,0.13)" : "rgba(255,255,255,0.07)",
                border: `1px solid ${msg.role==="user"
                  ? "rgba(212,175,55,0.18)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: msg.role==="user"
                  ? "14px 14px 3px 14px" : "14px 14px 14px 3px",
                padding:"9px 13px", fontSize:12.5, lineHeight:1.55,
                color:"#dde4ef", whiteSpace:"pre-line",
              }}>{msg.text}</div>
            ))}
            {typing && (
              <div style={{
                alignSelf:"flex-start",
                background:"rgba(255,255,255,0.07)",
                border:"1px solid rgba(255,255,255,0.07)",
                borderRadius:"14px 14px 14px 3px",
                padding:"9px 14px",
                display:"flex", gap:5, alignItems:"center",
              }}>
                {[0,1,2].map(i=>(
                  <motion.div key={i}
                    style={{ width:5,height:5,borderRadius:"50%",background:"#D4AF37" }}
                    animate={{ opacity:[0.3,1,0.3],y:[0,-3,0] }}
                    transition={{ repeat:Infinity,duration:1,delay:i*0.18 }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 2×2 quick chips */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:7 }}>
            {QUICK_REPLIES.map(label=>(
              <QuickChip key={label} label={label} onClick={()=>send(label)}/>
            ))}
          </div>

          {/* input row */}
          <form
            onSubmit={(e:FormEvent)=>{ e.preventDefault(); send(draft); }}
            style={{
              display:"flex", alignItems:"center", gap:8,
              background:"rgba(255,255,255,0.05)",
              border:"1px solid rgba(255,255,255,0.09)",
              borderRadius:100, padding:"8px 8px 8px 16px",
            }}
          >
            <input
              value={draft} onChange={e=>setDraft(e.target.value)}
              placeholder="Ask me anything..."
              style={{
                flex:1, background:"none", border:"none", outline:"none",
                fontSize:12.5, color:"#e0e8f4",
              }}
            />
            <button type="submit" style={{
              width:32,height:32,borderRadius:"50%",border:"none",cursor:"pointer",
              background:"linear-gradient(135deg,#F3C969,#D4AF37)",
              display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
            }}>
              <Send size={13} color="#06100c"/>
            </button>
          </form>
        </div>
      </div>

      {/* ── right: arch/lantern photo — all-edge fades ── */}
      <div style={{ position:"relative", overflow:"hidden" }}>
        <img
          src={ARCH_IMG}
          alt="Arch with lantern"
          style={{
            position:"absolute", inset:0,
            width:"100%", height:"100%",
            objectFit:"cover",
            objectPosition:"65% center",
          }}
        />
        {/* top fade */}
        <div style={{ position:"absolute", top:0, left:0, right:0, height:"35%",
          background:"linear-gradient(to bottom, #0c1622 0%, transparent 100%)" }}/>
        {/* bottom fade */}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"35%",
          background:"linear-gradient(to top, #0c1622 0%, transparent 100%)" }}/>
        {/* left-edge blend into dark panel */}
        <div style={{ position:"absolute", top:0, bottom:0, left:0, width:"45%",
          background:"linear-gradient(to right, #0c1622 0%, transparent 100%)" }}/>
        {/* right fade */}
        <div style={{ position:"absolute", top:0, bottom:0, right:0, width:"20%",
          background:"linear-gradient(to left, #0c1622 0%, transparent 100%)" }}/>
      </div>
    </div>
  );
}

/* ─── Store badge (full-width) ────────────────────────────────────── */
function StoreBadge({ store }:{ store:"apple"|"google" }) {
  const [hov,setHov] = useState(false);
  return (
    <button
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        display:"flex", alignItems:"center", gap:11,
        width:"100%",
        background: hov ? "#1a1a1a" : "#0e0e0e",
        border:`1px solid ${hov ? "rgba(212,175,55,0.4)" : "rgba(255,255,255,0.12)"}`,
        borderRadius:12, padding:"11px 18px",
        cursor:"pointer", transition:"all 0.2s ease",
        boxShadow: hov ? "0 4px 18px rgba(212,175,55,0.14)" : "none",
      }}
    >
      {store==="apple" ? (
        <svg width="18" height="22" viewBox="0 0 814 1000" fill="white" style={{ flexShrink:0 }}>
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.4-150.3-109.7C54.7 759.5 0 656.7 0 555.6c0-178.3 116.4-272.5 230.8-272.5 59.2 0 108.7 39.2 146.1 39.2 35.7 0 91.7-41.5 159.6-41.5 25.4 0 108.2 2.6 168.7 98.6zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
        </svg>
      ) : (
        <svg width="18" height="20" viewBox="0 0 512 512" fill="none" style={{ flexShrink:0 }}>
          <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l232.6-232.6L47 0zm425.6 225.6l-58.9-33.9-65.7 64.5 65.7 64.5 60.1-34.5c17.4-9.8 17.4-26.8-.2-60.6zm-220.1 23.3L47 491.5l279.9-160.8-74.4-81.8z" fill="white"/>
        </svg>
      )}
      <div style={{ textAlign:"left", lineHeight:1.25 }}>
        <div style={{ fontSize:9.5, color:"rgba(255,255,255,0.45)", letterSpacing:"0.03em" }}>
          {store==="apple" ? "Download on the" : "Get it on"}
        </div>
        <div style={{ fontSize:15, fontWeight:600, color:"#fff" }}>
          {store==="apple" ? "App Store" : "Google Play"}
        </div>
      </div>
    </button>
  );
}

/* ─── Quick chip ──────────────────────────────────────────────────── */
function QuickChip({ label, onClick }:{ label:string; onClick:()=>void }) {
  const [hov,setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        background: hov ? "rgba(212,175,55,0.10)" : "rgba(255,255,255,0.055)",
        border:`1px solid ${hov ? "rgba(212,175,55,0.32)" : "rgba(255,255,255,0.10)"}`,
        borderRadius:100, padding:"7px 12px", fontSize:11.5,
        color: hov ? "#F3C969" : "rgba(185,197,215,0.85)",
        cursor:"pointer", transition:"all 0.2s ease",
        whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis",
        textAlign:"center",
      }}
    >{label}</button>
  );
}

export default AppAndConciergeSection;
