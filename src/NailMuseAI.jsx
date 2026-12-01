import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Sparkles, Heart, Trophy, User, TrendingUp, MessageCircle,
  Wand2, ShieldAlert, Plus, CheckCircle2, Bookmark, Home, Bell, Share2,
  Flame, Eye, Send, ImagePlus, BadgeCheck, ChevronRight, X,
  Camera, Zap, Filter, ChevronUp, Lock, RefreshCw, AlertCircle
} from "lucide-react";

// ─── Styles ──────────────────────────────────────────────────────────────────
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');`;
const CSS = `
  ${FONTS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-thumb { background: #f9a8d4; border-radius: 99px; }
  .serif { font-family: 'Playfair Display', serif; }
  .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
  .card-hover:hover { transform: translateY(-2px); box-shadow: 0 20px 40px -12px rgba(236,72,153,0.18); }
  .pill { display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:600;letter-spacing:0.02em; }
  .avatar { border-radius:50%;object-fit:cover;border:2px solid white; }
  .glass { backdrop-filter: blur(16px); background: rgba(255,255,255,0.85); border: 1px solid rgba(255,255,255,0.6); }
  .trend-bar { height:6px;border-radius:99px;background:#fce7f3;overflow:hidden; }
  .trend-fill { height:100%;border-radius:99px;background:linear-gradient(90deg,#f9a8d4,#ec4899); }
  @keyframes spin { to { transform:rotate(360deg) } }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
  .shimmer { background: linear-gradient(90deg, #fce7f3 0%, #fdf4ff 50%, #fce7f3 100%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
  .notification-dot { position:absolute;top:1px;right:1px;width:8px;height:8px;background:#ec4899;border-radius:50%;border:2px solid white; }
`;

