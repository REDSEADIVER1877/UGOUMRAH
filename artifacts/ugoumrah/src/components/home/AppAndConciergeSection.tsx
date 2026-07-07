import { useState, useRef, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Calendar, Hotel, Package, MapPin, Headphones, ChevronRight } from "lucide-react";

/* ─── data ────────────────────────────────────────────────────────── */
const QUICK_REPLIES = [
  "Best time for Umrah",
  "Visa requirements",
  "Hotels near Haram",
  "Umrah packages",
];

const BOT_REPLY =
  "The best time for Umrah is outside Hajj season — Ramadan for spirituality, or Shawwal–Dhul-Qa'dah for quieter, crowd-free pilgrimage. Shall I show available packages?";

const ARCH_IMG = "/app-concierge.png";
const PHONES_IMG = "/app-phones.png";

/* ─── section ─────────────────────────────────────────────────────── */
export function AppAndConciergeSection() {
  return (
    <section
      style={{
        background: "linear-gradient(180deg,#08131f 0%,#060e18 100%)",
        padding: "80px 0 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ambient glow */}
      <div aria-hidden style={{ position:"absolute",top:-100,left:"50%",transform:"translateX(-50%)",
        width:900,height:400,borderRadius:"50%",pointerEvents:"none",
        background:"radial-gradient(ellipse,rgba(212,175,55,0.05) 0%,transparent 70%)" }} />

      <div style={{ maxWidth:1340, margin:"0 auto", padding:"0 28px",
        display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, alignItems:"stretch" }}>

        {/* LEFT — App Promo */}
        <motion.div
          initial={{ opacity:0, x:-30 }}
          whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, margin:"-60px" }}
          transition={{ duration:0.75, ease:[0.22,1,0.36,1] }}
          style={{ display:"flex" }}
        >
          <AppPromoCard />
        </motion.div>

        {/* RIGHT — AI Concierge */}
        <motion.div
          initial={{ opacity:0, x:30 }}
          whileInView={{ opacity:1, x:0 }}
          viewport={{ once:true, margin:"-60px" }}
          transition={{ duration:0.75, delay:0.1, ease:[0.22,1,0.36,1] }}
          style={{ display:"flex" }}
        >
          <ConciergeCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── App Promo ────────────────────────────────────────────────────── */
function AppPromoCard() {
  return (
    <div style={{
      flex:1,
      borderRadius:28,
      border:"1px solid rgba(255,255,255,0.07)",
      background:"linear-gradient(150deg,rgba(14,26,42,0.98),rgba(8,16,26,0.98))",
      boxShadow:"0 24px 80px rgba(0,0,0,0.45)",
      overflow:"hidden",
      display:"flex",
      flexDirection:"column",
      padding:"44px 44px 0",
      gap:40,
    }}>
      {/* text block */}
      <div>
        <p style={{ fontSize:11, fontWeight:600, letterSpacing:"0.22em", color:"#D4AF37",
          textTransform:"uppercase", margin:"0 0 14px" }}>UGO Umrah App</p>
        <h2 style={{ fontFamily:"'Playfair Display','Georgia',serif", fontSize:"clamp(30px,2.8vw,44px)",
          fontWeight:700, color:"#fff", lineHeight:1.1, letterSpacing:"-0.01em", margin:"0 0 16px" }}>
          Your <span style={{ color:"#D4AF37" }}>Journey,</span><br />
          In Your <span style={{ color:"#D4AF37" }}>Hands</span>
        </h2>
        <p style={{ fontSize:14, color:"rgba(191,199,213,0.8)", lineHeight:1.65, maxWidth:340, margin:0 }}>
          The UGOUmrah app makes every step easier, from planning to returning home.
        </p>
        <div style={{ display:"flex", gap:12, marginTop:28, flexWrap:"wrap" }}>
          <StoreBadge store="apple" />
          <StoreBadge store="google" />
        </div>
      </div>

      {/* phones — use uploaded reference photo */}
      <div style={{ flex:1, position:"relative", marginLeft:-44, marginRight:-44, minHeight:320, overflow:"hidden" }}>
        <img
          src={PHONES_IMG}
          alt="UGOUmrah mobile app screens"
          style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top", display:"block" }}
        />
        {/* top fade so it blends into the card */}
        <div style={{ position:"absolute", top:0, left:0, right:0, height:60,
          background:"linear-gradient(180deg,rgba(14,26,42,0.98) 0%,transparent 100%)" }} />
      </div>
    </div>
  );
}

/* ─── Gold-framed phone ───────────────────────────────────────────── */
function GoldPhone({ screen, shift }: { screen:"home"|"journey"; shift:number }) {
  return (
    <div style={{
      position:"relative",
      width:158,
      flexShrink:0,
      transform:`translateY(${shift}px)`,
    }}>
      {/* outer gold bezel */}
      <div style={{
        borderRadius:36,
        padding:3,
        background:"linear-gradient(145deg,#f3c969 0%,#b8962e 30%,#f3c969 50%,#8a6d1e 70%,#d4af37 100%)",
        boxShadow:"0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,175,55,0.3), inset 0 1px 0 rgba(255,255,255,0.25)",
      }}>
        {/* inner bezel */}
        <div style={{
          borderRadius:33,
          padding:2,
          background:"linear-gradient(145deg,#1a1a1a,#0a0a0a)",
        }}>
          {/* screen */}
          <div style={{
            borderRadius:31,
            overflow:"hidden",
            background:"#040c14",
            height:300,
            position:"relative",
          }}>
            {/* status bar */}
            <div style={{ position:"absolute",top:0,left:0,right:0,zIndex:10,
              display:"flex",justifyContent:"space-between",alignItems:"center",
              padding:"8px 14px 0", fontSize:7, color:"rgba(255,255,255,0.7)", fontWeight:600 }}>
              <span>9:41</span>
              <div style={{ display:"flex",gap:3,alignItems:"center" }}>
                <span>▲▲▲</span><span>WiFi</span><span>🔋</span>
              </div>
            </div>
            {/* notch */}
            <div style={{ position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",
              width:52,height:5,borderRadius:"0 0 6px 6px",background:"#0a1929",zIndex:20 }} />

            {screen === "home" ? <PhoneHomeScreen /> : <PhoneJourneyScreen />}
          </div>
        </div>
      </div>

      {/* phone shadow / glow */}
      <div style={{ position:"absolute",bottom:-12,left:"50%",transform:"translateX(-50%)",
        width:"80%",height:20,borderRadius:"50%",
        background:"radial-gradient(ellipse,rgba(212,175,55,0.25) 0%,transparent 70%)" }} />
    </div>
  );
}

function PhoneHomeScreen() {
  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* hero gradient bg simulating mosque at dusk */}
      <div style={{ flex:1, position:"relative", overflow:"hidden",
        background:"linear-gradient(180deg,#0a1929 0%,#1e1000 50%,#3d2200 80%,#1a0c00 100%)" }}>
        {/* mosque silhouette */}
        <div style={{ position:"absolute",bottom:34,left:0,right:0,height:90,
          background:"linear-gradient(180deg,transparent 0%,rgba(0,0,0,0.6) 100%)" }} />
        <svg viewBox="0 0 158 90" style={{ position:"absolute",bottom:34,width:"100%",fill:"rgba(0,0,0,0.55)" }}>
          <rect x="60" y="10" width="38" height="80"/>
          <ellipse cx="79" cy="10" rx="19" ry="22"/>
          <rect x="30" y="35" width="22" height="55"/>
          <ellipse cx="41" cy="35" rx="11" ry="14"/>
          <rect x="106" y="35" width="22" height="55"/>
          <ellipse cx="117" cy="35" rx="11" ry="14"/>
          <rect x="10" y="50" width="15" height="40"/>
          <rect x="133" y="50" width="15" height="40"/>
        </svg>
        {/* golden light bloom */}
        <div style={{ position:"absolute",bottom:20,left:"50%",transform:"translateX(-50%)",
          width:80,height:40,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(212,175,55,0.35) 0%,transparent 70%)" }} />

        {/* content */}
        <div style={{ position:"relative",zIndex:5,padding:"22px 12px 12px",display:"flex",flexDirection:"column",height:"100%" }}>
          {/* logo */}
          <div style={{ display:"flex",alignItems:"center",gap:4 }}>
            <div style={{ width:16,height:16,borderRadius:4,background:"#D4AF37",
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:8 }}>🕌</div>
            <span style={{ fontSize:9, fontWeight:800, color:"#D4AF37", letterSpacing:0.5 }}>
              UGO<span style={{ color:"#fff" }}>Umrah</span>
            </span>
          </div>
          <div style={{ fontSize:6,color:"rgba(255,255,255,0.35)",marginTop:1,marginLeft:20,letterSpacing:1 }}>
            YOUR JOURNEY, OUR CARE
          </div>
          <div style={{ flex:1 }} />
          <div style={{ marginBottom:8 }}>
            <div style={{ fontFamily:"Georgia,serif",fontSize:13,fontWeight:700,color:"#fff",lineHeight:1.25,marginBottom:6 }}>
              A Journey<br/>That Changes<br/><span style={{ color:"#D4AF37" }}>Everything</span>
            </div>
            <div style={{ fontSize:7,color:"rgba(255,255,255,0.5)",marginBottom:10 }}>
              Spiritual. Seamless. Personalized.
            </div>
            <div style={{ background:"linear-gradient(135deg,#D4AF37,#b8962e)",borderRadius:8,
              padding:"6px 10px",fontSize:8,fontWeight:700,color:"#08101a",textAlign:"center" }}>
              Plan My Journey
            </div>
          </div>
        </div>
      </div>
      {/* bottom nav */}
      <div style={{ height:30,background:"#060f1a",display:"flex",alignItems:"center",
        justifyContent:"space-around",borderTop:"1px solid rgba(255,255,255,0.06)",
        paddingBottom:2 }}>
        {[{icon:"⊞",label:"Home",active:true},{icon:"◎",label:"Explore"},{icon:"🎁",label:"Services"},{icon:"👤",label:"Profile"}].map((item,i) => (
          <div key={i} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:1 }}>
            <span style={{ fontSize:9,opacity:item.active?1:0.3,
              color:item.active?"#D4AF37":"#fff" }}>{item.icon}</span>
            <span style={{ fontSize:5,color:item.active?"#D4AF37":"rgba(255,255,255,0.3)",fontWeight:600 }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhoneJourneyScreen() {
  const menuItems = [
    { icon: Calendar, label:"Travel Plan", sub:"View your itinerary" },
    { icon: Hotel, label:"Hotel Booking", sub:"Manage your stay" },
    { icon: Package, label:"Umrah Services", sub:"Visa, transport, more" },
    { icon: MapPin, label:"Ziyarah Guide", sub:"Holy places & routes" },
    { icon: Headphones, label:"Smart Help", sub:"24/7 Support" },
  ];
  return (
    <div style={{ height:"100%",display:"flex",flexDirection:"column",background:"#070f1a" }}>
      {/* header */}
      <div style={{ padding:"22px 14px 10px",display:"flex",alignItems:"center",justifyContent:"space-between",
        borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display:"flex",alignItems:"center",gap:5 }}>
          <span style={{ fontSize:10,color:"#D4AF37" }}>‹</span>
          <span style={{ fontSize:11,fontWeight:700,color:"#fff" }}>My Journey</span>
        </div>
        <div style={{ display:"flex",flexDirection:"column",gap:2 }}>
          {[0,1,2].map(i=><div key={i} style={{ width:12,height:1.5,borderRadius:1,background:"rgba(255,255,255,0.4)" }} />)}
        </div>
      </div>
      {/* menu items */}
      <div style={{ flex:1,padding:"8px 0",overflowY:"hidden" }}>
        {menuItems.map((item,i) => {
          const Icon = item.icon;
          return (
            <div key={i} style={{ display:"flex",alignItems:"center",gap:10,
              padding:"9px 12px",borderBottom:"1px solid rgba(255,255,255,0.04)" }}>
              <div style={{ width:26,height:26,borderRadius:8,flexShrink:0,
                background:"rgba(212,175,55,0.14)",border:"1px solid rgba(212,175,55,0.20)",
                display:"flex",alignItems:"center",justifyContent:"center" }}>
                <Icon size={11} color="#D4AF37" />
              </div>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontSize:8.5,fontWeight:700,color:"#fff",
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{item.label}</div>
                <div style={{ fontSize:7,color:"rgba(255,255,255,0.4)",
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{item.sub}</div>
              </div>
              <ChevronRight size={9} color="rgba(255,255,255,0.25)" />
            </div>
          );
        })}
      </div>
      {/* bottom nav */}
      <div style={{ height:30,background:"#060f1a",display:"flex",alignItems:"center",
        justifyContent:"space-around",borderTop:"1px solid rgba(255,255,255,0.06)" }}>
        {[{icon:"⊞",label:"Home",active:true},{icon:"◎",label:"Explore"},{icon:"🎁",label:"Services"},{icon:"👤",label:"Profile"}].map((item,i)=>(
          <div key={i} style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:1 }}>
            <span style={{ fontSize:9,opacity:item.active?1:0.3,color:item.active?"#D4AF37":"#fff" }}>{item.icon}</span>
            <span style={{ fontSize:5,color:item.active?"#D4AF37":"rgba(255,255,255,0.3)",fontWeight:600 }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Store badges ────────────────────────────────────────────────── */
function StoreBadge({ store }: { store:"apple"|"google" }) {
  const [hov,setHov] = useState(false);
  return (
    <button onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{
      display:"flex",alignItems:"center",gap:10,
      background:hov?"#1c1c1c":"#111",
      border:`1px solid ${hov?"rgba(212,175,55,0.45)":"rgba(255,255,255,0.14)"}`,
      borderRadius:12,padding:"10px 18px",cursor:"pointer",
      transition:"all 0.2s ease",color:"#fff",
      boxShadow:hov?"0 4px 20px rgba(212,175,55,0.15)":"none",
    }}>
      {store==="apple" ? (
        <svg width="18" height="22" viewBox="0 0 814 1000" fill="white">
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-42.4-150.3-109.7C54.7 759.5 0 656.7 0 555.6c0-178.3 116.4-272.5 230.8-272.5 59.2 0 108.7 39.2 146.1 39.2 35.7 0 91.7-41.5 159.6-41.5 25.4 0 108.2 2.6 168.7 98.6zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
        </svg>
      ) : (
        <svg width="18" height="20" viewBox="0 0 512 512" fill="none">
          <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l232.6-232.6L47 0zm425.6 225.6l-58.9-33.9-65.7 64.5 65.7 64.5 60.1-34.5c17.4-9.8 17.4-26.8-.2-60.6zm-220.1 23.3L47 491.5l279.9-160.8-74.4-81.8z" fill="white"/>
        </svg>
      )}
      <div style={{ textAlign:"left",lineHeight:1.2 }}>
        <div style={{ fontSize:9,color:"rgba(255,255,255,0.55)",letterSpacing:"0.04em" }}>
          {store==="apple"?"Download on the":"Get it on"}
        </div>
        <div style={{ fontSize:14,fontWeight:600,color:"#fff" }}>
          {store==="apple"?"App Store":"Google Play"}
        </div>
      </div>
    </button>
  );
}

/* ─── AI Concierge ────────────────────────────────────────────────── */
function ConciergeCard() {
  type Msg = { role:"assistant"|"user"; text:string };
  const [draft,setDraft]   = useState("");
  const [messages,setMsgs] = useState<Msg[]>([
    { role:"assistant", text:"Assalamu Alaikum,\nHow can I help you today?" },
  ]);
  const [typing,setTyping] = useState(false);
  const bottomRef          = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 1 || typing) {
      bottomRef.current?.scrollIntoView({ behavior:"smooth", block:"nearest" });
    }
  }, [messages, typing]);

  function send(text:string) {
    if (!text.trim()) return;
    setMsgs(m => [...m,{ role:"user",text }]);
    setDraft("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs(m => [...m,{ role:"assistant",text:BOT_REPLY }]);
    }, 1400);
  }

  return (
    <div style={{
      flex:1,
      borderRadius:28,
      overflow:"hidden",
      position:"relative",
      minHeight:500,
      boxShadow:"0 24px 80px rgba(0,0,0,0.5)",
    }}>
      {/* Full background: uploaded reference photo — object-position right shows the arch/lantern half */}
      <img src={ARCH_IMG} alt="Golden arch with lantern"
        style={{ position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"right center" }} />
      {/* dark overlay */}
      <div style={{ position:"absolute",inset:0,
        background:"linear-gradient(135deg,rgba(4,10,20,0.82) 0%,rgba(4,10,20,0.55) 50%,rgba(4,10,20,0.35) 100%)" }} />
      {/* bottom fade */}
      <div style={{ position:"absolute",bottom:0,left:0,right:0,height:"40%",
        background:"linear-gradient(0deg,rgba(4,10,20,0.75) 0%,transparent 100%)" }} />

      {/* content over photo */}
      <div style={{ position:"relative",zIndex:5,height:"100%",padding:"44px 36px 40px",
        display:"flex",flexDirection:"column",gap:24 }}>

        {/* heading */}
        <div>
          <h2 style={{ fontFamily:"'Playfair Display','Georgia',serif",
            fontSize:"clamp(28px,2.6vw,42px)",fontWeight:700,color:"#fff",
            lineHeight:1.1,margin:"0 0 8px" }}>
            AI Concierge
          </h2>
          <p style={{ fontSize:15,color:"#D4AF37",fontWeight:500,margin:0 }}>
            Your personal guide, 24/7
          </p>
        </div>

        {/* chat card — glassmorphism */}
        <div style={{
          background:"rgba(6,12,22,0.78)",
          backdropFilter:"blur(20px)",
          border:"1px solid rgba(255,255,255,0.10)",
          borderRadius:20,
          padding:"22px 20px 20px",
          display:"flex",
          flexDirection:"column",
          gap:14,
          flex:1,
        }}>
          {/* messages */}
          <div style={{ flex:1,display:"flex",flexDirection:"column",gap:10,
            overflowY:"auto",scrollbarWidth:"none",maxHeight:160 }}>
            {messages.map((msg,i) => (
              <div key={i} style={{
                maxWidth:"88%",
                alignSelf: msg.role==="user"?"flex-end":"flex-start",
                background: msg.role==="user"?"rgba(212,175,55,0.14)":"rgba(255,255,255,0.07)",
                border: msg.role==="user"?"1px solid rgba(212,175,55,0.22)":"1px solid rgba(255,255,255,0.07)",
                borderRadius: msg.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",
                padding:"10px 14px",fontSize:13,lineHeight:1.55,
                color:"#e8edf3",whiteSpace:"pre-line",
              }}>{msg.text}</div>
            ))}
            {typing && (
              <div style={{ alignSelf:"flex-start",background:"rgba(255,255,255,0.07)",
                border:"1px solid rgba(255,255,255,0.07)",borderRadius:"16px 16px 16px 4px",
                padding:"10px 16px",display:"flex",gap:4,alignItems:"center" }}>
                {[0,1,2].map(i=>(
                  <motion.div key={i} style={{ width:5,height:5,borderRadius:"50%",background:"#D4AF37" }}
                    animate={{ opacity:[0.3,1,0.3],y:[0,-3,0] }}
                    transition={{ repeat:Infinity,duration:1,delay:i*0.18 }} />
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* quick reply chips — 2×2 grid */}
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
            {QUICK_REPLIES.map(label => (
              <QuickChip key={label} label={label} onClick={() => send(label)} />
            ))}
          </div>

          {/* input */}
          <form onSubmit={(e:FormEvent)=>{e.preventDefault();send(draft);}} style={{
            display:"flex",alignItems:"center",gap:10,
            background:"rgba(255,255,255,0.06)",
            border:"1px solid rgba(255,255,255,0.10)",
            borderRadius:100,padding:"8px 8px 8px 18px",
          }}>
            <input value={draft} onChange={e=>setDraft(e.target.value)}
              placeholder="Ask me anything..."
              style={{ flex:1,background:"none",border:"none",outline:"none",
                fontSize:13,color:"#e8edf3" }} />
            <button type="submit" style={{
              width:34,height:34,borderRadius:"50%",border:"none",cursor:"pointer",
              background:"linear-gradient(135deg,#F3C969,#D4AF37)",
              display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
            }}>
              <Send size={14} color="#08101a" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ─── Quick chip ──────────────────────────────────────────────────── */
function QuickChip({ label,onClick }: { label:string; onClick:()=>void }) {
  const [hov,setHov] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{
      background:hov?"rgba(212,175,55,0.12)":"rgba(255,255,255,0.06)",
      border:`1px solid ${hov?"rgba(212,175,55,0.40)":"rgba(255,255,255,0.10)"}`,
      borderRadius:100,padding:"8px 14px",fontSize:12,
      color:hov?"#F3C969":"rgba(191,199,213,0.9)",
      cursor:"pointer",transition:"all 0.2s ease",
      whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",
    }}>{label}</button>
  );
}

export default AppAndConciergeSection;
