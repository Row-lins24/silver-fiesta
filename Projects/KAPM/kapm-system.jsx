import { useState, useEffect, useRef } from "react";

// ─── Colour Tokens ───────────────────────────────────────────────────────────
const C = {
  greenDark: "#1B4332",
  greenMid: "#2D6A4F",
  greenLight: "#52B788",
  greenPale: "#D8F3DC",
  cream: "#F8F4EC",
  tan: "#E8DFC8",
  tanDark: "#C8B99A",
  grey: "#6B7280",
  greyLight: "#F1EDE4",
  greyDark: "#374151",
  white: "#FDFCF9",
  shadow: "rgba(27,67,50,0.12)",
};

// ─── Global CSS injected once ─────────────────────────────────────────────────
const GlobalStyle = () => {
  useEffect(() => {
    const id = "kapm-global";
    if (document.getElementById(id)) return;
    const el = document.createElement("style");
    el.id = id;
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=DM+Sans:wght@300;400;500;600&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin:0; padding:0; }
      body { font-family: 'DM Sans', sans-serif; background: ${C.cream}; color: ${C.greyDark}; }
      ::-webkit-scrollbar { width:6px; }
      ::-webkit-scrollbar-track { background: ${C.tan}; }
      ::-webkit-scrollbar-thumb { background: ${C.greenMid}; border-radius:3px; }
      .fade-in { animation: fadeIn .4s ease both; }
      @keyframes fadeIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
      .slide-in { animation: slideIn .35s cubic-bezier(.4,0,.2,1) both; }
      @keyframes slideIn { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:none} }
      .card-hover { transition: transform .2s, box-shadow .2s; }
      .card-hover:hover { transform:translateY(-3px); box-shadow:0 12px 32px ${C.shadow}; }
      .btn { cursor:pointer; border:none; font-family:'DM Sans',sans-serif; font-weight:500; transition: all .2s; }
      .btn:active { transform:scale(.97); }
      input, select, textarea { font-family:'DM Sans',sans-serif; }
      .tag { display:inline-block; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; letter-spacing:.5px; }
    `;
    document.head.appendChild(el);
  }, []);
  return null;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const Avatar = ({ name, size = 36 }) => {
  const initials = name?.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase() || "?";
  const hue = (name?.charCodeAt(0) || 65) % 360;
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `hsl(${hue},40%,35%)`,
      color: "#fff", display: "flex", alignItems: "center",
      justifyContent: "center", fontSize: size * 0.36,
      fontWeight: 600, flexShrink: 0,
    }}>{initials}</div>
  );
};

const Badge = ({ label, color = C.greenMid }) => (
  <span className="tag" style={{ background: color + "22", color }}>{label}</span>
);

const Card = ({ children, style = {}, className = "" }) => (
  <div className={`card-hover ${className}`} style={{
    background: C.white, borderRadius: 16,
    border: `1px solid ${C.tan}`,
    boxShadow: `0 2px 12px ${C.shadow}`,
    padding: 24, ...style,
  }}>{children}</div>
);

const StatCard = ({ icon, label, value, delta, color = C.greenMid }) => (
  <Card style={{ display:"flex", gap:16, alignItems:"center", padding:"20px 24px" }}>
    <div style={{
      width:52, height:52, borderRadius:14,
      background: color + "18", display:"flex",
      alignItems:"center", justifyContent:"center",
      fontSize:24, flexShrink:0,
    }}>{icon}</div>
    <div>
      <div style={{ fontSize:13, color:C.grey, marginBottom:2 }}>{label}</div>
      <div style={{ fontSize:26, fontWeight:700, fontFamily:"'Playfair Display',serif", color:C.greenDark }}>{value}</div>
      {delta && <div style={{ fontSize:12, color: delta.startsWith("+") ? C.greenLight : "#ef4444", marginTop:1 }}>{delta} this month</div>}
    </div>
  </Card>
);

const Btn = ({ children, onClick, variant="primary", size="md", style={} }) => {
  const styles = {
    primary: { background:C.greenMid, color:"#fff" },
    outline: { background:"transparent", color:C.greenMid, border:`1.5px solid ${C.greenMid}` },
    ghost: { background:"transparent", color:C.grey },
    danger: { background:"#fee2e2", color:"#dc2626" },
  };
  const sizes = { sm:{padding:"6px 14px",fontSize:13}, md:{padding:"10px 20px",fontSize:14}, lg:{padding:"13px 28px",fontSize:15} };
  return (
    <button className="btn" onClick={onClick} style={{
      borderRadius:10, ...styles[variant], ...sizes[size],
      ...style,
    }}>{children}</button>
  );
};

const Input = ({ label, type="text", value, onChange, placeholder, icon }) => (
  <div style={{ marginBottom:16 }}>
    {label && <label style={{ display:"block", fontSize:13, fontWeight:500, color:C.greyDark, marginBottom:6 }}>{label}</label>}
    <div style={{ position:"relative" }}>
      {icon && <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:16 }}>{icon}</span>}
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width:"100%", padding: icon ? "10px 12px 10px 38px" : "10px 14px",
          border:`1.5px solid ${C.tan}`, borderRadius:10,
          background:C.white, fontSize:14, color:C.greyDark,
          outline:"none", transition:"border .2s",
        }}
        onFocus={e => e.target.style.borderColor = C.greenMid}
        onBlur={e => e.target.style.borderColor = C.tan}
      />
    </div>
  </div>
);

// ─── Data Seeds ───────────────────────────────────────────────────────────────
const MEMBERS = [
  { id:1, name:"Alice Mwangi", role:"Member", status:"Active", joined:"2023-03-12", specialty:"Project Management", plan:"Premium", referrals:4 },
  { id:2, name:"Brian Ochieng", role:"Member", status:"Active", joined:"2023-07-01", specialty:"Civil Engineering", plan:"Standard", referrals:2 },
  { id:3, name:"Carol Wanjiku", role:"Admin", status:"Active", joined:"2022-11-20", specialty:"Architecture", plan:"Premium", referrals:7 },
  { id:4, name:"David Kariuki", role:"Member", status:"Expired", joined:"2022-05-18", specialty:"Quantity Surveying", plan:"Standard", referrals:0 },
  { id:5, name:"Esther Njoroge", role:"Member", status:"Active", joined:"2024-01-09", specialty:"Electrical Engineering", plan:"Premium", referrals:3 },
  { id:6, name:"Felix Mutua", role:"Guest", status:"Pending", joined:"2024-06-15", specialty:"Structural Engineering", plan:"—", referrals:0 },
];

const EVENTS = [
  { id:1, title:"Project Management Masterclass", type:"Training", date:"2025-08-15", location:"Nairobi CBD", capacity:50, registered:38, status:"Upcoming", price:"KES 2,500", facilitator:"Carol Wanjiku" },
  { id:2, title:"Annual KAPM Conference 2025", type:"Conference", date:"2025-09-20", location:"Safari Park Hotel", capacity:200, registered:142, status:"Upcoming", price:"KES 5,000", facilitator:"Various" },
  { id:3, title:"AutoCAD Fundamentals Workshop", type:"Workshop", date:"2025-07-30", location:"Virtual (Zoom)", capacity:30, registered:30, status:"Full", price:"Free", facilitator:"Brian Ochieng" },
  { id:4, title:"Leadership in Construction Webinar", type:"Webinar", date:"2025-06-10", location:"Virtual", capacity:100, registered:86, status:"Completed", price:"Free", facilitator:"Alice Mwangi" },
];

const JOBS = [
  { id:1, title:"Senior Project Manager", company:"Buildex Kenya", location:"Nairobi", type:"Full-time", deadline:"2025-08-30", salary:"KES 180K–220K" },
  { id:2, title:"Quantity Surveyor", company:"HorizonCon Ltd", location:"Mombasa", type:"Contract", deadline:"2025-08-15", salary:"KES 80K–120K" },
  { id:3, title:"Site Engineer", company:"Infratech Africa", location:"Kisumu", type:"Full-time", deadline:"2025-09-01", salary:"KES 90K–130K" },
  { id:4, title:"Architectural Drafter", company:"Nairobi Design Hub", location:"Nairobi", type:"Part-time", deadline:"2025-07-31", salary:"KES 50K–70K" },
];

const RESOURCES = [
  { id:1, title:"KAPM Membership Handbook 2025", type:"PDF", size:"2.4 MB", category:"Policy", downloads:124 },
  { id:2, title:"Project Proposal Template", type:"DOCX", size:"850 KB", category:"Template", downloads:89 },
  { id:3, title:"Construction Cost Estimator", type:"XLSX", size:"1.1 MB", category:"Tool", downloads:67 },
  { id:4, title:"Safety Management Guidelines", type:"PDF", size:"3.2 MB", category:"Guideline", downloads:210 },
  { id:5, title:"CPD Requirements 2025", type:"PDF", size:"640 KB", category:"Policy", downloads:45 },
];

const REFERRALS = [
  { id:1, referred:"Felix Mutua", date:"2024-06-15", status:"Converted", reward:"KES 500", code:"ALICE-REF" },
  { id:2, referred:"Grace Kimani", date:"2024-05-20", status:"Pending", reward:"—", code:"ALICE-REF" },
  { id:3, referred:"Henry Oloo", date:"2024-04-10", status:"Converted", reward:"KES 500", code:"ALICE-REF" },
];

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const NAV = [
  { key:"dashboard", icon:"⊞", label:"Dashboard" },
  { key:"members", icon:"👥", label:"Members" },
  { key:"events", icon:"📅", label:"Events & Training" },
  { key:"jobs", icon:"💼", label:"Job Board" },
  { key:"resources", icon:"📁", label:"Resources" },
  { key:"referrals", icon:"🔗", label:"Referrals" },
  { key:"forums", icon:"💬", label:"Forums" },
  { key:"reports", icon:"📊", label:"Reports" },
];

const Sidebar = ({ active, setActive, collapsed, setCollapsed, user }) => (
  <aside style={{
    width: collapsed ? 68 : 240,
    background: C.greenDark,
    height: "100vh", position:"fixed", left:0, top:0,
    display:"flex", flexDirection:"column",
    transition:"width .28s cubic-bezier(.4,0,.2,1)",
    zIndex:100, overflowX:"hidden",
  }}>
    {/* Logo */}
    <div style={{ padding: collapsed ? "24px 16px" : "24px 20px", display:"flex", alignItems:"center", gap:12, borderBottom:`1px solid ${C.greenMid}` }}>
      <div style={{
        width:36, height:36, borderRadius:10, background:C.greenLight,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:18, flexShrink:0, fontWeight:700, color:C.greenDark,
      }}>K</div>
      {!collapsed && (
        <div>
          <div style={{ color:"#fff", fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:16, lineHeight:1.1 }}>KAPM</div>
          <div style={{ color:C.greenPale, fontSize:10, letterSpacing:1 }}>PORTAL</div>
        </div>
      )}
    </div>

    {/* Nav Items */}
    <nav style={{ flex:1, padding:"12px 10px", overflowY:"auto" }}>
      {NAV.map(({ key, icon, label }) => {
        const on = active === key;
        return (
          <button key={key} className="btn" onClick={() => setActive(key)} style={{
            width:"100%", display:"flex", alignItems:"center", gap:12,
            padding: collapsed ? "12px 14px" : "11px 14px",
            borderRadius:10, marginBottom:2,
            background: on ? C.greenMid : "transparent",
            color: on ? "#fff" : C.greenPale,
            fontSize:14, justifyContent: collapsed ? "center" : "flex-start",
            transition:"all .18s",
          }}
            title={collapsed ? label : ""}
          >
            <span style={{ fontSize:17, flexShrink:0 }}>{icon}</span>
            {!collapsed && <span>{label}</span>}
            {!collapsed && on && <span style={{ marginLeft:"auto", width:6, height:6, borderRadius:"50%", background:C.greenLight }} />}
          </button>
        );
      })}
    </nav>

    {/* User + Collapse */}
    <div style={{ padding: "12px 10px", borderTop:`1px solid ${C.greenMid}` }}>
      {!collapsed && (
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px", marginBottom:6 }}>
          <Avatar name={user.name} size={32} />
          <div>
            <div style={{ color:"#fff", fontSize:13, fontWeight:500 }}>{user.name}</div>
            <div style={{ color:C.greenPale, fontSize:11 }}>{user.role}</div>
          </div>
        </div>
      )}
      <button className="btn" onClick={() => setCollapsed(!collapsed)} style={{
        width:"100%", padding:"10px 14px", borderRadius:10,
        background:"transparent", color:C.greenPale,
        display:"flex", alignItems:"center", justifyContent: collapsed ? "center" : "flex-end",
        fontSize:16,
      }}>{collapsed ? "▶" : "◀"}</button>
    </div>
  </aside>
);

// ─── Top Bar ──────────────────────────────────────────────────────────────────
const TopBar = ({ title, user }) => (
  <header style={{
    background:C.white, borderBottom:`1px solid ${C.tan}`,
    padding:"0 28px", height:64,
    display:"flex", alignItems:"center", justifyContent:"space-between",
  }}>
    <div>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, color:C.greenDark, fontWeight:700 }}>{title}</h1>
    </div>
    <div style={{ display:"flex", alignItems:"center", gap:16 }}>
      <button className="btn" style={{ position:"relative", background:C.greyLight, borderRadius:10, padding:"8px 12px", fontSize:18 }}>
        🔔
        <span style={{
          position:"absolute", top:5, right:5, width:8, height:8,
          borderRadius:"50%", background:"#ef4444",
        }} />
      </button>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <Avatar name={user.name} size={36} />
        <div>
          <div style={{ fontSize:13, fontWeight:600, color:C.greyDark }}>{user.name}</div>
          <div style={{ fontSize:11, color:C.grey }}>{user.role}</div>
        </div>
      </div>
    </div>
  </header>
);

// ─── Pages ────────────────────────────────────────────────────────────────────

// Dashboard
const Dashboard = ({ user }) => (
  <div className="fade-in">
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:24 }}>
      <StatCard icon="👥" label="Total Members" value="1,248" delta="+34" />
      <StatCard icon="✅" label="Active Subscriptions" value="1,092" delta="+21" color={C.greenLight} />
      <StatCard icon="📅" label="Events This Month" value="6" delta="+2" color="#d97706" />
      <StatCard icon="💼" label="Open Positions" value="14" delta="+5" color="#7c3aed" />
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20, marginBottom:20 }}>
      {/* Activity Feed */}
      <Card>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
          <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:17 }}>Recent Activity</h3>
          <Badge label="Live" color={C.greenLight} />
        </div>
        {[
          { icon:"👤", text:"Felix Mutua registered as Guest", time:"2m ago" },
          { icon:"💳", text:"Brian Ochieng renewed Premium plan", time:"15m ago" },
          { icon:"📅", text:"'AutoCAD Workshop' is now full", time:"1h ago" },
          { icon:"🔗", text:"Alice Mwangi earned referral reward", time:"3h ago" },
          { icon:"📄", text:"New resource uploaded: CPD Requirements 2025", time:"5h ago" },
        ].map((item, i) => (
          <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", padding:"10px 0", borderBottom: i<4 ? `1px solid ${C.greyLight}`:undefined }}>
            <div style={{ width:34, height:34, borderRadius:10, background:C.greyLight, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>{item.icon}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, color:C.greyDark }}>{item.text}</div>
              <div style={{ fontSize:11, color:C.grey, marginTop:2 }}>{item.time}</div>
            </div>
          </div>
        ))}
      </Card>

      {/* Quick Actions */}
      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        <Card>
          <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:17, marginBottom:16 }}>Quick Actions</h3>
          {[
            { icon:"➕", label:"Add Member" },
            { icon:"📅", label:"Create Event" },
            { icon:"📄", label:"Upload Resource" },
            { icon:"📢", label:"Send Newsletter" },
          ].map((a, i) => (
            <button key={i} className="btn card-hover" style={{
              width:"100%", display:"flex", gap:10, alignItems:"center",
              padding:"10px 14px", borderRadius:10,
              background:C.greyLight, color:C.greyDark,
              fontSize:13, marginBottom:8, textAlign:"left",
              border:`1px solid ${C.tan}`,
            }}>
              <span>{a.icon}</span>{a.label}
            </button>
          ))}
        </Card>
        <Card style={{ background: `linear-gradient(135deg, ${C.greenDark}, ${C.greenMid})`, border:"none" }}>
          <div style={{ color:"#fff" }}>
            <div style={{ fontSize:12, color:C.greenPale, marginBottom:4 }}>YOUR REFERRAL CODE</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:22, marginBottom:8, letterSpacing:2 }}>ALICE-REF</div>
            <div style={{ fontSize:12, color:C.greenPale, marginBottom:14 }}>Earn KES 500 per successful referral</div>
            <Btn variant="outline" size="sm" style={{ color:C.greenPale, borderColor:C.greenPale }}>Copy Link</Btn>
          </div>
        </Card>
      </div>
    </div>

    {/* Upcoming Events Strip */}
    <Card>
      <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:17, marginBottom:16 }}>Upcoming Events</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:14 }}>
        {EVENTS.filter(e => e.status==="Upcoming").map(ev => (
          <div key={ev.id} style={{
            padding:16, borderRadius:12, background:C.greyLight,
            border:`1px solid ${C.tan}`,
          }}>
            <Badge label={ev.type} color={C.greenMid} />
            <div style={{ fontWeight:600, color:C.greyDark, fontSize:14, margin:"8px 0 4px" }}>{ev.title}</div>
            <div style={{ fontSize:12, color:C.grey }}>📅 {ev.date}</div>
            <div style={{ fontSize:12, color:C.grey }}>📍 {ev.location}</div>
            <div style={{ marginTop:10 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:C.grey, marginBottom:4 }}>
                <span>{ev.registered}/{ev.capacity} registered</span>
                <span>{Math.round(ev.registered/ev.capacity*100)}%</span>
              </div>
              <div style={{ height:4, background:C.tan, borderRadius:2 }}>
                <div style={{ height:"100%", width:`${ev.registered/ev.capacity*100}%`, background:C.greenLight, borderRadius:2 }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// Members
const Members = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = MEMBERS.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) &&
    (filter==="All" || m.status===filter)
  );

  const statusColor = { Active:C.greenMid, Expired:"#dc2626", Pending:"#d97706" };

  return (
    <div className="fade-in">
      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
        <div style={{ flex:1, minWidth:200 }}>
          <Input placeholder="🔍  Search members…" value={search} onChange={setSearch} />
        </div>
        {["All","Active","Expired","Pending"].map(f => (
          <Btn key={f} variant={filter===f?"primary":"outline"} size="sm" onClick={() => setFilter(f)}>{f}</Btn>
        ))}
        <Btn variant="primary" size="sm">+ Add Member</Btn>
      </div>

      <Card style={{ padding:0, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:C.greyLight, borderBottom:`1px solid ${C.tan}` }}>
              {["Member","Specialty","Plan","Role","Status","Referrals","Actions"].map(h => (
                <th key={h} style={{ padding:"13px 16px", textAlign:"left", fontSize:12, fontWeight:600, color:C.grey, letterSpacing:.4 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <tr key={m.id} style={{ borderBottom:`1px solid ${C.greyLight}`, background: i%2===0 ? C.white : C.cream }}>
                <td style={{ padding:"13px 16px" }}>
                  <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                    <Avatar name={m.name} size={34} />
                    <div>
                      <div style={{ fontWeight:600, fontSize:14, color:C.greyDark }}>{m.name}</div>
                      <div style={{ fontSize:11, color:C.grey }}>Joined {m.joined}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding:"13px 16px", fontSize:13, color:C.grey }}>{m.specialty}</td>
                <td style={{ padding:"13px 16px" }}><Badge label={m.plan} color={m.plan==="Premium"?C.greenMid:C.grey} /></td>
                <td style={{ padding:"13px 16px" }}><Badge label={m.role} color={m.role==="Admin"?"#7c3aed":C.grey} /></td>
                <td style={{ padding:"13px 16px" }}>
                  <span style={{ display:"flex", alignItems:"center", gap:6, fontSize:13 }}>
                    <span style={{ width:7, height:7, borderRadius:"50%", background:statusColor[m.status]||C.grey }} />
                    <span style={{ color:statusColor[m.status] }}>{m.status}</span>
                  </span>
                </td>
                <td style={{ padding:"13px 16px", fontSize:13, color:C.greyDark, textAlign:"center" }}>{m.referrals}</td>
                <td style={{ padding:"13px 16px" }}>
                  <div style={{ display:"flex", gap:6 }}>
                    <Btn variant="outline" size="sm">View</Btn>
                    <Btn variant="ghost" size="sm">Edit</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// Events
const Events = () => {
  const [tab, setTab] = useState("list");
  const statusColor = { Upcoming:C.greenMid, Full:"#d97706", Completed:C.grey };

  return (
    <div className="fade-in">
      <div style={{ display:"flex", gap:12, marginBottom:20, justifyContent:"space-between", flexWrap:"wrap" }}>
        <div style={{ display:"flex", gap:8 }}>
          {["list","calendar"].map(t => (
            <Btn key={t} variant={tab===t?"primary":"outline"} size="sm" onClick={()=>setTab(t)}>
              {t==="list"?"📋 List":"🗓 Calendar"}
            </Btn>
          ))}
        </div>
        <Btn variant="primary" size="sm">+ Create Event</Btn>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:18 }}>
        {EVENTS.map(ev => (
          <Card key={ev.id} style={{ padding:0, overflow:"hidden" }}>
            <div style={{ height:6, background: statusColor[ev.status] || C.greenMid }} />
            <div style={{ padding:20 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                <Badge label={ev.type} color={C.greenMid} />
                <Badge label={ev.status} color={statusColor[ev.status]} />
              </div>
              <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:16, marginBottom:12 }}>{ev.title}</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:14 }}>
                {[
                  ["📅", ev.date], ["📍", ev.location],
                  ["🎓", ev.facilitator], ["💰", ev.price],
                ].map(([ico, val], i) => (
                  <div key={i} style={{ fontSize:12, color:C.grey, display:"flex", gap:6, alignItems:"center" }}>
                    <span>{ico}</span><span>{val}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:C.grey, marginBottom:5 }}>
                  <span>Registrations</span>
                  <span style={{ fontWeight:600, color:C.greyDark }}>{ev.registered} / {ev.capacity}</span>
                </div>
                <div style={{ height:6, background:C.tan, borderRadius:3 }}>
                  <div style={{ height:"100%", width:`${ev.registered/ev.capacity*100}%`, borderRadius:3, background: ev.registered>=ev.capacity ? "#d97706" : C.greenLight }} />
                </div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <Btn variant="primary" size="sm" style={{ flex:1 }} >Register</Btn>
                <Btn variant="outline" size="sm">Details</Btn>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Features Grid */}
      <Card style={{ marginTop:20 }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:17, marginBottom:16 }}>Event Management Features</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12 }}>
          {[
            { icon:"🎫","label":"Ticketing & M-Pesa" },
            { icon:"📹","label":"Zoom Integration" },
            { icon:"🏆","label":"Certificate Generation" },
            { icon:"📊","label":"Attendance Tracking" },
            { icon:"⭐","label":"Feedback System" },
            { icon:"📤","label":"Resource Sharing" },
          ].map((f, i) => (
            <div key={i} style={{ padding:"14px 16px", borderRadius:10, background:C.greyLight, border:`1px solid ${C.tan}`, display:"flex", gap:10, alignItems:"center" }}>
              <span style={{ fontSize:20 }}>{f.icon}</span>
              <span style={{ fontSize:13, fontWeight:500, color:C.greyDark }}>{f.label}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// Jobs
const Jobs = () => {
  const typeColor = { "Full-time":C.greenMid, "Contract":"#7c3aed", "Part-time":"#d97706" };
  return (
    <div className="fade-in">
      <div style={{ display:"flex", gap:12, marginBottom:20 }}>
        <div style={{ flex:1 }}>
          <Input placeholder="🔍  Search jobs…" value="" onChange={()=>{}} />
        </div>
        <Btn variant="primary" size="sm">+ Post Job</Btn>
      </div>
      <div style={{ display:"grid", gap:14 }}>
        {JOBS.map(j => (
          <Card key={j.id} style={{ display:"flex", gap:18, alignItems:"center", padding:"18px 22px" }}>
            <div style={{ width:50, height:50, borderRadius:12, background:C.greyLight, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🏢</div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:5 }}>
                <div style={{ fontWeight:700, fontSize:15, color:C.greyDark }}>{j.title}</div>
                <Badge label={j.type} color={typeColor[j.type]} />
              </div>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
                <span style={{ fontSize:13, color:C.grey }}>🏢 {j.company}</span>
                <span style={{ fontSize:13, color:C.grey }}>📍 {j.location}</span>
                <span style={{ fontSize:13, color:C.grey }}>💰 {j.salary}</span>
                <span style={{ fontSize:13, color:C.grey }}>⏰ Deadline: {j.deadline}</span>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, flexShrink:0 }}>
              <Btn variant="primary" size="sm">Apply</Btn>
              <Btn variant="outline" size="sm">Save</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Resources
const Resources = () => {
  const typeColor = { PDF:"#dc2626", DOCX:"#2563eb", XLSX:"#16a34a", ZIP:"#d97706" };
  const cats = ["All", "Policy", "Template", "Tool", "Guideline"];
  const [cat, setCat] = useState("All");
  const filtered = RESOURCES.filter(r => cat==="All" || r.category===cat);

  return (
    <div className="fade-in">
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {cats.map(c => (
          <Btn key={c} variant={cat===c?"primary":"outline"} size="sm" onClick={()=>setCat(c)}>{c}</Btn>
        ))}
        <Btn variant="primary" size="sm" style={{ marginLeft:"auto" }}>+ Upload Resource</Btn>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:16 }}>
        {filtered.map(r => (
          <Card key={r.id} style={{ padding:0, overflow:"hidden" }}>
            <div style={{ padding:20 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                <div style={{
                  padding:"4px 10px", borderRadius:8, fontSize:11, fontWeight:700,
                  background:(typeColor[r.type]||C.grey)+"20", color:typeColor[r.type]||C.grey,
                }}>{r.type}</div>
                <Badge label={r.category} color={C.greenMid} />
              </div>
              <div style={{ fontWeight:600, color:C.greyDark, fontSize:14, marginBottom:6 }}>{r.title}</div>
              <div style={{ fontSize:12, color:C.grey, marginBottom:14 }}>
                📦 {r.size} &nbsp;·&nbsp; ⬇️ {r.downloads} downloads
              </div>
              <Btn variant="primary" size="sm" style={{ width:"100%" }}>Download</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// Referrals
const Referrals = ({ user }) => (
  <div className="fade-in">
    {/* Summary */}
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginBottom:24 }}>
      <StatCard icon="🔗" label="Total Referrals" value="4" />
      <StatCard icon="✅" label="Converted" value="3" color={C.greenLight} />
      <StatCard icon="💰" label="Total Earned" value="KES 1,500" color="#d97706" />
      <StatCard icon="⏳" label="Pending" value="1" color="#7c3aed" />
    </div>

    {/* Referral Link */}
    <Card style={{ marginBottom:20, background:`linear-gradient(135deg, ${C.greenDark}, ${C.greenMid})`, border:"none" }}>
      <div style={{ color:"#fff" }}>
        <div style={{ fontSize:13, color:C.greenPale, marginBottom:6 }}>YOUR UNIQUE REFERRAL LINK</div>
        <div style={{ display:"flex", gap:12, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{
            flex:1, background:"rgba(255,255,255,.12)", borderRadius:10,
            padding:"12px 16px", fontSize:13, fontFamily:"monospace",
            color:C.cream, letterSpacing:.5,
          }}>https://kapm.org/join?ref=ALICE-REF</div>
          <Btn variant="outline" style={{ color:C.cream, borderColor:C.cream, flexShrink:0 }}>📋 Copy</Btn>
          <Btn variant="outline" style={{ color:C.cream, borderColor:C.cream, flexShrink:0 }}>📤 Share</Btn>
        </div>
        <div style={{ marginTop:14, fontSize:13, color:C.greenPale }}>
          💡 Earn <strong style={{ color:"#fff" }}>KES 500</strong> for every member who joins and pays using your link.
        </div>
      </div>
    </Card>

    {/* Referral Table */}
    <Card style={{ padding:0, overflow:"hidden" }}>
      <div style={{ padding:"16px 20px", borderBottom:`1px solid ${C.tan}` }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:17 }}>My Referrals</h3>
      </div>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr style={{ background:C.greyLight }}>
            {["Referred Member","Date","Status","Reward"].map(h => (
              <th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:12, fontWeight:600, color:C.grey }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {REFERRALS.map((r, i) => (
            <tr key={r.id} style={{ borderBottom:`1px solid ${C.greyLight}`, background: i%2===0 ? C.white : C.cream }}>
              <td style={{ padding:"13px 16px" }}>
                <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                  <Avatar name={r.referred} size={30} />
                  <span style={{ fontSize:14, fontWeight:500, color:C.greyDark }}>{r.referred}</span>
                </div>
              </td>
              <td style={{ padding:"13px 16px", fontSize:13, color:C.grey }}>{r.date}</td>
              <td style={{ padding:"13px 16px" }}>
                <Badge label={r.status} color={r.status==="Converted"?C.greenMid:"#d97706"} />
              </td>
              <td style={{ padding:"13px 16px", fontSize:13, fontWeight:600, color: r.reward!=="—" ? C.greenMid : C.grey }}>{r.reward}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

// Forums
const Forums = () => (
  <div className="fade-in">
    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
      <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:18 }}>Discussion Forums</h3>
      <Btn variant="primary" size="sm">+ New Thread</Btn>
    </div>
    {[
      { cat:"General", title:"Best practices for construction site safety in Kenya", replies:24, views:342, author:"Carol W.", hot:true },
      { cat:"Technical", title:"Choosing the right project management software", replies:15, views:211, author:"Brian O.", hot:false },
      { cat:"Career", title:"Transitioning from site engineer to PM – advice needed", replies:31, views:480, author:"Alice M.", hot:true },
      { cat:"Events", title:"Recap: Annual Conference 2024 – key takeaways", replies:9, views:167, author:"David K.", hot:false },
    ].map((t, i) => (
      <Card key={i} style={{ marginBottom:12, padding:"16px 20px", display:"flex", alignItems:"center", gap:16 }}>
        <div style={{ width:40, height:40, borderRadius:10, background:C.greenPale, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>💬</div>
        <div style={{ flex:1 }}>
          <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:4 }}>
            <Badge label={t.cat} color={C.greenMid} />
            {t.hot && <Badge label="🔥 Hot" color="#dc2626" />}
          </div>
          <div style={{ fontWeight:600, color:C.greyDark, fontSize:14 }}>{t.title}</div>
          <div style={{ fontSize:12, color:C.grey, marginTop:4 }}>by {t.author} · {t.replies} replies · {t.views} views</div>
        </div>
        <Btn variant="outline" size="sm">Open</Btn>
      </Card>
    ))}
  </div>
);

// Reports
const Reports = () => (
  <div className="fade-in">
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:18 }}>
      {[
        { title:"Membership Growth Report", desc:"Monthly new member registrations and churn analysis", icon:"📈", updated:"Today" },
        { title:"Event Attendance Report", desc:"Participation rates across all events and trainings", icon:"📅", updated:"Yesterday" },
        { title:"Revenue & Subscriptions", desc:"Subscription income, renewals, and outstanding dues", icon:"💰", updated:"2 days ago" },
        { title:"Referral Performance", desc:"Top referrers, conversion rates, and reward payouts", icon:"🔗", updated:"Today" },
        { title:"Forum Engagement", desc:"Active threads, top contributors, and topic trends", icon:"💬", updated:"3 days ago" },
        { title:"Resource Usage Report", desc:"Most downloaded resources and user activity", icon:"📁", updated:"1 week ago" },
      ].map((r, i) => (
        <Card key={i} style={{ padding:20 }}>
          <div style={{ fontSize:32, marginBottom:12 }}>{r.icon}</div>
          <h3 style={{ fontFamily:"'Playfair Display',serif", color:C.greenDark, fontSize:16, marginBottom:6 }}>{r.title}</h3>
          <p style={{ fontSize:13, color:C.grey, marginBottom:14, lineHeight:1.5 }}>{r.desc}</p>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontSize:11, color:C.grey }}>Updated: {r.updated}</span>
            <Btn variant="primary" size="sm">Generate</Btn>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// ─── Login Page ───────────────────────────────────────────────────────────────
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("alice@kapm.org");
  const [pass, setPass] = useState("••••••••");
  const [mode, setMode] = useState("login");

  return (
    <div style={{
      minHeight:"100vh", background:`linear-gradient(135deg, ${C.greenDark} 0%, ${C.greenMid} 60%, ${C.cream} 100%)`,
      display:"flex", alignItems:"center", justifyContent:"center", padding:20,
    }}>
      <div className="fade-in" style={{ width:"100%", maxWidth:420 }}>
        {/* Logo */}
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div style={{
            width:64, height:64, borderRadius:18, background:C.greenLight,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:30, fontWeight:700, color:C.greenDark,
            margin:"0 auto 14px", boxShadow:`0 8px 28px rgba(0,0,0,.25)`,
          }}>K</div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", color:"#fff", fontSize:28, marginBottom:4 }}>KAPM Portal</h1>
          <p style={{ color:C.greenPale, fontSize:14 }}>Kenya Association of Project Managers</p>
        </div>

        {/* Card */}
        <Card style={{ padding:32, background:"rgba(253,252,249,.97)" }}>
          <div style={{ display:"flex", gap:4, marginBottom:28, background:C.greyLight, borderRadius:10, padding:4 }}>
            {["login","register"].map(m => (
              <button key={m} className="btn" onClick={() => setMode(m)} style={{
                flex:1, padding:"9px 0", borderRadius:8, fontSize:13, fontWeight:600,
                background: mode===m ? C.greenMid : "transparent",
                color: mode===m ? "#fff" : C.grey,
              }}>{m==="login" ? "Sign In" : "Register"}</button>
            ))}
          </div>

          {mode==="register" && <Input label="Full Name" placeholder="Your full name" value="" onChange={()=>{}} icon="👤" />}
          <Input label="Email Address" type="email" value={email} onChange={setEmail} icon="✉️" />
          <Input label="Password" type="password" value={pass} onChange={setPass} icon="🔒" />
          {mode==="register" && <Input label="Specialty / Discipline" placeholder="e.g. Civil Engineering" value="" onChange={()=>{}} icon="🎓" />}

          {mode==="login" && (
            <div style={{ textAlign:"right", marginBottom:16 }}>
              <a style={{ fontSize:12, color:C.greenMid, cursor:"pointer" }}>Forgot password?</a>
            </div>
          )}

          <Btn variant="primary" size="lg" style={{ width:"100%", marginBottom:14 }} onClick={onLogin}>
            {mode==="login" ? "Sign In →" : "Create Account →"}
          </Btn>

          <div style={{ textAlign:"center", fontSize:12, color:C.grey }}>
            Secure access powered by KAPM Member System
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─── Page Title Map ───────────────────────────────────────────────────────────
const PAGE_TITLES = {
  dashboard:"Dashboard", members:"Member Management",
  events:"Events & Training", jobs:"Job Board",
  resources:"Resource Centre", referrals:"Referral System",
  forums:"Discussion Forums", reports:"Reports & Analytics",
};

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const user = { name:"Alice Mwangi", role:"Admin" };

  if (!loggedIn) return (
    <>
      <GlobalStyle />
      <Login onLogin={() => setLoggedIn(true)} />
    </>
  );

  const sideW = collapsed ? 68 : 240;

  const renderPage = () => {
    switch(active) {
      case "dashboard": return <Dashboard user={user} />;
      case "members":   return <Members />;
      case "events":    return <Events />;
      case "jobs":      return <Jobs />;
      case "resources": return <Resources />;
      case "referrals": return <Referrals user={user} />;
      case "forums":    return <Forums />;
      case "reports":   return <Reports />;
      default: return <Dashboard user={user} />;
    }
  };

  return (
    <>
      <GlobalStyle />
      <div style={{ display:"flex", minHeight:"100vh", background:C.cream }}>
        <Sidebar active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} user={user} />
        <main style={{ marginLeft:sideW, flex:1, transition:"margin .28s cubic-bezier(.4,0,.2,1)", minHeight:"100vh", display:"flex", flexDirection:"column" }}>
          <TopBar title={PAGE_TITLES[active]} user={user} />
          <div style={{ flex:1, padding:"24px 28px", maxWidth:1400 }}>
            {renderPage()}
          </div>
          <footer style={{ textAlign:"center", padding:"16px 0", fontSize:12, color:C.grey, borderTop:`1px solid ${C.tan}` }}>
            © 2025 Kenya Association of Project Managers · All rights reserved
          </footer>
        </main>
      </div>
    </>
  );
}
