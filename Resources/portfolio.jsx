import { useState, useEffect, useRef } from "react";

/* ─── GLOBAL CSS ─────────────────────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Epilogue:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy:    #0b1628;
    --navy2:   #0f2040;
    --panel:   #111d32;
    --card:    #0d1e38;
    --cyan:    #1cc8e0;
    --cyan2:   #4de0f0;
    --coffee:  #a0622e;
    --text:    #ddeaf0;
    --muted:   #6e8ea8;
    --border:  rgba(28,200,224,0.12);
    --glow:    rgba(28,200,224,0.15);
    --ff-h:    'Syne', sans-serif;
    --ff-b:    'Epilogue', sans-serif;
  }

  html { scroll-behavior: smooth; }
  body { background: var(--navy); color: var(--text); font-family: var(--ff-b); overflow-x: hidden; }
  ::selection { background: var(--cyan); color: var(--navy); }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; }
  a { color: inherit; text-decoration: none; }
  button, input, textarea, select { font-family: var(--ff-b); }

  .dot-bg::before {
    content: '';
    position: absolute; inset: 0;
    background-image: radial-gradient(circle, rgba(28,200,224,0.07) 1px, transparent 1px);
    background-size: 28px 28px;
    pointer-events: none;
  }

  .blob {
    position: absolute; border-radius: 9999px;
    filter: blur(80px); pointer-events: none;
  }

  @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
  @keyframes fadeUp { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
  @keyframes spin   { to{transform:rotate(360deg)} }
  @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:.35} }
  @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes glow   { 0%,100%{box-shadow:0 0 16px rgba(28,200,224,.3)} 50%{box-shadow:0 0 40px rgba(28,200,224,.6)} }

  .fade-up { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) both; }

  .nav-link {
    background: none; border: none;
    color: var(--muted); font-size: .8rem;
    letter-spacing: .08em; text-transform: uppercase;
    padding: 6px 0; cursor: pointer;
    border-bottom: 1px solid transparent;
    transition: color .2s, border-color .2s;
  }
  .nav-link:hover, .nav-link.active { color: var(--cyan); border-bottom-color: var(--cyan); }

  .btn-primary {
    background: var(--cyan); color: var(--navy);
    border: none; padding: 12px 28px;
    font-family: var(--ff-h); font-weight: 700;
    font-size: .82rem; letter-spacing: .06em;
    text-transform: uppercase; border-radius: 3px;
    cursor: pointer; transition: all .2s;
  }
  .btn-primary:hover { background: var(--cyan2); transform: translateY(-1px); }

  .btn-ghost {
    background: transparent; color: var(--cyan);
    border: 1px solid var(--cyan); padding: 11px 26px;
    font-family: var(--ff-h); font-weight: 600;
    font-size: .82rem; letter-spacing: .06em;
    text-transform: uppercase; border-radius: 3px;
    cursor: pointer; transition: all .2s;
  }
  .btn-ghost:hover { background: var(--glow); }

  .skill-pill {
    display: inline-flex; align-items: center;
    background: rgba(28,200,224,0.07);
    border: 1px solid rgba(28,200,224,0.2);
    color: var(--cyan2); font-size: .75rem; font-weight: 600;
    padding: 5px 14px; border-radius: 50px; letter-spacing: .04em;
    transition: all .2s;
  }
  .skill-pill:hover { background: rgba(28,200,224,.18); border-color: var(--cyan); }

  .proj-card {
    background: var(--card); border: 1px solid var(--border);
    border-radius: 8px; padding: 28px; transition: all .3s;
    position: relative; overflow: hidden;
  }
  .proj-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--cyan), transparent);
    transform: scaleX(0); transition: transform .4s;
  }
  .proj-card:hover { border-color: rgba(28,200,224,.35); transform: translateY(-3px); }
  .proj-card:hover::before { transform: scaleX(1); }

  .sec-label {
    display: flex; align-items: center; gap: 10px;
    color: var(--cyan); font-size: .72rem;
    font-family: var(--ff-h); font-weight: 700;
    letter-spacing: .18em; text-transform: uppercase; margin-bottom: 14px;
  }
  .sec-label::before { content: ''; width: 28px; height: 1px; background: var(--cyan); flex-shrink: 0; }

  .form-input {
    width: 100%; background: rgba(255,255,255,.04);
    border: 1px solid rgba(28,200,224,.18); border-radius: 6px;
    color: var(--text); padding: 12px 16px; font-size: .9rem;
    outline: none; transition: border-color .2s;
  }
  .form-input:focus { border-color: var(--cyan); }
  .form-input::placeholder { color: var(--muted); }

  .form-label {
    display: block; font-size: .72rem; font-weight: 600;
    letter-spacing: .06em; text-transform: uppercase;
    color: var(--muted); margin-bottom: 7px;
  }

  .step-dot { width: 10px; height: 10px; border-radius: 50%; transition: all .3s; }

  .tl-line {
    position: absolute; left: 0; top: 8px; bottom: 0;
    width: 1px; background: linear-gradient(to bottom, var(--cyan), transparent);
  }
  .tl-dot {
    position: absolute; left: -4px; top: 8px;
    width: 9px; height: 9px; border-radius: 50%;
    background: var(--cyan); border: 2px solid var(--navy);
  }

  .contact-input {
    width: 100%; background: rgba(255,255,255,.03);
    border: 1px solid rgba(28,200,224,.15); border-radius: 5px;
    color: var(--text); padding: 13px 16px; font-size: .88rem;
    outline: none; transition: border-color .2s, background .2s;
  }
  .contact-input:focus { border-color: var(--cyan); background: rgba(28,200,224,.04); }
  .contact-input::placeholder { color: var(--muted); }

  /* ── responsive ── */
  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
    .three-col { grid-template-columns: 1fr !important; }
    .hero-h1 { font-size: clamp(2.2rem, 10vw, 3.2rem) !important; }
    .sec-pad { padding: 72px 22px !important; }
    .stats-row { grid-template-columns: 1fr 1fr !important; }
    nav { padding: 14px 18px !important; }
    .hero-wrap { padding: 0 22px !important; }
  }
  @media (min-width: 769px) and (max-width: 1024px) {
    .sec-pad { padding: 90px 44px !important; }
    .three-col { grid-template-columns: 1fr 1fr !important; }
    .hero-wrap { padding: 0 44px !important; }
  }
