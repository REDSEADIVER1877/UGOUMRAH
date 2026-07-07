import { useState, useRef, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

/* ─── data ────────────────────────────────────────────────────────── */
const QUICK_REPLIES = [
  "Best time for Umrah",
  "Visa requirements",
  "Hotels near Haram",
  "Umrah packages",
];

const BOT_REPLY =
  "The best time for Umrah is outside Hajj season — Ramadan for spirituality, or Shawwal–Dhul-Qa'dah for quieter, crowd-free pilgrimage. Shall I show available packages?";

/* ─── local images (copied to /public) ───────────────────────────── */
const PHONES_IMG = "/app-phones.png";     // two gold iPhones on black
const ARCH_IMG   = "/arch-lantern.png";   // standalone arch + lantern

/* ─── section ─────────────────────────────────────────────────────── */
export function AppAndConciergeSection() {
  return (
    <section style={{
      background: "#08131F",
      padding: "80px 0 88px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* subtle top glow */}
      <div aria-hidden style={{
        position:"absolute", top:-80, left:"50%", transform:"translateX(-50%)",
        width:800, height:300, borderRadius:"50%", pointerEvents:"none",
        background:"radial-gradient(ellipse, rgba(212,175,55,0.05) 0%, transparent 70%)",
      }}/>

      <div style={{
        maxWidth:1340, margin:"0 auto", padding:"0 28px",
        display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, alignItems:"stretch",
      }}>
        {/* LEFT */}
        <motion.div
          initial={{ opacity:0, x:-28 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, margin:"-60px" }}
          transition={{ duration:0.75, ease:[0.22,1,0.36,1] }}
          style={{ display:"flex" }}
        >
          <AppPromoCard />
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity:0, x:28 }} whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, margin:"-60px" }}
          transition={{ duration:0.75, delay:0.08, ease:[0.22,1,0.36,1] }}
          style={{ display:"flex" }}
        >
          <ConciergeCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Left card: phones (left) + text (right) ─────────────────────── */
function AppPromoCard() {
  return (
    <div style={{
      flex: 1,
      borderRadius: 24,
      overflow: "hidden",
      background: "linear-gradient(140deg, #0e1a2a, #08131F)",
      border: "1px solid rgba(255,255,255,0.07)",
      boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      minHeight: 420,
    }}>
      {/* ── phones photo ── */}
      <div style={{ position:"relative", overflow:"hidden" }}>
        <img
          src={PHONES_IMG}
          alt="UGOUmrah app on iPhone"
          style={{
            width:"100%", height:"100%",
            objectFit:"cover", objectPosition:"center",
            display:"block",
          }}
        />
        {/* right-edge fade into the text panel */}
        <div style={{
          position:"absolute", inset:0,
          background:"linear-gradient(to right, transparent 55%, #0e1a2a 100%)",
        }}/>
      </div>

      {/* ── text + badges ── */}
      <div style={{
        display:"flex", flexDirection:"column", justifyContent:"center",
        padding:"40px 36px 40px 20px", gap:20,
      }}>
        <div>
          <p style={{
            fontSize:10, fontWeight:600, letterSpacing:"0.22em",
            color:"#D4AF37", textTransform:"uppercase", margin:"0 0 14px",
          }}>UGO Umrah App</p>
          <h2 style={{
            fontFamily:"'Playfair Display','Georgia',serif",
            fontSize:"clamp(26px,2.4vw,38px)", fontWeight:700,
            color:"#fff", lineHeight:1.12, margin:"0 0 14px",
          }}>
            Your <span style={{ color:"#D4AF37" }}>Journey,</span><br/>
            In Your <span style={{ color:"#D4AF37" }}>Hands</span>
          </h2>
          <p style={{
            fontSize:13.5, color:"rgba(191,199,213,0.75)",
            lineHeight:1.65, margin:0, maxWidth:260,
          }}>
            The UGOUmrah app makes every step easier, from planning to returning home.
          </p>
        </div>

        {/* store badges */}
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <StoreBadge store="apple"/>
          <StoreBadge store="google"/>
        </div>
      </div>
    </div>
  );
}

/* ─── Store badge ─────────────────────────────────────────────────── */
function StoreBadge({ store }: { store:"apple"|"google" }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        display:"flex", alignItems:"center", gap:10,
        background: hov ? "#1c1c1c" : "#111",
        border:`1px solid ${hov ? "rgba(212,175,55,0.45)" : "rgba(255,255,255,0.13)"}`,
        borderRadius:12, padding:"9px 18px", cursor:"pointer",
        transition:"all 0.2s ease", color:"#fff", width:"fit-content",
        boxShadow: hov ? "0 4px 20px rgba(212,175,55,0.14)" : "none",
      }}
    >
      {store === "apple" ? (
        <svg width="17" height="21" viewBox="0 0 814 1000" fill="white">
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.4-150.3-109.7C54.7 759.5 0 656.7 0 555.6c0-178.3 116.4-272.5 230.8-272.5 59.2 0 108.7 39.2 146.1 39.2 35.7 0 91.7-41.5 159.6-41.5 25.4 0 108.2 2.6 168.7 98.6zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
        </svg>
      ) : (
        <svg width="17" height="19" viewBox="0 0 512 512" fill="none">
          <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l232.6-232.6L47 0zm425.6 225.6l-58.9-33.9-65.7 64.5 65.7 64.5 60.1-34.5c17.4-9.8 17.4-26.8-.2-60.6zm-220.1 23.3L47 491.5l279.9-160.8-74.4-81.8z" fill="white"/>
        </svg>
      )}
      <div style={{ textAlign:"left", lineHeight:1.2 }}>
        <div style={{ fontSize:9, color:"rgba(255,255,255,0.5)", letterSpacing:"0.04em" }}>
          {store === "apple" ? "Download on the" : "Get it on"}
        </div>
        <div style={{ fontSize:13.5, fontWeight:600, color:"#fff" }}>
          {store === "apple" ? "App Store" : "Google Play"}
        </div>
      </div>
    </button>
  );
}