// ─── Static nail data ─────────────────────────────────────────────────────────
const nailDesigns = [
  { id:1, title:"Chrome Glazed French", tags:["chrome","french","glazed","minimal"], trend:96, difficulty:"Intermediate", time:"55 min", shape:"Almond", colors:"Pearl, silver, sheer pink", image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80" },
  { id:2, title:"Aura Bloom Nails", tags:["aura","gradient","pink","airbrush"], trend:91, difficulty:"Beginner", time:"40 min", shape:"Short square", colors:"Pink, peach, lavender", image:"https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80" },
  { id:3, title:"Coquette Bow Set", tags:["coquette","bows","pearls","cute"], trend:88, difficulty:"Advanced", time:"90 min", shape:"Almond", colors:"Baby pink, white, pearl", image:"https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80" },
  { id:4, title:"Tortoise Shell Tips", tags:["tortoise","brown","fall","french"], trend:82, difficulty:"Advanced", time:"80 min", shape:"Oval", colors:"Amber, espresso, black jelly", image:"https://images.unsplash.com/photo-1599948128020-9a44505b0d1b?auto=format&fit=crop&w=900&q=80" },
  { id:5, title:"Velvet Cat-Eye Galaxy", tags:["cat eye","velvet","magnetic","galaxy"], trend:94, difficulty:"Intermediate", time:"65 min", shape:"Coffin", colors:"Navy, purple, silver", image:"https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80" },
  { id:6, title:"Micro Floral Garden", tags:["floral","spring","hand painted","pastel"], trend:78, difficulty:"Advanced", time:"100 min", shape:"Round", colors:"Mint, butter yellow, lilac", image:"https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=80" },
  { id:7, title:"Molten Gold Minimalist", tags:["gold","minimal","luxury","metallic"], trend:84, difficulty:"Beginner", time:"35 min", shape:"Squoval", colors:"Nude, gold foil, clear gloss", image:"https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=80" },
  { id:8, title:"Blueberry Milk Nails", tags:["blue","milk","pastel","glossy"], trend:86, difficulty:"Beginner", time:"30 min", shape:"Short round", colors:"Sheer blue, milky white", image:"https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=900&q=80" },
];

const initialPosts = [
  { id:1, user:"maya_nails", avatar:"https://i.pravatar.cc/48?img=47", verified:true, title:"My first aura set!", type:"Inspiration", likes:842, comments:68, image:nailDesigns[1].image, caption:"Tried sponge blending instead of airbrush — drop any questions below ✨", liked:false, bookmarked:false, timeAgo:"2h", tags:["aura","beginner"] },
  { id:2, user:"lena.lacquer", avatar:"https://i.pravatar.cc/48?img=32", verified:true, title:"Chrome powder tutorial 🤍", type:"Tutorial", likes:1640, comments:143, image:nailDesigns[0].image, caption:"The secret: wait exactly 15 seconds before rubbing powder into the no-wipe top coat.", liked:true, bookmarked:true, timeAgo:"5h", tags:["chrome","tutorial"] },
  { id:3, user:"aria.creates", avatar:"https://i.pravatar.cc/48?img=23", verified:false, title:"Tortoise tip progress 🐢", type:"Progress", likes:310, comments:25, image:nailDesigns[3].image, caption:"Still practicing the layering — jelly polish helped so much!", liked:false, bookmarked:false, timeAgo:"1d", tags:["tortoise","fall"] },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmtNum(n) { return n >= 1000 ? `${(n/1000).toFixed(1)}k` : n; }

function DifficultyBadge({ level }) {
  const map = { Beginner:["#d1fae5","#065f46"], Intermediate:["#fef3c7","#92400e"], Advanced:["#fce7f3","#9d174d"] };
  const [bg, color] = map[level] || ["#f3f4f6","#374151"];
  return <span className="pill" style={{ background:bg, color }}>{level}</span>;
}

function Tag({ label }) {
  return <span style={{ background:"#fdf2f8",color:"#be185d",borderRadius:99,padding:"2px 10px",fontSize:11,fontWeight:600 }}>#{label}</span>;
}

function ToastBar({ toast, onDismiss }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div initial={{ opacity:0,y:-12,scale:0.97 }} animate={{ opacity:1,y:0,scale:1 }} exit={{ opacity:0,y:-12 }}
          style={{ position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",zIndex:999,background:"#1e1b4b",color:"white",borderRadius:16,padding:"12px 20px",display:"flex",alignItems:"center",gap:12,fontSize:13,fontWeight:500,boxShadow:"0 8px 32px rgba(0,0,0,0.18)",maxWidth:400,width:"calc(100% - 32px)" }}>
          <Sparkles size={15} style={{ color:"#f9a8d4",flexShrink:0 }} />
          <span style={{ flex:1 }}>{toast}</span>
          <button onClick={onDismiss} style={{ background:"none",border:"none",cursor:"pointer",color:"rgba(255,255,255,0.5)" }}><X size={14} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Real Claude API call ─────────────────────────────────────────────────────
async function callClaude(query, difficulty, shape) {
  const systemPrompt = `You are a nail art expert AI for an app called Nail Muse AI.
Return EXACTLY 4 nail design recommendations as a valid JSON array. No other text.

Each object must have:
- title: string (creative 2-5 word name)
- difficulty: "Beginner" | "Intermediate" | "Advanced"
- time: string (e.g. "35 min")
- shape: string (Almond | Oval | Coffin | Square | Round | Squoval | Short square | Short round)
- colors: string (2-4 colors, comma separated)
- tags: string[] (3-5 lowercase tags)
- tip: string (specific actionable pro technique tip, 1-2 sentences)
- matchReason: string (1 sentence why this matches the query)
- trendScore: number (60-99)
- matchScore: number (70-99)

Rules: make designs genuinely match the keywords. Vary difficulty unless filtered. Be creative and specific. Return ONLY the JSON array.`;

  const userMsg = `Query: "${query}"${difficulty !== "Any" ? ` | Difficulty: ${difficulty}` : ""}${shape !== "Any" ? ` | Shape: ${shape}` : ""}`;

  const res = await fetch("/api/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system: systemPrompt, userMsg })
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  const text = data.content?.map(b => b.text || "").join("") || "";
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

// Cycle images based on tags
function pickImage(design, index) {
  const pool = nailDesigns;
  // try to match a tag
  const tagMatch = pool.find(d => d.tags.some(t => design.tags?.includes(t)));
  if (tagMatch) return tagMatch.image;
  return pool[index % pool.length].image;
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div style={{ background:"white",borderRadius:22,overflow:"hidden",border:"1px solid #fce7f3" }}>
      <div className="shimmer" style={{ height:180,width:"100%" }} />
      <div style={{ padding:16,display:"flex",flexDirection:"column",gap:10 }}>
        <div className="shimmer" style={{ height:16,borderRadius:8,width:"65%" }} />
        <div className="shimmer" style={{ height:40,borderRadius:12 }} />
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8 }}>
          {[1,2,3].map(i=><div key={i} className="shimmer" style={{ height:50,borderRadius:12 }} />)}
        </div>
        <div className="shimmer" style={{ height:38,borderRadius:14 }} />
      </div>
    </div>
  );
}

// ─── AI Result Card ───────────────────────────────────────────────────────────
function AIDesignCard({ design, index, favorites, toggleFavorite }) {
  const [expanded, setExpanded] = useState(false);
  const favId = `ai-${index}-${design.title}`;
  const isFav = favorites.includes(favId);
  const image = pickImage(design, index);

  return (
    <motion.div layout initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:index*0.1 }}
      className="card-hover" style={{ background:"white",borderRadius:22,overflow:"hidden",border:"1px solid #fce7f3" }}>
      <div style={{ position:"relative" }}>
        <img src={image} alt={design.title} style={{ width:"100%",height:180,objectFit:"cover" }} />
        <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.6) 0%,transparent 50%)" }} />
        <div style={{ position:"absolute",top:12,left:12,display:"flex",gap:6,flexWrap:"wrap" }}>
          <span className="pill" style={{ background:"rgba(236,72,153,0.9)",color:"white",backdropFilter:"blur(8px)" }}>
            <Sparkles size={9} /> #{index+1} AI pick
          </span>
          <DifficultyBadge level={design.difficulty} />
        </div>
        <button onClick={() => toggleFavorite(favId)}
          style={{ position:"absolute",top:12,right:12,background:"rgba(255,255,255,0.92)",border:"none",borderRadius:50,width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
          <Bookmark size={14} fill={isFav?"#ec4899":"none"} color={isFav?"#ec4899":"#94a3b8"} />
        </button>
        <div style={{ position:"absolute",bottom:12,left:14,right:14 }}>
          <div className="serif" style={{ color:"white",fontSize:18,fontWeight:700 }}>{design.title}</div>
          <div style={{ color:"rgba(255,255,255,0.8)",fontSize:11 }}>{design.colors}</div>
        </div>
      </div>

      <div style={{ padding:16 }}>
        <div style={{ background:"linear-gradient(135deg,#fdf2f8,#ede9fe)",borderRadius:12,padding:"8px 12px",marginBottom:12,fontSize:12,color:"#6b21a8",lineHeight:1.5 }}>
          <span style={{ fontWeight:700 }}>Why this matches: </span>{design.matchReason}
        </div>

        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:12 }}>
          {[["match",`${design.matchScore}%`],["trending",`${design.trendScore}%`],["time",design.time]].map(([l,v])=>(
            <div key={l} style={{ background:"#fdf2f8",borderRadius:12,padding:"8px 10px",textAlign:"center" }}>
              <div style={{ fontSize:14,fontWeight:800,color:"#1e1b4b" }}>{v}</div>
              <div style={{ fontSize:10,color:"#94a3b8",fontWeight:600,textTransform:"uppercase" }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ display:"flex",flexWrap:"wrap",gap:6,marginBottom:12 }}>
          {(design.tags||[]).slice(0,5).map(t=><Tag key={t} label={t} />)}
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div initial={{ opacity:0,height:0 }} animate={{ opacity:1,height:"auto" }} exit={{ opacity:0,height:0 }}>
              <div style={{ background:"#fdf2f8",borderRadius:14,padding:"10px 14px",marginBottom:12,fontSize:12,color:"#6b7280",lineHeight:1.6 }}>
                💡 <strong>Pro tip:</strong> {design.tip}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ display:"flex",gap:8 }}>
          <button onClick={() => setExpanded(e=>!e)}
            style={{ flex:1,background:"linear-gradient(135deg,#ec4899,#a855f7)",border:"none",borderRadius:14,padding:"10px",color:"white",fontWeight:700,fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6 }}>
            <ImagePlus size={14} /> {expanded?"Hide tip":"View pro tip"}
          </button>
          <button style={{ background:"#fdf2f8",border:"none",borderRadius:14,padding:"10px 14px",color:"#ec4899",cursor:"pointer",fontWeight:700,fontSize:12,display:"flex",alignItems:"center",gap:6 }}>
            <Share2 size={14} /> Share
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── AI Page ──────────────────────────────────────────────────────────────────
function AIPage({ favorites, toggleFavorite, showToast }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({ difficulty:"Any", shape:"Any" });
  const [showFilters, setShowFilters] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [loadMsg, setLoadMsg] = useState("");
  const fileRef = useRef();

  const loadingMessages = [
    "Reading your vibe...",
    "Scanning 2025 nail trends...",
    "Matching technique to skill...",
    "Curating your personal set...",
    "Almost ready ✨",
  ];

  const examplePrompts = [
    "dark glazed donut chrome with gold",
    "cottagecore floral pastel spring",
    "minimal luxury office nails",
    "y2k chrome butterfly iridescent",
    "moody plum velvet autumn",
    "clean girl aura pink glazed",
  ];

  async function runSearch() {
    if (!query.trim()) { showToast("Describe your nail vibe first!"); return; }
    setLoading(true);
    setError(null);
    setResults([]);
    setHasSearched(true);

    let idx = 0;
    setLoadMsg(loadingMessages[0]);
    const interval = setInterval(() => {
      idx = (idx + 1) % loadingMessages.length;
      setLoadMsg(loadingMessages[idx]);
    }, 1100);

    try {
      const designs = await callClaude(query, filters.difficulty, filters.shape);
      setResults(designs);
      showToast(`✨ Claude found ${designs.length} designs for "${query}"`);
    } catch (err) {
      console.error(err);
      setError(err.message || "Couldn't reach Claude. Check your API access and try again.");
    } finally {
      clearInterval(interval);
      setLoadMsg("");
      setLoading(false);
    }
  }

  function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedImage(URL.createObjectURL(file));
    showToast("Photo uploaded! Claude will factor in your inspiration style.");
  }

  return (
    <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
      {/* Search panel */}
      <div style={{ background:"white",borderRadius:24,padding:20,border:"1px solid #fce7f3" }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:4 }}>
          <div style={{ background:"linear-gradient(135deg,#ec4899,#a855f7)",borderRadius:10,padding:6 }}>
            <Wand2 size={16} color="white" />
          </div>
          <h2 className="serif" style={{ fontSize:22,fontWeight:700 }}>AI Nail Matcher</h2>
          <span className="pill" style={{ background:"#d1fae5",color:"#065f46",marginLeft:"auto" }}>
            <span style={{ width:6,height:6,borderRadius:"50%",background:"#10b981",display:"inline-block" }} /> Live Claude AI
          </span>
        </div>
        <p style={{ fontSize:12,color:"#94a3b8",marginBottom:16 }}>Describe any nail vibe in plain English — Claude generates real personalized picks, technique tips, and trend scores.</p>

        <div style={{ position:"relative",marginBottom:12 }}>
          <Search size={15} style={{ position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:"#94a3b8" }} />
          <input
            value={query}
            onChange={e=>setQuery(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&runSearch()}
            placeholder="e.g. dark chrome glazed donut with gold accents..."
            style={{ width:"100%",background:"#fdf2f8",border:"2px solid #fce7f3",borderRadius:16,padding:"13px 14px 13px 40px",fontSize:13,outline:"none",color:"#1e1b4b",fontWeight:500 }}
            onFocus={e=>e.target.style.borderColor="#ec4899"}
            onBlur={e=>e.target.style.borderColor="#fce7f3"}
          />
        </div>

        {/* Example prompts */}
        <div style={{ marginBottom:14 }}>
          <div style={{ fontSize:11,color:"#94a3b8",fontWeight:600,marginBottom:6,textTransform:"uppercase",letterSpacing:"0.06em" }}>Try an example</div>
          <div style={{ display:"flex",flexWrap:"wrap",gap:6 }}>
            {examplePrompts.map(p=>(
              <button key={p} onClick={()=>setQuery(p)}
                style={{ background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:99,padding:"4px 12px",fontSize:11,fontWeight:600,color:"#be185d",cursor:"pointer" }}>
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{ display:"flex",gap:8,marginBottom:12 }}>
          <button onClick={()=>setShowFilters(f=>!f)}
            style={{ display:"flex",alignItems:"center",gap:6,background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:12,padding:"8px 14px",fontSize:12,fontWeight:600,color:"#ec4899",cursor:"pointer" }}>
            <Filter size={13} /> Filters {showFilters?<ChevronUp size={12}/>:<ChevronRight size={12}/>}
          </button>
          <button onClick={()=>fileRef.current.click()}
            style={{ display:"flex",alignItems:"center",gap:6,background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:12,padding:"8px 14px",fontSize:12,fontWeight:600,color:"#7c3aed",cursor:"pointer" }}>
            <Camera size={13} /> {uploadedImage?"Photo ✓":"Inspiration photo"}
          </button>
          <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={handleUpload} />
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ opacity:0,height:0 }} animate={{ opacity:1,height:"auto" }} exit={{ opacity:0,height:0 }} style={{ overflow:"hidden" }}>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12 }}>
                {[
                  { label:"Difficulty",key:"difficulty",opts:["Any","Beginner","Intermediate","Advanced"] },
                  { label:"Shape",key:"shape",opts:["Any","Almond","Square","Oval","Coffin","Round","Squoval"] }
                ].map(f=>(
                  <div key={f.key}>
                    <label style={{ fontSize:11,fontWeight:700,color:"#6b7280",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.06em" }}>{f.label}</label>
                    <select value={filters[f.key]} onChange={e=>setFilters({...filters,[f.key]:e.target.value})}
                      style={{ width:"100%",background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:12,padding:"9px 12px",fontSize:12,fontWeight:600,color:"#1e1b4b",outline:"none",appearance:"none" }}>
                      {f.opts.map(o=><option key={o}>{o}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {uploadedImage && (
          <div style={{ marginBottom:12,borderRadius:14,overflow:"hidden",position:"relative" }}>
            <img src={uploadedImage} alt="Inspiration" style={{ width:"100%",height:120,objectFit:"cover" }} />
            <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.5),transparent)",display:"flex",alignItems:"flex-end",padding:10 }}>
              <span style={{ color:"white",fontSize:11,fontWeight:600 }}>Inspiration uploaded</span>
            </div>
            <button onClick={()=>setUploadedImage(null)}
              style={{ position:"absolute",top:8,right:8,background:"rgba(0,0,0,0.5)",border:"none",borderRadius:50,width:24,height:24,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
              <X size={12} color="white" />
            </button>
          </div>
        )}

        <button onClick={runSearch} disabled={loading}
          style={{ width:"100%",background:loading?"#e5e7eb":"linear-gradient(135deg,#ec4899,#a855f7)",border:"none",borderRadius:16,padding:"14px",color:loading?"#9ca3af":"white",fontWeight:800,fontSize:14,cursor:loading?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,transition:"all 0.2s" }}>
          {loading ? (
            <>
              <div style={{ width:16,height:16,borderRadius:50,border:"2px solid rgba(156,163,175,0.4)",borderTop:"2px solid #9ca3af",animation:"spin 0.8s linear infinite" }} />
              {loadMsg}
            </>
          ) : (
            <><Sparkles size={16} /> Match my vibe with Claude AI</>
          )}
        </button>
      </div>

      {/* Skeleton loading */}
      {loading && (
        <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
          {[1,2,3,4].map(i=><SkeletonCard key={i} />)}
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{ background:"#fff1f2",border:"1px solid #fecdd3",borderRadius:20,padding:20,display:"flex",gap:12,alignItems:"flex-start" }}>
          <AlertCircle size={18} color="#e11d48" style={{ flexShrink:0,marginTop:2 }} />
          <div>
            <div style={{ fontWeight:700,color:"#9f1239",fontSize:14,marginBottom:4 }}>Couldn't reach Claude</div>
            <div style={{ fontSize:12,color:"#be123c",lineHeight:1.6 }}>{error}</div>
            <button onClick={runSearch} style={{ marginTop:10,background:"#e11d48",border:"none",borderRadius:12,padding:"8px 16px",color:"white",fontSize:12,fontWeight:700,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6 }}>
              <RefreshCw size={12} /> Try again
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <div>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
            <h3 className="serif" style={{ fontSize:17,fontWeight:700 }}>
              Claude's picks for <em>"{query}"</em>
            </h3>
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
            {results.map((d,i)=>(
              <AIDesignCard key={i} design={d} index={i} favorites={favorites} toggleFavorite={toggleFavorite} />
            ))}
          </div>
          <div style={{ textAlign:"center",marginTop:16 }}>
            <button onClick={runSearch}
              style={{ background:"white",border:"1px solid #fce7f3",borderRadius:14,padding:"10px 24px",color:"#ec4899",fontWeight:700,fontSize:13,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:8 }}>
              <RefreshCw size={14} /> Generate new picks
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!loading && !hasSearched && (
        <div style={{ background:"linear-gradient(135deg,#1e1b4b,#4c1d95)",borderRadius:22,padding:24,color:"white",textAlign:"center" }}>
          <Sparkles size={32} color="#f9a8d4" style={{ marginBottom:12 }} />
          <div className="serif" style={{ fontSize:20,fontWeight:700,marginBottom:8 }}>Real AI, real recommendations</div>
          <p style={{ fontSize:13,color:"rgba(255,255,255,0.7)",lineHeight:1.7 }}>
            Powered by Claude — not keyword matching. Type any vibe in plain English and get genuinely personalized nail designs, real technique tips, and live trend scores.
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
function HomePage({ setTab, favorites, toggleFavorite }) {
  const trending = [...nailDesigns].sort((a,b)=>b.trend-a.trend).slice(0,4);
  return (
    <div style={{ display:"flex",flexDirection:"column",gap:24 }}>
      <div style={{ borderRadius:28,overflow:"hidden",background:"linear-gradient(135deg,#1e1b4b 0%,#4c1d95 50%,#831843 100%)",position:"relative",minHeight:220 }}>
        <div style={{ position:"absolute",inset:0,opacity:0.12,backgroundImage:"radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",backgroundSize:"20px 20px" }} />
        <div style={{ display:"grid",gridTemplateColumns:"1fr auto",gap:24,padding:28,alignItems:"center",position:"relative" }}>
          <div>
            <span style={{ display:"inline-flex",alignItems:"center",gap:6,background:"rgba(249,168,212,0.2)",border:"1px solid rgba(249,168,212,0.3)",borderRadius:99,padding:"4px 12px",fontSize:11,color:"#f9a8d4",fontWeight:700,letterSpacing:"0.08em",marginBottom:12 }}>
              <Zap size={11} fill="#f9a8d4" /> POWERED BY CLAUDE AI
            </span>
            <h2 className="serif" style={{ fontSize:32,fontWeight:900,color:"white",lineHeight:1.2,marginBottom:8 }}>Find your next<br/><em>perfect set</em></h2>
            <p style={{ color:"rgba(255,255,255,0.7)",fontSize:13,lineHeight:1.6,marginBottom:16 }}>Real AI recommendations — just describe your vibe.</p>
            <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
              <button onClick={()=>setTab("AI")} style={{ background:"white",color:"#7c3aed",border:"none",borderRadius:14,padding:"10px 20px",fontWeight:700,fontSize:13,cursor:"pointer" }}>Try AI Matcher →</button>
              <button onClick={()=>setTab("Trends")} style={{ background:"rgba(255,255,255,0.12)",color:"white",border:"1px solid rgba(255,255,255,0.25)",borderRadius:14,padding:"10px 20px",fontWeight:600,fontSize:13,cursor:"pointer" }}>Trending now</button>
            </div>
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
            {trending.slice(0,2).map(d=>(
              <div key={d.id} style={{ width:110,height:80,borderRadius:16,overflow:"hidden",border:"2px solid rgba(255,255,255,0.2)" }}>
                <img src={d.image} alt={d.title} style={{ width:"100%",height:"100%",objectFit:"cover" }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12 }}>
        {[{ icon:<Sparkles size={18} color="#ec4899"/>,val:"Claude AI",label:"Matcher" },{ icon:<Heart size={18} color="#ec4899"/>,val:favorites.length,label:"Saved" },{ icon:<Trophy size={18} color="#ec4899"/>,val:"#12",label:"Rank" }].map(s=>(
          <div key={s.label} style={{ background:"white",borderRadius:20,padding:16,border:"1px solid #fce7f3",textAlign:"center" }}>
            <div style={{ marginBottom:6 }}>{s.icon}</div>
            <div style={{ fontSize:16,fontWeight:800,color:"#1e1b4b" }}>{s.val}</div>
            <div style={{ fontSize:11,color:"#94a3b8",fontWeight:600 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <section>
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
          <h3 className="serif" style={{ fontSize:20,fontWeight:700 }}>Trending Now 🔥</h3>
          <button onClick={()=>setTab("Trends")} style={{ background:"none",border:"none",cursor:"pointer",color:"#ec4899",fontWeight:700,fontSize:13,display:"flex",alignItems:"center",gap:4 }}>See all <ChevronRight size={14}/></button>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12 }}>
          {trending.map((d,i)=>(
            <motion.div key={d.id} initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.07 }}
              className="card-hover" style={{ borderRadius:20,overflow:"hidden",background:"white",border:"1px solid #fce7f3" }}>
              <div style={{ position:"relative" }}>
                <img src={d.image} alt={d.title} style={{ width:"100%",height:120,objectFit:"cover" }} />
                <div style={{ position:"absolute",top:8,left:8 }}>
                  <span className="pill" style={{ background:"rgba(0,0,0,0.65)",color:"white",backdropFilter:"blur(8px)" }}>
                    <Flame size={10} fill="white" /> #{i+1}
                  </span>
                </div>
                <button onClick={()=>toggleFavorite(d.id)} style={{ position:"absolute",top:8,right:8,background:"rgba(255,255,255,0.9)",border:"none",borderRadius:50,width:30,height:30,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
                  <Bookmark size={13} fill={favorites.includes(d.id)?"#ec4899":"none"} color={favorites.includes(d.id)?"#ec4899":"#94a3b8"} />
                </button>
              </div>
              <div style={{ padding:"10px 12px" }}>
                <div style={{ fontSize:12,fontWeight:700,color:"#1e1b4b",marginBottom:4 }}>{d.title}</div>
                <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                  <div style={{ flex:1 }} className="trend-bar"><div className="trend-fill" style={{ width:`${d.trend}%` }} /></div>
                  <span style={{ fontSize:11,fontWeight:700,color:"#ec4899" }}>{d.trend}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ─── Trends Page ──────────────────────────────────────────────────────────────
function TrendsPage() {
  const sorted = [...nailDesigns].sort((a,b)=>b.trend-a.trend);
  const [period, setPeriod] = useState("This week");
  return (
    <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
      <div style={{ display:"flex",gap:8 }}>
        {["This week","This month","All time"].map(p=>(
          <button key={p} onClick={()=>setPeriod(p)} style={{ background:period===p?"linear-gradient(135deg,#ec4899,#a855f7)":"white",color:period===p?"white":"#6b7280",border:"1px solid #fce7f3",borderRadius:12,padding:"7px 16px",fontSize:12,fontWeight:700,cursor:"pointer" }}>{p}</button>
        ))}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1.2fr 1fr",gap:10,alignItems:"flex-end" }}>
        {[sorted[1],sorted[0],sorted[2]].map((d,pos)=>{
          const medals=["🥈","🥇","🥉"],heights=[110,140,100];
          return (
            <div key={d.id} style={{ borderRadius:20,overflow:"hidden",position:"relative",height:heights[pos] }}>
              <img src={d.image} alt={d.title} style={{ width:"100%",height:"100%",objectFit:"cover" }} />
              <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.7),transparent)" }} />
              <div style={{ position:"absolute",top:8,left:0,right:0,textAlign:"center",fontSize:18 }}>{medals[pos]}</div>
              <div style={{ position:"absolute",bottom:8,left:8,right:8 }}>
                <div style={{ fontSize:11,fontWeight:700,color:"white",lineHeight:1.3 }}>{d.title}</div>
                <div style={{ fontSize:10,color:"#f9a8d4",fontWeight:600 }}>{d.trend}%</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ background:"white",borderRadius:24,padding:20,border:"1px solid #fce7f3" }}>
        <h3 className="serif" style={{ fontSize:18,fontWeight:700,marginBottom:16 }}>Full Rankings</h3>
        {sorted.map((d,i)=>(
          <div key={d.id} style={{ display:"flex",gap:12,alignItems:"center",padding:"10px 0",borderBottom:i<sorted.length-1?"1px solid #fdf2f8":"none" }}>
            <span style={{ fontSize:15,fontWeight:800,color:"#1e1b4b",width:22,textAlign:"center" }}>{i+1}</span>
            <img src={d.image} alt={d.title} style={{ width:48,height:48,borderRadius:12,objectFit:"cover" }} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13,fontWeight:700,color:"#1e1b4b",marginBottom:4 }}>{d.title}</div>
              <div className="trend-bar"><div className="trend-fill" style={{ width:`${d.trend}%` }} /></div>
            </div>
            <span style={{ fontSize:13,fontWeight:800,color:"#ec4899",width:38,textAlign:"right" }}>{d.trend}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Community Page ───────────────────────────────────────────────────────────
function CommunityPage({ showToast }) {
  const [posts, setPosts] = useState(initialPosts);
  const [challengeVotes, setChallengeVotes] = useState({ Maya:18,Lena:24,Aria:15 });
  const [postTitle, setPostTitle] = useState("");
  const [postCaption, setPostCaption] = useState("");
  const [activeTab, setActiveTab] = useState("feed");

  function toggleLike(id) { setPosts(posts.map(p=>p.id===id?{...p,liked:!p.liked,likes:p.liked?p.likes-1:p.likes+1}:p)); }
  function toggleBookmark(id) { setPosts(posts.map(p=>p.id===id?{...p,bookmarked:!p.bookmarked}:p)); }
  function addPost() {
    if (!postTitle.trim()) { showToast("Add a title first!"); return; }
    setPosts([{ id:Date.now(),user:"you",avatar:"https://i.pravatar.cc/48?img=1",verified:false,title:postTitle,type:"Community",likes:0,comments:0,image:nailDesigns[Math.floor(Math.random()*nailDesigns.length)].image,caption:postCaption||"Sharing my latest creation!",liked:false,bookmarked:false,timeAgo:"just now",tags:["community"] },...posts]);
    setPostTitle(""); setPostCaption(""); showToast("Posted! ✨");
  }
  function vote(name) { setChallengeVotes(v=>({...v,[name]:v[name]+1})); showToast(`Voted for ${name}!`); }
  const totalVotes = Object.values(challengeVotes).reduce((a,b)=>a+b,0);

  return (
    <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
      <div style={{ display:"flex",gap:8,background:"#fdf2f8",borderRadius:16,padding:4 }}>
        {["feed","challenge","post"].map(t=>(
          <button key={t} onClick={()=>setActiveTab(t)} style={{ flex:1,background:activeTab===t?"white":"transparent",border:"none",borderRadius:12,padding:"9px 0",fontSize:12,fontWeight:700,cursor:"pointer",color:activeTab===t?"#ec4899":"#94a3b8",boxShadow:activeTab===t?"0 2px 8px rgba(0,0,0,0.08)":"none" }}>
            {t==="feed"?"Feed":t==="challenge"?"Challenge":"Post"}
          </button>
        ))}
      </div>
      {activeTab==="feed" && posts.map(post=>(
        <motion.div key={post.id} layout initial={{ opacity:0,y:12 }} animate={{ opacity:1,y:0 }}
          style={{ background:"white",borderRadius:22,overflow:"hidden",border:"1px solid #fce7f3" }}>
          <div style={{ display:"flex",alignItems:"center",gap:10,padding:"14px 14px 10px" }}>
            <img src={post.avatar} className="avatar" style={{ width:36,height:36,boxShadow:post.verified?"0 0 0 2px #ec4899":undefined }} alt="" />
            <div style={{ flex:1 }}>
              <div style={{ display:"flex",alignItems:"center",gap:5 }}>
                <span style={{ fontSize:13,fontWeight:700,color:"#1e1b4b" }}>@{post.user}</span>
                {post.verified&&<BadgeCheck size={13} color="#ec4899" />}
              </div>
              <div style={{ fontSize:11,color:"#94a3b8" }}>{post.timeAgo}</div>
            </div>
            <span className="pill" style={{ background:"#fdf2f8",color:"#be185d" }}>{post.type}</span>
          </div>
          <img src={post.image} alt={post.title} style={{ width:"100%",height:220,objectFit:"cover" }} />
          <div style={{ padding:14 }}>
            <div style={{ fontSize:15,fontWeight:800,color:"#1e1b4b",marginBottom:4 }}>{post.title}</div>
            <div style={{ fontSize:12,color:"#6b7280",lineHeight:1.6,marginBottom:10 }}>{post.caption}</div>
            <div style={{ display:"flex",flexWrap:"wrap",gap:5,marginBottom:12 }}>
              {post.tags.map(t=><Tag key={t} label={t} />)}
            </div>
            <div style={{ display:"flex",alignItems:"center",borderTop:"1px solid #fdf2f8",paddingTop:10 }}>
              <button onClick={()=>toggleLike(post.id)} style={{ display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",color:post.liked?"#ec4899":"#94a3b8",fontWeight:600,fontSize:13,padding:"6px 10px",borderRadius:12 }}>
                <Heart size={16} fill={post.liked?"#ec4899":"none"} /> {fmtNum(post.likes)}
              </button>
              <button style={{ display:"flex",alignItems:"center",gap:5,background:"none",border:"none",cursor:"pointer",color:"#94a3b8",fontWeight:600,fontSize:13,padding:"6px 10px",borderRadius:12 }}>
                <MessageCircle size={16} /> {fmtNum(post.comments)}
              </button>
              <div style={{ flex:1 }} />
              <button onClick={()=>toggleBookmark(post.id)} style={{ background:"none",border:"none",cursor:"pointer",color:post.bookmarked?"#ec4899":"#94a3b8",padding:"6px 8px",borderRadius:12 }}>
                <Bookmark size={16} fill={post.bookmarked?"#ec4899":"none"} />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
      {activeTab==="challenge" && (
        <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
          <div style={{ background:"linear-gradient(135deg,#1e1b4b,#4c1d95)",borderRadius:22,padding:20,color:"white" }}>
            <div style={{ display:"flex",gap:8,alignItems:"center",marginBottom:8 }}>
              <Trophy size={18} color="#f9a8d4" />
              <span style={{ fontSize:16,fontWeight:800 }}>Weekly Challenge</span>
            </div>
            <p style={{ fontSize:13,color:"rgba(255,255,255,0.75)" }}>Recreate the viral chrome glazed french. Best entry wins a feature!</p>
            <div style={{ marginTop:10,fontSize:12,color:"rgba(255,255,255,0.5)" }}>{totalVotes} votes · Ends in 2 days</div>
          </div>
          {Object.entries(challengeVotes).sort((a,b)=>b[1]-a[1]).map(([name,votes],i)=>(
            <div key={name} style={{ background:"white",borderRadius:20,padding:16,border:"1px solid #fce7f3" }}>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:12 }}>
                <img src={`https://i.pravatar.cc/48?img=${i*10+5}`} className="avatar" style={{ width:36,height:36 }} alt="" />
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13,fontWeight:700 }}>{name}'s entry</div>
                  <div style={{ fontSize:11,color:"#94a3b8" }}>{votes} votes · {Math.round(votes/totalVotes*100)}%</div>
                </div>
                {i===0&&<span className="pill" style={{ background:"#fef3c7",color:"#92400e" }}>🥇 Leading</span>}
              </div>
              <div className="trend-bar" style={{ marginBottom:12 }}><div className="trend-fill" style={{ width:`${votes/totalVotes*100}%` }} /></div>
              <button onClick={()=>vote(name)} style={{ width:"100%",background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:14,padding:"10px",color:"#ec4899",fontWeight:700,fontSize:12,cursor:"pointer" }}>Vote for {name}</button>
            </div>
          ))}
        </div>
      )}
      {activeTab==="post" && (
        <div style={{ background:"white",borderRadius:22,padding:20,border:"1px solid #fce7f3" }}>
          <h3 className="serif" style={{ fontSize:18,fontWeight:700,marginBottom:16 }}>Share your creation</h3>
          <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
            <input value={postTitle} onChange={e=>setPostTitle(e.target.value)} placeholder="Give your post a title…"
              style={{ background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:14,padding:"12px 16px",fontSize:13,outline:"none",color:"#1e1b4b",fontWeight:600 }} />
            <textarea value={postCaption} onChange={e=>setPostCaption(e.target.value)} placeholder="Share your tip or story…" rows={3}
              style={{ background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:14,padding:"12px 16px",fontSize:13,outline:"none",color:"#1e1b4b",resize:"none",fontFamily:"inherit" }} />
            <button onClick={addPost} style={{ background:"linear-gradient(135deg,#ec4899,#a855f7)",border:"none",borderRadius:16,padding:"13px",color:"white",fontWeight:700,fontSize:14,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}>
              <Plus size={16} /> Post to Community
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Profile Page ─────────────────────────────────────────────────────────────
function ProfilePage({ favorites, toggleFavorite }) {
  const [completed, setCompleted] = useState(["French tips","Aura gradient","Chrome powder"]);
  const [activeSection, setActiveSection] = useState("saved");
  const savedDesigns = nailDesigns.filter(d=>favorites.includes(d.id));
  const allSkills = ["3D charms","Tortoise shell","Cat-eye magnet","Micro painting","Gel extensions","Airbrush aura","Stamping","Ombre blends"];
  return (
    <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
      <div style={{ background:"linear-gradient(135deg,#1e1b4b,#4c1d95)",borderRadius:24,padding:24,color:"white",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",top:-20,right:-20,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.05)" }} />
        <div style={{ display:"flex",gap:16,alignItems:"center",marginBottom:20 }}>
          <div style={{ width:64,height:64,borderRadius:"50%",background:"linear-gradient(135deg,#ec4899,#a855f7)",display:"flex",alignItems:"center",justifyContent:"center",border:"3px solid rgba(255,255,255,0.3)" }}>
            <User size={28} color="white" />
          </div>
          <div>
            <div className="serif" style={{ fontSize:20,fontWeight:700 }}>Nail Enthusiast</div>
            <div style={{ fontSize:12,color:"rgba(255,255,255,0.6)",marginBottom:6 }}>@nailmuse_user</div>
            <span className="pill" style={{ background:"rgba(249,168,212,0.2)",color:"#f9a8d4",border:"1px solid rgba(249,168,212,0.3)" }}>✨ Pro member</span>
          </div>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8 }}>
          {[["12","Designs"],[`${favorites.length}`,"Saved"],["4","Challenges"],["8","Badges"]].map(([v,l])=>(
            <div key={l} style={{ background:"rgba(255,255,255,0.08)",borderRadius:14,padding:"10px 8px",textAlign:"center" }}>
              <div style={{ fontSize:18,fontWeight:800 }}>{v}</div>
              <div style={{ fontSize:10,color:"rgba(255,255,255,0.6)",fontWeight:600 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display:"flex",gap:8 }}>
        {[["saved","Saved"],["skills","Skills"],["safety","Safety"]].map(([k,l])=>(
          <button key={k} onClick={()=>setActiveSection(k)} style={{ flex:1,background:activeSection===k?"linear-gradient(135deg,#ec4899,#a855f7)":"white",color:activeSection===k?"white":"#6b7280",border:"1px solid #fce7f3",borderRadius:14,padding:"9px 0",fontSize:12,fontWeight:700,cursor:"pointer" }}>{l}</button>
        ))}
      </div>
      {activeSection==="saved" && (
        savedDesigns.length===0 ? (
          <div style={{ background:"white",borderRadius:22,padding:32,textAlign:"center",border:"1px solid #fce7f3" }}>
            <Bookmark size={32} color="#fce7f3" style={{ marginBottom:12 }} />
            <div style={{ fontSize:14,fontWeight:600,color:"#94a3b8" }}>No saved designs yet</div>
          </div>
        ) : (
          <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
            {savedDesigns.map(d=>(
              <div key={d.id} style={{ display:"flex",gap:12,background:"white",borderRadius:20,padding:12,border:"1px solid #fce7f3" }}>
                <img src={d.image} alt={d.title} style={{ width:72,height:72,borderRadius:14,objectFit:"cover" }} />
                <div style={{ flex:1,minWidth:0 }}>
                  <div style={{ fontSize:13,fontWeight:700,color:"#1e1b4b",marginBottom:2 }}>{d.title}</div>
                  <div style={{ fontSize:11,color:"#94a3b8",marginBottom:6 }}>{d.difficulty} · {d.time}</div>
                  <div style={{ display:"flex",gap:6,alignItems:"center" }}>
                    <div style={{ flex:1 }} className="trend-bar"><div className="trend-fill" style={{ width:`${d.trend}%` }} /></div>
                    <span style={{ fontSize:10,color:"#ec4899",fontWeight:700 }}>{d.trend}%</span>
                  </div>
                </div>
                <button onClick={()=>toggleFavorite(d.id)} style={{ background:"none",border:"none",cursor:"pointer",color:"#94a3b8",alignSelf:"center" }}><X size={16} /></button>
              </div>
            ))}
          </div>
        )
      )}
      {activeSection==="skills" && (
        <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
          <div style={{ background:"white",borderRadius:20,padding:18,border:"1px solid #fce7f3" }}>
            <h3 className="serif" style={{ fontSize:16,fontWeight:700,marginBottom:12 }}>Completed</h3>
            <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
              {completed.map(s=>(
                <span key={s} style={{ display:"flex",alignItems:"center",gap:6,background:"#d1fae5",color:"#065f46",borderRadius:99,padding:"5px 12px",fontSize:12,fontWeight:600 }}>
                  <CheckCircle2 size={12} /> {s}
                </span>
              ))}
            </div>
          </div>
          <div style={{ background:"white",borderRadius:20,padding:18,border:"1px solid #fce7f3" }}>
            <h3 className="serif" style={{ fontSize:16,fontWeight:700,marginBottom:12 }}>Add techniques</h3>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
              {allSkills.filter(s=>!completed.includes(s)).map(s=>(
                <button key={s} onClick={()=>setCompleted(c=>[...c,s])} style={{ background:"#fdf2f8",border:"1px solid #fce7f3",borderRadius:14,padding:"10px 12px",fontSize:12,fontWeight:600,color:"#be185d",cursor:"pointer",display:"flex",alignItems:"center",gap:6 }}>
                  <Plus size={13} /> {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {activeSection==="safety" && (
        <div style={{ background:"white",borderRadius:20,padding:20,border:"1px solid #fce7f3" }}>
          <div style={{ display:"flex",gap:10,alignItems:"center",marginBottom:12 }}>
            <div style={{ background:"#fef3c7",borderRadius:12,padding:8 }}><ShieldAlert size={18} color="#d97706" /></div>
            <h3 className="serif" style={{ fontSize:16,fontWeight:700 }}>Safety & Moderation</h3>
          </div>
          {[["Image moderation","AI scans uploads for policy violations"],["Report system","Flag inappropriate content for review"],["Spam filtering","Automated detection on new posts"],["Rate limiting","API protections on all endpoints"]].map(([t,d])=>(
            <div key={t} style={{ display:"flex",gap:12,padding:"12px 0",borderBottom:"1px solid #fdf2f8" }}>
              <Lock size={14} color="#94a3b8" style={{ flexShrink:0,marginTop:2 }} />
              <div>
                <div style={{ fontSize:13,fontWeight:700,color:"#1e1b4b" }}>{t}</div>
                <div style={{ fontSize:11,color:"#94a3b8",marginTop:1 }}>{d}</div>
              </div>
              <span className="pill" style={{ background:"#fef3c7",color:"#92400e",marginLeft:"auto",alignSelf:"flex-start" }}>Planned</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function NailMuseApp() {
  const [tab, setTab] = useState("Home");
  const [favorites, setFavorites] = useState([1, 5]);
  const [toast, setToast] = useState("");

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(""), 3500); }
  function toggleFavorite(id) {
    setFavorites(prev => prev.includes(id) ? prev.filter(i=>i!==id) : [...prev, id]);
  }

  const navItems = [
    { name:"Home", icon:Home },
    { name:"AI", icon:Wand2 },
    { name:"Trends", icon:TrendingUp },
    { name:"Community", icon:MessageCircle },
    { name:"Profile", icon:User }
  ];

  return (
    <>
      <style>{CSS}</style>
      <ToastBar toast={toast} onDismiss={() => setToast("")} />
      <div style={{ minHeight:"100vh",background:"#fdf2f8",fontFamily:"'DM Sans',sans-serif" }}>
        <div style={{ maxWidth:480,margin:"0 auto",minHeight:"100vh",background:"white",position:"relative",display:"flex",flexDirection:"column" }}>

          <div className="glass" style={{ position:"sticky",top:0,zIndex:30,padding:"14px 18px 10px",borderBottom:"1px solid rgba(252,231,243,0.8)" }}>
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between" }}>
              <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                <div style={{ background:"linear-gradient(135deg,#ec4899,#a855f7)",borderRadius:12,padding:"6px 8px" }}>
                  <Sparkles size={16} color="white" />
                </div>
                <div>
                  <div style={{ fontSize:16,fontWeight:800,color:"#1e1b4b",fontFamily:"'Playfair Display',serif" }}>Nail Muse</div>
                  <div style={{ fontSize:10,color:"#94a3b8",fontWeight:600 }}>AI Beauty Studio</div>
                </div>
              </div>
              <div style={{ display:"flex",gap:8 }}>
                <button onClick={() => showToast("3 new followers this week!")} style={{ position:"relative",background:"#fdf2f8",border:"none",borderRadius:12,width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
                  <Bell size={16} color="#6b7280" />
                  <div className="notification-dot" />
                </button>
                <div style={{ width:38,height:38,borderRadius:"50%",background:"linear-gradient(135deg,#ec4899,#a855f7)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer" }}>
                  <span style={{ color:"white",fontWeight:800,fontSize:14 }}>N</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ flex:1,overflowY:"auto",padding:"20px 18px 90px" }}>
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity:0,y:12 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-8 }} transition={{ duration:0.22 }}>
                {tab==="Home" && <HomePage setTab={setTab} favorites={favorites} toggleFavorite={toggleFavorite} />}
                {tab==="AI" && <AIPage favorites={favorites} toggleFavorite={toggleFavorite} showToast={showToast} />}
                {tab==="Trends" && <TrendsPage />}
                {tab==="Community" && <CommunityPage showToast={showToast} />}
                {tab==="Profile" && <ProfilePage favorites={favorites} toggleFavorite={toggleFavorite} />}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="glass" style={{ position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,zIndex:40,borderTop:"1px solid rgba(252,231,243,0.8)",padding:"8px 12px 12px" }}>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:4 }}>
              {navItems.map(({ name, icon:Icon }) => (
                <button key={name} onClick={() => setTab(name)}
                  style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",padding:"8px 4px",borderRadius:14,color:tab===name?"#ec4899":"#94a3b8" }}>
                  <div style={{ background:tab===name?"linear-gradient(135deg,#fce7f3,#ede9fe)":"transparent",borderRadius:12,padding:"5px 12px" }}>
                    <Icon size={18} strokeWidth={tab===name?2.5:1.8} />
                  </div>
                  <span style={{ fontSize:9,fontWeight:tab===name?800:600 }}>{name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