`;

/* ─── WIZARD DATA ────────────────────────────────────────────────────────── */
const STEPS = ["Basic Info", "Skills & Stack", "Projects", "Experience", "Contact & Socials"];
const EMPTY_PROJECT = { name: "", role: "", desc: "", tech: "", link: "", year: "" };
const EMPTY_EXP     = { company: "", role: "", period: "", desc: "" };
const INIT = {
  name: "", title: "", tagline: "", bio: "", location: "", avatar: "",
  yearsExp: "", openTo: "Full-time & Freelance",
  skills: "", services: "",
  projects: [{ ...EMPTY_PROJECT }],
  experience: [{ ...EMPTY_EXP }],
  email: "", phone: "", github: "", linkedin: "", twitter: "",
};

/* ─── WIZARD ─────────────────────────────────────────────────────────────── */
function Wizard({ onDone }) {
  const [step, setStep] = useState(0);
  const [d, setD] = useState(INIT);

  const set = (k, v) => setD(prev => ({ ...prev, [k]: v }));
  const setProj = (i, k, v) => { const p = [...d.projects]; p[i] = { ...p[i], [k]: v }; set("projects", p); };
  const setExp  = (i, k, v) => { const e = [...d.experience]; e[i] = { ...e[i], [k]: v }; set("experience", e); };
  const addProj = () => set("projects", [...d.projects, { ...EMPTY_PROJECT }]);
  const addExp  = () => set("experience", [...d.experience, { ...EMPTY_EXP }]);
  const rmProj  = i => set("projects", d.projects.filter((_, j) => j !== i));
  const rmExp   = i => set("experience", d.experience.filter((_, j) => j !== i));

  const iStyle = { width:"100%", marginBottom:0 };

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"28px 16px", position:"relative", overflow:"hidden" }}>
      <div className="blob" style={{ width:500, height:500, background:"rgba(28,200,224,0.06)", top:-100, right:-100 }} />
      <div className="blob" style={{ width:360, height:360, background:"rgba(160,98,46,0.05)", bottom:-60, left:-80 }} />

      <div style={{ width:"100%", maxWidth:680, position:"relative", zIndex:2 }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <p className="sec-label" style={{ justifyContent:"center" }}>Portfolio Builder</p>
          <h1 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.7rem, 5vw, 2.6rem)", fontWeight:800, lineHeight:1.1, marginBottom:10 }}>
            Let's craft your<br /><span style={{ color:"var(--cyan)" }}>personal portfolio</span>
          </h1>
          <p style={{ color:"var(--muted)", fontSize:".9rem" }}>Fill in your details — your info, your voice, your portfolio.</p>
        </div>

        {/* step indicators */}
        <div style={{ display:"flex", justifyContent:"center", gap:8, marginBottom:10 }}>
          {STEPS.map((s, i) => (
            <div key={s} title={s} className="step-dot"
              style={{ background: i <= step ? "var(--cyan)" : "rgba(28,200,224,.15)", transform: i === step ? "scale(1.45)" : "scale(1)", boxShadow: i === step ? "0 0 10px var(--cyan)" : "none" }} />
          ))}
        </div>
        <p style={{ textAlign:"center", color:"var(--cyan)", fontSize:".72rem", fontWeight:700, letterSpacing:".12em", textTransform:"uppercase", marginBottom:24 }}>
          Step {step+1}/{STEPS.length} — {STEPS[step]}
        </p>

        <div style={{ background:"var(--panel)", border:"1px solid var(--border)", borderRadius:12, padding:"clamp(22px,4vw,38px)" }}>

          {/* ─ step 0 ─ */}
          {step === 0 && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div><label className="form-label">Full Name *</label><input className="form-input" style={iStyle} value={d.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Randere Omondi" /></div>
                <div><label className="form-label">Professional Title *</label><input className="form-input" style={iStyle} value={d.title} onChange={e=>set("title",e.target.value)} placeholder="e.g. Full Stack Developer" /></div>
              </div>
              <div><label className="form-label">Tagline — one punchy line</label><input className="form-input" style={iStyle} value={d.tagline} onChange={e=>set("tagline",e.target.value)} placeholder="e.g. I build things for the web, fast and right." /></div>
              <div><label className="form-label">Short Bio (2–4 sentences)</label><textarea className="form-input" rows={4} style={{ ...iStyle, resize:"vertical" }} value={d.bio} onChange={e=>set("bio",e.target.value)} placeholder="Tell visitors who you are, what drives you, your approach to work..." /></div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div><label className="form-label">Location</label><input className="form-input" style={iStyle} value={d.location} onChange={e=>set("location",e.target.value)} placeholder="e.g. Nairobi, Kenya 🇰🇪" /></div>
                <div><label className="form-label">Years of Experience</label><input className="form-input" style={iStyle} value={d.yearsExp} onChange={e=>set("yearsExp",e.target.value)} placeholder="e.g. 4" /></div>
              </div>
              <div><label className="form-label">Profile Photo URL (optional)</label><input className="form-input" style={iStyle} value={d.avatar} onChange={e=>set("avatar",e.target.value)} placeholder="https://... or leave blank — we'll use your initials" /></div>
              <div>
                <label className="form-label">Open To</label>
                <select className="form-input" style={iStyle} value={d.openTo} onChange={e=>set("openTo",e.target.value)}>
                  {["Full-time & Freelance","Full-time only","Freelance only","Not available right now"].map(o=><option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
          )}

          {/* ─ step 1 ─ */}
          {step === 1 && (
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              <div>
                <label className="form-label">Tech Stack & Skills (comma-separated)</label>
                <textarea className="form-input" rows={4} style={{ resize:"vertical" }} value={d.skills} onChange={e=>set("skills",e.target.value)} placeholder="React, Node.js, PostgreSQL, Docker, AWS, TypeScript, Python, MongoDB..." />
                <p style={{ color:"var(--muted)", fontSize:".73rem", marginTop:6 }}>Separate with commas. They'll show as tags.</p>
              </div>
              <div>
                <label className="form-label">Services You Offer (one per line)</label>
                <textarea className="form-input" rows={6} style={{ resize:"vertical" }} value={d.services} onChange={e=>set("services",e.target.value)} placeholder={"Full Stack Web Development\nAPI Design & Integration\nCloud Deployment & DevOps\nMobile App Development\nTechnical Consulting"} />
              </div>
            </div>
          )}

          {/* ─ step 2 ─ */}
          {step === 2 && (
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              {d.projects.map((p, i) => (
                <div key={i} style={{ background:"rgba(255,255,255,.02)", border:"1px solid var(--border)", borderRadius:8, padding:18 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                    <span style={{ color:"var(--cyan)", fontSize:".78rem", fontWeight:700, fontFamily:"var(--ff-h)" }}>Project {i+1}</span>
                    {i > 0 && <button onClick={()=>rmProj(i)} style={{ background:"none", border:"none", color:"var(--muted)", fontSize:"1.1rem", cursor:"pointer" }}>✕</button>}
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                    <div><label className="form-label">Project Name</label><input className="form-input" value={p.name} onChange={e=>setProj(i,"name",e.target.value)} placeholder="e.g. E-Commerce Platform" /></div>
                    <div><label className="form-label">Your Role</label><input className="form-input" value={p.role} onChange={e=>setProj(i,"role",e.target.value)} placeholder="e.g. Lead Developer" /></div>
                  </div>
                  <div style={{ marginBottom:12 }}>
                    <label className="form-label">Description</label>
                    <textarea className="form-input" rows={3} value={p.desc} onChange={e=>setProj(i,"desc",e.target.value)} placeholder="What does it do? Who uses it? What was your impact?" />
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
                    <div><label className="form-label">Technologies</label><input className="form-input" value={p.tech} onChange={e=>setProj(i,"tech",e.target.value)} placeholder="React, Node, AWS" /></div>
                    <div><label className="form-label">Year</label><input className="form-input" value={p.year} onChange={e=>setProj(i,"year",e.target.value)} placeholder="2024" /></div>
                    <div><label className="form-label">Live Link</label><input className="form-input" value={p.link} onChange={e=>setProj(i,"link",e.target.value)} placeholder="https://..." /></div>
                  </div>
                </div>
              ))}
              <button onClick={addProj} style={{ background:"none", border:"1px dashed rgba(28,200,224,.3)", borderRadius:8, color:"var(--cyan)", padding:14, fontSize:".85rem", fontWeight:600, cursor:"pointer", transition:"all .2s" }}
                onMouseEnter={e=>e.target.style.borderColor="var(--cyan)"}
                onMouseLeave={e=>e.target.style.borderColor="rgba(28,200,224,.3)"}>
                + Add Another Project
              </button>
            </div>
          )}

          {/* ─ step 3 ─ */}
          {step === 3 && (
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              {d.experience.map((e, i) => (
                <div key={i} style={{ background:"rgba(255,255,255,.02)", border:"1px solid var(--border)", borderRadius:8, padding:18 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                    <span style={{ color:"var(--cyan)", fontSize:".78rem", fontWeight:700, fontFamily:"var(--ff-h)" }}>Role {i+1}</span>
                    {i > 0 && <button onClick={()=>rmExp(i)} style={{ background:"none", border:"none", color:"var(--muted)", fontSize:"1.1rem", cursor:"pointer" }}>✕</button>}
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                    <div><label className="form-label">Company</label><input className="form-input" value={e.company} onChange={ev=>setExp(i,"company",ev.target.value)} placeholder="e.g. Safiri Technologies" /></div>
                    <div><label className="form-label">Your Role</label><input className="form-input" value={e.role} onChange={ev=>setExp(i,"role",ev.target.value)} placeholder="e.g. Senior Developer" /></div>
                  </div>
                  <div style={{ marginBottom:12 }}>
                    <label className="form-label">Period</label>
                    <input className="form-input" value={e.period} onChange={ev=>setExp(i,"period",ev.target.value)} placeholder="e.g. Jan 2023 – Present" />
                  </div>
                  <div>
                    <label className="form-label">What you did</label>
                    <textarea className="form-input" rows={3} value={e.desc} onChange={ev=>setExp(i,"desc",ev.target.value)} placeholder="Key responsibilities, achievements, technologies..." />
                  </div>
                </div>
              ))}
              <button onClick={addExp} style={{ background:"none", border:"1px dashed rgba(28,200,224,.3)", borderRadius:8, color:"var(--cyan)", padding:14, fontSize:".85rem", fontWeight:600, cursor:"pointer", transition:"all .2s" }}
                onMouseEnter={e=>e.target.style.borderColor="var(--cyan)"}
                onMouseLeave={e=>e.target.style.borderColor="rgba(28,200,224,.3)"}>
                + Add Another Role
              </button>
            </div>
          )}

          {/* ─ step 4 ─ */}
          {step === 4 && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                <div><label className="form-label">Email *</label><input className="form-input" type="email" value={d.email} onChange={e=>set("email",e.target.value)} placeholder="you@email.com" /></div>
                <div><label className="form-label">Phone (optional)</label><input className="form-input" value={d.phone} onChange={e=>set("phone",e.target.value)} placeholder="+254 7xx xxx xxx" /></div>
              </div>
              <div><label className="form-label">GitHub URL</label><input className="form-input" value={d.github} onChange={e=>set("github",e.target.value)} placeholder="https://github.com/username" /></div>
              <div><label className="form-label">LinkedIn URL</label><input className="form-input" value={d.linkedin} onChange={e=>set("linkedin",e.target.value)} placeholder="https://linkedin.com/in/username" /></div>
              <div><label className="form-label">Twitter / X</label><input className="form-input" value={d.twitter} onChange={e=>set("twitter",e.target.value)} placeholder="@handle or full URL" /></div>
              <div style={{ background:"rgba(28,200,224,.06)", border:"1px solid rgba(28,200,224,.2)", borderRadius:8, padding:"14px 18px", marginTop:6 }}>
                <p style={{ color:"var(--cyan)", fontSize:".83rem", fontWeight:600, marginBottom:4 }}>🎉 Almost done!</p>
                <p style={{ color:"var(--muted)", fontSize:".8rem", lineHeight:1.7 }}>Click <strong style={{ color:"var(--text)" }}>Generate Portfolio</strong> and your site will be built from everything you've entered. You can always come back and edit.</p>
              </div>
            </div>
          )}

          {/* nav */}
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:28 }}>
            <button className="btn-ghost" onClick={()=>setStep(s=>s-1)} style={{ visibility: step===0?"hidden":"visible" }}>← Back</button>
            {step < STEPS.length-1
              ? <button className="btn-primary" onClick={()=>d.name.trim()||step>0?setStep(s=>s+1):null} style={{ opacity: step===0 && !d.name.trim()?0.5:1 }}>Continue →</button>
              : <button className="btn-primary" onClick={()=>onDone(d)}>Generate Portfolio ✦</button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── HELPERS ────────────────────────────────────────────────────────────── */
const initials = n => n.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin:"-40% 0px -40% 0px" }
    );
    ids.forEach(id => { const el=document.getElementById(id); if(el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.style.opacity=1; e.target.style.transform="translateY(0)"; }}),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".wr").forEach(el => {
      el.style.opacity=0; el.style.transform="translateY(36px)";
      el.style.transition="opacity .75s cubic-bezier(.22,1,.36,1), transform .75s cubic-bezier(.22,1,.36,1)";
      obs.observe(el);
    });
    return () => obs.disconnect();
  });
}

function TypeWriter({ words }) {
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[idx % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setTxt(word.slice(0, txt.length+1));
        if (txt.length+1 === word.length) setTimeout(()=>setDel(true), 1600);
      } else {
        setTxt(word.slice(0, txt.length-1));
        if (!txt.length) { setDel(false); setIdx(i=>i+1); }
      }
    }, del ? 55 : 95);
    return () => clearTimeout(t);
  }, [txt, del, idx, words]);
  return <span style={{ color:"var(--cyan)" }}>{txt}<span style={{ animation:"blink 1s infinite", borderRight:"2px solid var(--cyan)", marginLeft:2 }} /></span>;
}

/* ─── PORTFOLIO ──────────────────────────────────────────────────────────── */
const NAV_IDS    = ["home","about","projects","skills","experience","services","contact"];
const NAV_LABELS = ["Home","About","Projects","Skills","Experience","Services","Contact"];

function Portfolio({ data: d, onEdit }) {
  const active = useScrollSpy(NAV_IDS);
  useReveal();

  const skills   = d.skills   ? d.skills.split(",").map(s=>s.trim()).filter(Boolean)   : [];
  const services = d.services ? d.services.split("\n").map(s=>s.trim()).filter(Boolean) : [];
  const typeWords = d.title ? [d.title, "Problem Solver", "Clean Coder", "System Thinker"] : ["Developer"];

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  const [cf, setCf]     = useState({ name:"", email:"", message:"" });
  const [cst, setCst]   = useState("idle");
  const cfSet = k => e => setCf(p=>({...p,[k]:e.target.value}));
  const cfSubmit = e => { e.preventDefault(); setCst("sending"); setTimeout(()=>setCst("sent"),1800); };

  return (
    <div>
      {/* ── NAV ── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 48px", background:"rgba(11,22,40,.94)", backdropFilter:"blur(18px)", borderBottom:"1px solid var(--border)" }}>
        <span style={{ fontFamily:"var(--ff-h)", fontWeight:800, fontSize:"1.05rem", color:"var(--cyan)" }}>
          {d.name ? d.name.split(" ")[0].toLowerCase()+"." : "portfolio."}
        </span>
        <div className="hide-mobile" style={{ display:"flex", gap:28 }}>
          {NAV_IDS.map((id,i)=>(
            <button key={id} className={`nav-link${active===id?" active":""}`} onClick={()=>scrollTo(id)}>{NAV_LABELS[i]}</button>
          ))}
        </div>
        <button className="btn-primary" style={{ fontSize:".74rem", padding:"8px 18px" }} onClick={()=>scrollTo("contact")}>Hire Me</button>
      </nav>

      {/* ── HERO ── */}
      <section id="home" className="dot-bg" style={{ minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden", paddingTop:80 }}>
        <div className="blob" style={{ width:580, height:580, background:"rgba(28,200,224,0.07)", top:-140, right:-120, animation:"float 8s ease-in-out infinite" }} />
        <div className="blob" style={{ width:320, height:320, background:"rgba(160,98,46,0.06)", bottom:0, left:-60 }} />
        {/* organic wave */}
        <svg style={{ position:"absolute", right:0, top:0, height:"100%", opacity:.07, width:"35%" }} viewBox="0 0 400 900" preserveAspectRatio="none" fill="none">
          <path d="M400 0 C280 180,340 340,250 500 C160 660,310 760,180 900 L400 900 Z" fill="var(--cyan)" />
        </svg>

        <div className="hero-wrap" style={{ padding:"0 80px", width:"100%", maxWidth:1200, margin:"0 auto", position:"relative", zIndex:2 }}>
          <div style={{ display:"flex", alignItems:"center", gap:"clamp(36px, 6vw, 90px)", flexWrap:"wrap" }}>
            {/* text block */}
            <div style={{ flex:1, minWidth:260 }}>
              <p className="sec-label fade-up" style={{ animationDelay:".1s" }}>Available — {d.openTo}</p>
              <h1 className="hero-h1 fade-up" style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(2.5rem, 5.5vw, 4.8rem)", fontWeight:800, lineHeight:1.0, letterSpacing:"-.03em", marginBottom:16, animationDelay:".18s" }}>
                {d.name || "Your Name"}<br />
                <span style={{ fontWeight:400, fontSize:"75%", color:"var(--muted)", fontStyle:"italic" }}>
                  <TypeWriter words={typeWords} />
                </span>
              </h1>
              <p className="fade-up" style={{ color:"var(--muted)", fontSize:"clamp(.88rem, 1.4vw, 1.02rem)", lineHeight:1.8, maxWidth:460, marginBottom:34, animationDelay:".28s" }}>
                {d.tagline || d.bio?.slice(0,130) || "Building digital experiences that make a difference."}
              </p>
              <div className="fade-up" style={{ display:"flex", gap:12, flexWrap:"wrap", animationDelay:".36s" }}>
                <button className="btn-primary" onClick={()=>scrollTo("projects")}>View Projects →</button>
                <button className="btn-ghost"   onClick={()=>scrollTo("contact")}>Let's Talk</button>
              </div>
              {/* stats */}
              <div className="fade-up stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(3,auto)", gap:"20px 36px", marginTop:48, animationDelay:".44s", width:"fit-content" }}>
                {[
                  [d.yearsExp||"—", "Years Exp."],
                  [d.projects.filter(p=>p.name).length+"+", "Projects"],
                  [skills.length+"+", "Skills"],
                ].map(([n,l])=>(
                  <div key={l}>
                    <div style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.5rem, 2.8vw, 2.2rem)", fontWeight:800, color:"var(--cyan)", lineHeight:1 }}>{n}</div>
                    <div style={{ color:"var(--muted)", fontSize:".68rem", letterSpacing:".1em", textTransform:"uppercase", marginTop:3 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* avatar card */}
            <div className="fade-up" style={{ flexShrink:0, animationDelay:".32s" }}>
              <div style={{ position:"relative", width:220, height:260 }}>
                <div style={{ position:"absolute", top:-10, left:-10, width:32, height:32, borderTop:"2px solid var(--cyan)", borderLeft:"2px solid var(--cyan)", zIndex:3 }} />
                <div style={{ position:"absolute", bottom:-10, right:-10, width:32, height:32, borderBottom:"2px solid var(--coffee)", borderRight:"2px solid var(--coffee)", zIndex:3 }} />
                <div style={{ width:"100%", height:"100%", borderRadius:8, overflow:"hidden", background:"var(--card)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {d.avatar
                    ? <img src={d.avatar} alt={d.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={e=>{e.target.style.display="none";}} />
                    : <div style={{ fontFamily:"var(--ff-h)", fontSize:"3.5rem", fontWeight:800, color:"rgba(28,200,224,.3)" }}>{d.name ? initials(d.name) : "?"}</div>
                  }
                </div>
                {/* badge */}
                <div style={{ position:"absolute", bottom:-16, left:-16, background:"var(--cyan)", color:"var(--navy)", padding:"9px 14px", borderRadius:6, fontFamily:"var(--ff-h)", fontWeight:800, fontSize:".75rem", lineHeight:1.3, animation:"glow 3s ease-in-out infinite" }}>
                  {d.location || "Remote"}<br />
                  <span style={{ fontSize:".62rem", fontWeight:500, opacity:.8 }}>{d.openTo?.split("&")[0].trim()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
          <div style={{ width:1, height:44, background:"linear-gradient(to bottom, transparent, var(--cyan))", animation:"pulse 2s infinite" }} />
          <span style={{ color:"var(--muted)", fontSize:".62rem", letterSpacing:".2em", textTransform:"uppercase" }}>scroll</span>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="sec-pad" style={{ padding:"110px 80px", background:"var(--navy2)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div className="two-col wr" style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:70, alignItems:"center" }}>
            {/* photo */}
            <div style={{ position:"relative" }}>
              <div style={{ background:"var(--card)", borderRadius:10, border:"1px solid var(--border)", aspectRatio:"4/5", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", position:"relative" }}>
                {d.avatar
                  ? <img src={d.avatar} alt={d.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                  : <div style={{ textAlign:"center" }}>
                      <div style={{ fontFamily:"var(--ff-h)", fontSize:"5rem", fontWeight:800, color:"rgba(28,200,224,.15)" }}>{d.name?initials(d.name):"?"}</div>
                      <div style={{ color:"var(--muted)", fontSize:".8rem", marginTop:8 }}>{d.name||"Your Name"}</div>
                    </div>
                }
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(11,22,40,.55), transparent 55%)" }} />
              </div>
              <div style={{ position:"absolute", top:24, left:-18, width:3, height:"55%", background:"linear-gradient(to bottom, var(--cyan), transparent)", borderRadius:2 }} />
            </div>
            {/* text */}
            <div>
              <p className="sec-label">About Me</p>
              <h2 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.7rem, 2.8vw, 2.6rem)", fontWeight:700, lineHeight:1.1, marginBottom:22 }}>
                Who I am &amp;<br /><span style={{ color:"var(--cyan)" }}>what I do best</span>
              </h2>
              <p style={{ color:"var(--muted)", fontSize:".93rem", lineHeight:1.9, marginBottom:26 }}>
                {d.bio || "Your bio will appear here. Go back to Step 1 and add a short paragraph about yourself."}
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:30 }}>
                {[["Name",d.name||"—"],["Title",d.title||"—"],["Location",d.location||"—"],["Experience",d.yearsExp?d.yearsExp+"+ years":"—"],["Email",d.email||"—"],["Available for",d.openTo||"—"]].map(([k,v])=>(
                  <div key={k} style={{ borderLeft:"2px solid var(--border)", paddingLeft:14 }}>
                    <div style={{ color:"var(--muted)", fontSize:".66rem", textTransform:"uppercase", letterSpacing:".1em", marginBottom:3 }}>{k}</div>
                    <div style={{ fontSize:".86rem", fontWeight:500, wordBreak:"break-all" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:12 }}>
                <button className="btn-primary" onClick={()=>scrollTo("contact")}>Get In Touch</button>
                <button className="btn-ghost">Download CV</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="sec-pad" style={{ padding:"110px 80px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="wr" style={{ marginBottom:52 }}>
            <p className="sec-label">Selected Work</p>
            <h2 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.7rem, 2.8vw, 2.6rem)", fontWeight:700, lineHeight:1.1 }}>Projects I'm <span style={{ color:"var(--cyan)" }}>proud of</span></h2>
          </div>
          <div className="three-col" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:18 }}>
            {d.projects.filter(p=>p.name).length > 0
              ? d.projects.filter(p=>p.name).map((p,i)=>(
                  <div key={i} className="proj-card wr">
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                      <div>
                        <span style={{ color:"var(--cyan)", fontSize:".68rem", fontFamily:"var(--ff-h)", fontWeight:700, letterSpacing:".1em", textTransform:"uppercase" }}>{p.year||"2024"}</span>
                        <h3 style={{ fontFamily:"var(--ff-h)", fontSize:"1.15rem", fontWeight:700, marginTop:3, lineHeight:1.2 }}>{p.name}</h3>
                        {p.role && <p style={{ color:"var(--coffee)", fontSize:".76rem", fontWeight:600, marginTop:2 }}>{p.role}</p>}
                      </div>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener" style={{ width:32, height:32, borderRadius:"50%", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--cyan)", fontSize:".88rem", flexShrink:0, transition:"all .2s" }}
                          onMouseEnter={e=>{e.currentTarget.style.background="var(--glow)"; e.currentTarget.style.borderColor="var(--cyan)";}}
                          onMouseLeave={e=>{e.currentTarget.style.background="none"; e.currentTarget.style.borderColor="var(--border)";}}>
                          ↗
                        </a>
                      )}
                    </div>
                    <p style={{ color:"var(--muted)", fontSize:".84rem", lineHeight:1.78, marginBottom:16 }}>{p.desc}</p>
                    {p.tech && (
                      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                        {p.tech.split(",").map(t=>t.trim()).filter(Boolean).map(t=>(
                          <span key={t} className="skill-pill" style={{ fontSize:".66rem", padding:"3px 10px" }}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              : (
                <div style={{ gridColumn:"1/-1", textAlign:"center", color:"var(--muted)", padding:"60px 20px", border:"1px dashed var(--border)", borderRadius:10 }}>
                  No projects added — go back to Step 3 to add some.
                </div>
              )
            }
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="sec-pad" style={{ padding:"110px 80px", background:"var(--navy2)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div className="wr" style={{ marginBottom:48 }}>
            <p className="sec-label">Tech Arsenal</p>
            <h2 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.7rem, 2.8vw, 2.6rem)", fontWeight:700 }}>Skills &amp; <span style={{ color:"var(--cyan)" }}>Technologies</span></h2>
          </div>
          <div className="wr" style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
            {skills.length > 0
              ? skills.map((s,i)=><span key={i} className="skill-pill" style={{ fontSize:".82rem", padding:"8px 18px" }}>{s}</span>)
              : <p style={{ color:"var(--muted)" }}>Add your skills in Step 2 to see them here.</p>
            }
          </div>
          {skills.length > 0 && (
            <div className="wr" style={{ marginTop:44, display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(168px, 1fr))", gap:14 }}>
              {[["🧠","Problem Solving"],["🤝","Collaboration"],["🚀","Fast Shipping"],["🔍","Code Quality"],["🌐","Remote Ready"],["📐","System Design"]].map(([icon,label])=>(
                <div key={label} style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:"16px 18px", display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:"1.2rem" }}>{icon}</span>
                  <span style={{ fontSize:".8rem", fontWeight:600 }}>{label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="sec-pad" style={{ padding:"110px 80px" }}>
        <div style={{ maxWidth:880, margin:"0 auto" }}>
          <div className="wr" style={{ marginBottom:52 }}>
            <p className="sec-label">Career</p>
            <h2 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.7rem, 2.8vw, 2.6rem)", fontWeight:700 }}>Work <span style={{ color:"var(--cyan)" }}>Experience</span></h2>
          </div>
          <div style={{ paddingLeft:24, position:"relative" }}>
            <div className="tl-line" />
            {d.experience.filter(e=>e.company).length > 0
              ? d.experience.filter(e=>e.company).map((e,i)=>(
                  <div key={i} className="wr" style={{ marginBottom:46, position:"relative" }}>
                    <div className="tl-dot" />
                    <div style={{ color:"var(--cyan)", fontSize:".7rem", fontFamily:"var(--ff-h)", fontWeight:700, letterSpacing:".12em", textTransform:"uppercase", marginBottom:6 }}>{e.period}</div>
                    <h3 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.05rem, 2vw, 1.35rem)", fontWeight:700, lineHeight:1.2, marginBottom:3 }}>{e.role}</h3>
                    <div style={{ color:"var(--coffee)", fontSize:".84rem", fontWeight:600, marginBottom:10 }}>{e.company}</div>
                    <p style={{ color:"var(--muted)", fontSize:".86rem", lineHeight:1.8 }}>{e.desc}</p>
                  </div>
                ))
              : <p style={{ color:"var(--muted)", fontSize:".9rem", paddingLeft:16 }}>Add experience in Step 4 to see it here.</p>
            }
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      {services.length > 0 && (
        <section id="services" className="sec-pad" style={{ padding:"110px 80px", background:"var(--navy2)" }}>
          <div style={{ maxWidth:1100, margin:"0 auto" }}>
            <div className="wr" style={{ marginBottom:48 }}>
              <p className="sec-label">What I Do</p>
              <h2 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.7rem, 2.8vw, 2.6rem)", fontWeight:700 }}>Services &amp; <span style={{ color:"var(--cyan)" }}>Expertise</span></h2>
            </div>
            <div className="three-col" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(270px, 1fr))", gap:14 }}>
              {services.map((s,i)=>(
                <div key={i} className="wr" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:8, padding:"26px 22px", transition:"all .3s" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(28,200,224,.4)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";}}>
                  <div style={{ width:38, height:38, borderRadius:8, background:"rgba(28,200,224,.08)", border:"1px solid rgba(28,200,224,.18)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14, fontSize:"1.05rem" }}>
                    {["⚡","🔗","☁️","📱","🛠","🤖","🎨","📊","🔐"][i]||"⚡"}
                  </div>
                  <h3 style={{ fontFamily:"var(--ff-h)", fontSize:".98rem", fontWeight:700, marginBottom:8 }}>{s}</h3>
                  <p style={{ color:"var(--muted)", fontSize:".78rem", lineHeight:1.7 }}>Professional {s.toLowerCase()} delivered with quality and attention to detail.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CONTACT ── */}
      <section id="contact" className="sec-pad" style={{ padding:"110px 80px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div className="wr" style={{ marginBottom:52 }}>
            <p className="sec-label">Contact</p>
            <h2 style={{ fontFamily:"var(--ff-h)", fontSize:"clamp(1.7rem, 2.8vw, 2.6rem)", fontWeight:700 }}>Let's build <span style={{ color:"var(--cyan)" }}>something together</span></h2>
          </div>
          <div className="two-col wr" style={{ display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:56 }}>
            {/* info */}
            <div>
              <p style={{ color:"var(--muted)", fontSize:".9rem", lineHeight:1.9, marginBottom:34 }}>
                Have a project in mind or want to chat? I respond within 24 hours.
              </p>
              <div style={{ display:"flex", flexDirection:"column", gap:20, marginBottom:36 }}>
                {[[d.email,"📧","Email",`mailto:${d.email}`],[d.location,"📍","Location",null],[d.phone,"📞","Phone",`tel:${d.phone}`]].filter(([v])=>v).map(([v,ic,label,href])=>(
                  <div key={label} style={{ display:"flex", gap:12, alignItems:"center" }}>
                    <div style={{ width:40, height:40, borderRadius:8, background:"var(--card)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.05rem", flexShrink:0 }}>{ic}</div>
                    <div>
                      <div style={{ color:"var(--muted)", fontSize:".63rem", textTransform:"uppercase", letterSpacing:".1em", marginBottom:2 }}>{label}</div>
                      {href ? <a href={href} style={{ fontSize:".86rem", fontWeight:500, color:"var(--cyan)" }}>{v}</a> : <div style={{ fontSize:".86rem", fontWeight:500 }}>{v}</div>}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {[["GitHub",d.github],["LinkedIn",d.linkedin],["Twitter",d.twitter]].filter(([,u])=>u).map(([label,url])=>(
                  <a key={label} href={url} target="_blank" rel="noopener" style={{ background:"var(--card)", border:"1px solid var(--border)", color:"var(--text)", padding:"8px 16px", borderRadius:4, fontSize:".76rem", fontWeight:600, transition:"all .2s" }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--cyan)"; e.currentTarget.style.color="var(--cyan)";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text)";}}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
            {/* form */}
            <div style={{ background:"var(--panel)", border:"1px solid var(--border)", borderRadius:10, padding:"clamp(22px, 3.5vw, 34px)" }}>
              {cst === "sent" ? (
                <div style={{ textAlign:"center", padding:"36px 0" }}>
                  <div style={{ fontSize:"2.2rem", marginBottom:14 }}>✅</div>
                  <h3 style={{ fontFamily:"var(--ff-h)", fontSize:"1.3rem", marginBottom:8 }}>Message Sent!</h3>
                  <p style={{ color:"var(--muted)", fontSize:".86rem" }}>Thanks for reaching out. I'll reply soon.</p>
                  <button className="btn-ghost" style={{ marginTop:22, fontSize:".76rem", padding:"8px 18px" }} onClick={()=>{setCst("idle"); setCf({name:"",email:"",message:""});}}>Send another</button>
                </div>
              ) : (
                <form onSubmit={cfSubmit} style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                    <div>
                      <label className="form-label">Name</label>
                      <input className="contact-input" required value={cf.name} onChange={cfSet("name")} placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="form-label">Email</label>
                      <input className="contact-input" type="email" required value={cf.email} onChange={cfSet("email")} placeholder="you@email.com" />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Message</label>
                    <textarea className="contact-input" rows={5} required value={cf.message} onChange={cfSet("message")} style={{ resize:"vertical" }} placeholder={`Hi ${d.name?.split(" ")[0]||"there"}, I'd like to talk about...`} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, width:"100%" }}>
                    {cst === "sending"
                      ? <><span style={{ width:13, height:13, border:"2px solid rgba(11,22,40,.4)", borderTopColor:"var(--navy)", borderRadius:"50%", animation:"spin .8s linear infinite", display:"inline-block" }} />Sending…</>
                      : "Send Message →"
                    }
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop:"1px solid var(--border)", padding:"26px 48px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <span style={{ fontFamily:"var(--ff-h)", fontWeight:800, fontSize:".92rem", color:"var(--cyan)" }}>{d.name?d.name.split(" ")[0].toLowerCase()+".":"portfolio."}</span>
        <span style={{ color:"var(--muted)", fontSize:".75rem" }}>© {new Date().getFullYear()} {d.name||"Portfolio"} — All rights reserved</span>
        <button className="btn-ghost" style={{ fontSize:".7rem", padding:"6px 14px" }} onClick={onEdit}>✏ Edit Info</button>
      </footer>
    </div>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────────────────── */
export default function App() {
  const [data, setData] = useState(null);
  return (
    <>
      <style>{CSS}</style>
      {data
        ? <Portfolio data={data} onEdit={()=>{ setData(null); window.scrollTo({top:0}); }} />
        : <Wizard onDone={d=>{ setData(d); window.scrollTo({top:0,behavior:"smooth"}); }} />
      }
    </>
  );
}