/* ─── Right card: arch background + chat ─────────────────────────── */
function ConciergeCard() {
  type Msg = { role:"assistant"|"user"; text:string };
  const [draft,  setDraft]  = useState("");
  const [msgs,   setMsgs]   = useState<Msg[]>([
    { role:"assistant", text:"Assalamu Alaikum,\nHow can I help you today?" },
  ]);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if (msgs.length > 1 || typing)
      bottomRef.current?.scrollIntoView({ behavior:"smooth", block:"nearest" });
  }, [msgs, typing]);

  function send(text:string) {
    if (!text.trim()) return;
    setMsgs(m => [...m, { role:"user", text }]);
    setDraft("");
    setTyping(true);
    setTimeout(()=>{
      setTyping(false);
      setMsgs(m => [...m, { role:"assistant", text:BOT_REPLY }]);
    }, 1400);
  }

  return (
    <div style={{
      flex:1, borderRadius:24, overflow:"hidden",
      position:"relative", minHeight:420,
      boxShadow:"0 24px 80px rgba(0,0,0,0.5)",
      border:"1px solid rgba(255,255,255,0.07)",
    }}>
      {/* arch/lantern background */}
      <img
        src={ARCH_IMG}
        alt="Golden arch with lantern"
        style={{
          position:"absolute", inset:0,
          width:"100%", height:"100%",
          objectFit:"cover", objectPosition:"center",
        }}
      />
      {/* dark overlay for readability */}
      <div style={{
        position:"absolute", inset:0,
        background:"linear-gradient(135deg, rgba(4,10,20,0.80) 0%, rgba(4,10,20,0.55) 60%, rgba(4,10,20,0.30) 100%)",
      }}/>
      {/* bottom fade */}
      <div style={{
        position:"absolute", bottom:0, left:0, right:0, height:"35%",
        background:"linear-gradient(0deg, rgba(4,10,20,0.75) 0%, transparent 100%)",
      }}/>

      {/* content */}
      <div style={{
        position:"relative", zIndex:5,
        height:"100%", padding:"36px 32px 32px",
        display:"flex", flexDirection:"column", gap:20,
      }}>
        {/* heading */}
        <div>
          <h2 style={{
            fontFamily:"'Playfair Display','Georgia',serif",
            fontSize:"clamp(24px,2.2vw,36px)", fontWeight:700,
            color:"#fff", lineHeight:1.1, margin:"0 0 6px",
          }}>
            AI Concierge
          </h2>
          <p style={{ fontSize:14, color:"#D4AF37", fontWeight:500, margin:0 }}>
            Your personal guide, 24/7
          </p>
        </div>

        {/* chat card */}
        <div style={{
          background:"rgba(6,12,22,0.80)",
          backdropFilter:"blur(18px)",
          border:"1px solid rgba(255,255,255,0.10)",
          borderRadius:18,
          padding:"20px 18px 18px",
          display:"flex", flexDirection:"column", gap:14,
          flex:1,
        }}>
          {/* messages */}
          <div style={{
            flex:1, display:"flex", flexDirection:"column", gap:10,
            overflowY:"auto", scrollbarWidth:"none", maxHeight:140,
          }}>
            {msgs.map((msg, i) => (
              <div key={i} style={{
                maxWidth:"88%",
                alignSelf: msg.role==="user" ? "flex-end" : "flex-start",
                background: msg.role==="user"
                  ? "rgba(212,175,55,0.14)" : "rgba(255,255,255,0.07)",
                border: msg.role==="user"
                  ? "1px solid rgba(212,175,55,0.22)" : "1px solid rgba(255,255,255,0.07)",
                borderRadius: msg.role==="user"
                  ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                padding:"9px 13px", fontSize:12.5, lineHeight:1.55,
                color:"#e8edf3", whiteSpace:"pre-line",
              }}>
                {msg.text}
              </div>
            ))}
            {typing && (
              <div style={{
                alignSelf:"flex-start",
                background:"rgba(255,255,255,0.07)",
                border:"1px solid rgba(255,255,255,0.07)",
                borderRadius:"16px 16px 16px 4px",
                padding:"9px 14px",
                display:"flex", gap:4, alignItems:"center",
              }}>
                {[0,1,2].map(i => (
                  <motion.div key={i}
                    style={{ width:5, height:5, borderRadius:"50%", background:"#D4AF37" }}
                    animate={{ opacity:[0.3,1,0.3], y:[0,-3,0] }}
                    transition={{ repeat:Infinity, duration:1, delay:i*0.18 }}
                  />
                ))}
              </div>
            )}
            <div ref={bottomRef}/>
          </div>

          {/* 2×2 quick-reply chips */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {QUICK_REPLIES.map(label => (
              <QuickChip key={label} label={label} onClick={()=>send(label)}/>
            ))}
          </div>

          {/* input */}
          <form
            onSubmit={(e:FormEvent)=>{ e.preventDefault(); send(draft); }}
            style={{
              display:"flex", alignItems:"center", gap:10,
              background:"rgba(255,255,255,0.06)",
              border:"1px solid rgba(255,255,255,0.10)",
              borderRadius:100, padding:"7px 7px 7px 16px",
            }}
          >
            <input
              value={draft} onChange={e=>setDraft(e.target.value)}
              placeholder="Ask me anything..."
              style={{
                flex:1, background:"none", border:"none", outline:"none",
                fontSize:12.5, color:"#e8edf3",
              }}
            />
            <button type="submit" style={{
              width:32, height:32, borderRadius:"50%", border:"none", cursor:"pointer",
              background:"linear-gradient(135deg,#F3C969,#D4AF37)",
              display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
            }}>
              <Send size={13} color="#08101a"/>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ─── Quick chip ──────────────────────────────────────────────────── */
function QuickChip({ label, onClick }:{ label:string; onClick:()=>void }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        background: hov ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.06)",
        border:`1px solid ${hov ? "rgba(212,175,55,0.40)" : "rgba(255,255,255,0.10)"}`,
        borderRadius:100, padding:"7px 13px", fontSize:11.5,
        color: hov ? "#F3C969" : "rgba(191,199,213,0.85)",
        cursor:"pointer", transition:"all 0.2s ease",
        whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis",
      }}
    >
      {label}
    </button>
  );
}

export default AppAndConciergeSection;
