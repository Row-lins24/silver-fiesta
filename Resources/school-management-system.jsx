import { useState, useEffect, useRef } from "react";

// ── MOCK DATA ────────────────────────────────────────────────────────────────
const USERS = [
  { id: 1, name: "Dr. Margaret Osei", role: "admin", email: "admin@greenfield.edu", avatar: "MO", dept: "Administration" },
  { id: 2, name: "Mr. James Kimani",  role: "teacher", email: "j.kimani@greenfield.edu", avatar: "JK", dept: "Mathematics" },
  { id: 3, name: "Ms. Aisha Nkrumah", role: "teacher", email: "a.nkrumah@greenfield.edu", avatar: "AN", dept: "Sciences" },
  { id: 4, name: "Tobias Mensah",     role: "student", email: "t.mensah@greenfield.edu", avatar: "TM", grade: "Form 4A", studentId: "GFS-2024-0041" },
  { id: 5, name: "Lydia Owusu",       role: "student", email: "l.owusu@greenfield.edu", avatar: "LO", grade: "Form 4A", studentId: "GFS-2024-0052" },
];

const SUBJECTS = ["Mathematics", "Physics", "Chemistry", "English", "Biology", "History", "Geography", "Computer Science"];

const EXAMS = [
  { id: 1, title: "Mathematics Mid-Term Exam", subject: "Mathematics", teacher: 2, date: "2025-04-10", time: "09:00", duration: 120, totalMarks: 100, class: "Form 4A", status: "upcoming", instructions: "No calculators. Show all workings.", file: "math_midterm.pdf" },
  { id: 2, title: "Physics End-of-Term Paper", subject: "Physics", teacher: 3, date: "2025-04-15", time: "11:00", duration: 180, totalMarks: 100, class: "Form 4A", status: "upcoming", instructions: "Formula sheet provided.", file: "physics_eot.pdf" },
  { id: 3, title: "Chemistry CAT 2", subject: "Chemistry", teacher: 3, date: "2025-03-20", time: "10:00", duration: 60, totalMarks: 50, class: "Form 4A", status: "completed", instructions: "Open book allowed.", file: "chem_cat2.pdf" },
  { id: 4, title: "English Comprehension", subject: "English", teacher: 2, date: "2025-03-12", time: "08:00", duration: 90, totalMarks: 80, class: "Form 4A", status: "completed", instructions: "Answer all questions.", file: "eng_comp.pdf" },
  { id: 5, title: "Mathematics CAT 1", subject: "Mathematics", teacher: 2, date: "2025-02-28", time: "09:00", duration: 60, totalMarks: 50, class: "Form 4A", status: "graded", instructions: "No notes.", file: "math_cat1.pdf" },
];

const RESULTS = [
  { id: 1, examId: 3, studentId: 4, studentName: "Tobias Mensah", marks: 42, grade: "A", remarks: "Excellent work" },
  { id: 2, examId: 3, studentId: 5, studentName: "Lydia Owusu", marks: 38, grade: "B+", remarks: "Good effort" },
  { id: 3, examId: 4, studentId: 4, studentName: "Tobias Mensah", marks: 70, grade: "A-", remarks: "Strong comprehension" },
  { id: 4, examId: 4, studentId: 5, studentName: "Lydia Owusu", marks: 65, grade: "B+", remarks: "Good work" },
  { id: 5, examId: 5, studentId: 4, studentName: "Tobias Mensah", marks: 44, grade: "A", remarks: "Outstanding" },
  { id: 6, examId: 5, studentId: 5, studentName: "Lydia Owusu", marks: 40, grade: "A-", remarks: "Well done" },
];

const STUDENTS_LIST = [
  { id: 4, name: "Tobias Mensah", studentId: "GFS-2024-0041", class: "Form 4A" },
  { id: 5, name: "Lydia Owusu",   studentId: "GFS-2024-0052", class: "Form 4A" },
  { id: 6, name: "Kwame Asante",  studentId: "GFS-2024-0063", class: "Form 4A" },
  { id: 7, name: "Abena Darko",   studentId: "GFS-2024-0074", class: "Form 4B" },
];

const ANNOUNCEMENTS = [
  { id: 1, title: "Term 2 Exam Timetable Released", body: "The official timetable for Term 2 examinations is now available. Please check your schedules.", date: "2025-03-25", author: "Admin", priority: "high" },
  { id: 2, title: "Chemistry Lab Rescheduled", body: "The Chemistry practical session has been moved to Thursday, 3 PM.", date: "2025-03-22", author: "Ms. Nkrumah", priority: "medium" },
  { id: 3, title: "Parent-Teacher Meeting", body: "Scheduled for April 5th, 2025. All teachers should prepare progress reports.", date: "2025-03-20", author: "Admin", priority: "medium" },
];

// ── HELPERS ──────────────────────────────────────────────────────────────────
const gradeColor = (g) => {
  if (!g) return "#94a3b8";
  if (g.startsWith("A")) return "#10b981";
  if (g.startsWith("B")) return "#3b82f6";
  if (g.startsWith("C")) return "#f59e0b";
  return "#ef4444";
};

const statusColor = (s) => {
  if (s === "upcoming")  return { bg: "#dbeafe", color: "#1d4ed8" };
  if (s === "completed") return { bg: "#fef3c7", color: "#92400e" };
  if (s === "graded")    return { bg: "#d1fae5", color: "#065f46" };
  return { bg: "#f1f5f9", color: "#475569" };
};

const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });

// ── STYLES ───────────────────────────────────────────────────────────────────
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #f8f7f4; color: #1a1a2e; }
  ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
  input, select, textarea { font-family: 'DM Sans', sans-serif; }
  button { font-family: 'DM Sans', sans-serif; cursor: pointer; }
`;

// ── COMPONENTS ───────────────────────────────────────────────────────────────
const Badge = ({ status }) => {
  const { bg, color } = statusColor(status);
  return <span style={{ background: bg, color, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{status}</span>;
};

const Avatar = ({ initials, size = 36, color = "#1a1a2e" }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: size * 0.35, flexShrink: 0, fontFamily: "'DM Sans'" }}>
    {initials}
  </div>
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: "1px solid #e8e5df", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", ...style }}>
    {children}
  </div>
);

const Stat = ({ label, value, icon, accent }) => (
  <Card style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 52, height: 52, borderRadius: 14, background: accent + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{icon}</div>
    <div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#1a1a2e", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{label}</div>
    </div>
  </Card>
);

const Modal = ({ open, onClose, title, children, width = 520 }) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 20, width, maxWidth: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "24px 28px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontFamily: "'Playfair Display'", fontSize: 20, fontWeight: 700 }}>{title}</div>
          <button onClick={onClose} style={{ background: "#f1f5f9", border: "none", borderRadius: 8, width: 32, height: 32, fontSize: 18, color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>
        <div style={{ padding: "20px 28px 28px" }}>{children}</div>
      </div>
    </div>
  );
};

const Btn = ({ children, onClick, variant = "primary", small, style = {} }) => {
  const base = { border: "none", borderRadius: 10, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, transition: "all 0.15s", fontSize: small ? 13 : 14, padding: small ? "7px 14px" : "10px 20px" };
  const variants = {
    primary: { background: "#1a1a2e", color: "#fff" },
    accent:  { background: "#c8a96e", color: "#fff" },
    ghost:   { background: "#f1f5f9", color: "#475569" },
    danger:  { background: "#fee2e2", color: "#dc2626" },
    success: { background: "#d1fae5", color: "#065f46" },
  };
  return <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick}>{children}</button>;
};

const Input = ({ label, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#475569", marginBottom: 6 }}>{label}</label>}
    <input style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, outline: "none", transition: "border 0.2s", background: "#fafafa" }} {...props} />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#475569", marginBottom: 6 }}>{label}</label>}
    <select style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, outline: "none", background: "#fafafa" }} {...props}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#475569", marginBottom: 6 }}>{label}</label>}
    <textarea style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, outline: "none", background: "#fafafa", minHeight: 90, resize: "vertical" }} {...props} />
  </div>
);

// ── SIDEBAR ──────────────────────────────────────────────────────────────────
const NAV = {
  admin:   [["dashboard","🏛️","Dashboard"],["exams","📋","Exams"],["results","📊","Results"],["students","👥","Students"],["teachers","👩‍🏫","Teachers"],["timetable","📅","Timetable"],["announcements","📣","Announcements"],["reports","📈","Reports"],["settings","⚙️","Settings"]],
  teacher: [["dashboard","🏛️","Dashboard"],["exams","📋","My Exams"],["results","📊","Enter Results"],["timetable","📅","Timetable"],["announcements","📣","Announcements"],["reports","📈","Class Reports"]],
  student: [["dashboard","🏛️","Dashboard"],["myexams","📋","My Exams"],["myresults","📊","My Results"],["timetable","📅","Timetable"],["announcements","📣","Announcements"]],
};

const Sidebar = ({ user, active, onNav, collapsed, onToggle }) => {
  const nav = NAV[user.role] || [];
  const roleColors = { admin: "#c8a96e", teacher: "#6366f1", student: "#10b981" };
  const accent = roleColors[user.role];
  return (
    <aside style={{ width: collapsed ? 68 : 240, background: "#1a1a2e", height: "100vh", position: "fixed", top: 0, left: 0, display: "flex", flexDirection: "column", transition: "width 0.25s", zIndex: 100, overflow: "hidden" }}>
      <div style={{ padding: "20px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #2d2d44" }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🎓</div>
        {!collapsed && <span style={{ fontFamily: "'Playfair Display'", color: "#fff", fontSize: 15, fontWeight: 700, whiteSpace: "nowrap" }}>Greenfield Academy</span>}
      </div>
      {!collapsed && (
        <div style={{ padding: "14px 16px", borderBottom: "1px solid #2d2d44", display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar initials={user.avatar} size={36} color={accent} />
          <div>
            <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 140 }}>{user.name}</div>
            <div style={{ color: accent, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>{user.role}</div>
          </div>
        </div>
      )}
      <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
        {nav.map(([id, icon, label]) => (
          <button key={id} onClick={() => onNav(id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10, border: "none", background: active === id ? accent + "22" : "transparent", color: active === id ? accent : "#94a3b8", fontWeight: active === id ? 600 : 400, fontSize: 14, cursor: "pointer", marginBottom: 2, transition: "all 0.15s", whiteSpace: "nowrap" }}>
            <span style={{ fontSize: 18, flexShrink: 0, width: 22, textAlign: "center" }}>{icon}</span>
            {!collapsed && label}
            {!collapsed && active === id && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: accent, flexShrink: 0 }} />}
          </button>
        ))}
      </nav>
      <button onClick={onToggle} style={{ margin: "12px 8px", padding: "10px 12px", borderRadius: 10, border: "none", background: "#2d2d44", color: "#94a3b8", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 16 }}>{collapsed ? "▶" : "◀"}</span>
        {!collapsed && "Collapse"}
      </button>
    </aside>
  );
};

// ── LOGIN ─────────────────────────────────────────────────────────────────────
const Login = ({ onLogin }) => {
  const [selected, setSelected] = useState(null);
  const roles = [
    { key: "admin", label: "Admin / Director", icon: "🏛️", desc: "Full system access", color: "#c8a96e", user: USERS[0] },
    { key: "teacher", label: "Instructor", icon: "👩‍🏫", desc: "Manage exams & results", color: "#6366f1", user: USERS[1] },
    { key: "student", label: "Student", icon: "🎓", desc: "View exams & results", color: "#10b981", user: USERS[3] },
  ];
  return (
    <div style={{ minHeight: "100vh", background: "#1a1a2e", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎓</div>
          <div style={{ fontFamily: "'Playfair Display'", color: "#fff", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Greenfield Academy</div>
          <div style={{ color: "#64748b", fontSize: 15 }}>School Management System — Select your role to continue</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {roles.map(r => (
            <button key={r.key} onClick={() => setSelected(r.key)} style={{ background: selected === r.key ? r.color + "22" : "#2d2d44", border: `2px solid ${selected === r.key ? r.color : "transparent"}`, borderRadius: 16, padding: "18px 22px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer", transition: "all 0.2s", textAlign: "left" }}>
              <span style={{ fontSize: 32 }}>{r.icon}</span>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{r.label}</div>
                <div style={{ color: "#94a3b8", fontSize: 13 }}>{r.desc}</div>
              </div>
              {selected === r.key && <span style={{ marginLeft: "auto", color: r.color, fontSize: 20 }}>✓</span>}
            </button>
          ))}
        </div>
        <button onClick={() => { const r = roles.find(x => x.key === selected); if (r) onLogin(r.user); }} disabled={!selected} style={{ width: "100%", marginTop: 20, padding: "15px", background: selected ? "#c8a96e" : "#2d2d44", color: selected ? "#fff" : "#64748b", border: "none", borderRadius: 14, fontWeight: 700, fontSize: 16, cursor: selected ? "pointer" : "not-allowed", transition: "all 0.2s" }}>
          Enter Dashboard →
        </button>
      </div>
    </div>
  );
};

// ── PAGES ─────────────────────────────────────────────────────────────────────
const AdminDashboard = ({ onNav }) => (
  <div>
    <div style={{ marginBottom: 28 }}>
      <div style={{ fontFamily: "'Playfair Display'", fontSize: 26, fontWeight: 700 }}>Welcome back, Dr. Osei 👋</div>
      <div style={{ color: "#64748b", marginTop: 4 }}>Here's what's happening at Greenfield today.</div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
      <Stat label="Total Students" value="486" icon="👥" accent="#6366f1" />
      <Stat label="Total Teachers" value="34" icon="👩‍🏫" accent="#c8a96e" />
      <Stat label="Exams Scheduled" value="12" icon="📋" accent="#10b981" />
      <Stat label="Results Pending" value="5" icon="⏳" accent="#f59e0b" />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Upcoming Exams
          <Btn small variant="ghost" onClick={() => onNav("exams")}>View All</Btn>
        </div>
        {EXAMS.filter(e => e.status === "upcoming").map(e => (
          <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📝</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{e.title}</div>
              <div style={{ color: "#64748b", fontSize: 12 }}>{e.class} · {fmt(e.date)}</div>
            </div>
            <Badge status={e.status} />
          </div>
        ))}
      </Card>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Latest Announcements</div>
        {ANNOUNCEMENTS.map(a => (
          <div key={a.id} style={{ padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <span style={{ marginTop: 2 }}>{a.priority === "high" ? "🔴" : "🟡"}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{a.title}</div>
                <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>{a.body.slice(0, 60)}…</div>
                <div style={{ color: "#94a3b8", fontSize: 11, marginTop: 3 }}>{fmt(a.date)}</div>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
    <Card>
      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Quick Actions</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <Btn onClick={() => onNav("exams")}>➕ Schedule Exam</Btn>
        <Btn variant="ghost" onClick={() => onNav("students")}>👥 Manage Students</Btn>
        <Btn variant="ghost" onClick={() => onNav("teachers")}>👩‍🏫 Manage Teachers</Btn>
        <Btn variant="ghost" onClick={() => onNav("announcements")}>📣 Post Announcement</Btn>
        <Btn variant="ghost" onClick={() => onNav("reports")}>📈 Generate Report</Btn>
      </div>
    </Card>
  </div>
);

const TeacherDashboard = ({ user, onNav }) => {
  const myExams = EXAMS.filter(e => e.teacher === user.id);
  const pending = myExams.filter(e => e.status === "completed");
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Playfair Display'", fontSize: 26, fontWeight: 700 }}>Good morning, {user.name.split(" ")[1]} 👋</div>
        <div style={{ color: "#64748b", marginTop: 4 }}>{user.dept} Department · {fmt(new Date())}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
        <Stat label="My Exams" value={myExams.length} icon="📋" accent="#6366f1" />
        <Stat label="Results Pending" value={pending.length} icon="⏳" accent="#f59e0b" />
        <Stat label="Completed" value={myExams.filter(e => e.status === "graded").length} icon="✅" accent="#10b981" />
        <Stat label="Students in Class" value="32" icon="👥" accent="#c8a96e" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
            My Exams
            <Btn small variant="ghost" onClick={() => onNav("exams")}>Manage</Btn>
          </div>
          {myExams.map(e => (
            <div key={e.id} style={{ padding: "10px 0", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{e.title}</div>
                <div style={{ color: "#64748b", fontSize: 12 }}>{fmt(e.date)} · {e.duration} min</div>
              </div>
              <Badge status={e.status} />
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Quick Actions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Btn onClick={() => onNav("exams")}>📤 Upload New Exam</Btn>
            {pending.length > 0 && <Btn variant="accent" onClick={() => onNav("results")}>📊 Enter Results ({pending.length} pending)</Btn>}
            <Btn variant="ghost" onClick={() => onNav("reports")}>📈 View Class Report</Btn>
            <Btn variant="ghost" onClick={() => onNav("announcements")}>📣 Post Announcement</Btn>
          </div>
        </Card>
      </div>
    </div>
  );
};

const StudentDashboard = ({ user, onNav }) => {
  const myResults = RESULTS.filter(r => r.studentId === user.id);
  const avg = myResults.length ? Math.round(myResults.reduce((s, r) => s + (r.marks / (EXAMS.find(e => e.id === r.examId)?.totalMarks || 100)) * 100, 0) / myResults.length) : 0;
  const upcoming = EXAMS.filter(e => e.status === "upcoming");
  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Playfair Display'", fontSize: 26, fontWeight: 700 }}>Hello, {user.name.split(" ")[0]} 👋</div>
        <div style={{ color: "#64748b", marginTop: 4 }}>{user.grade} · ID: {user.studentId}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        <Stat label="Upcoming Exams" value={upcoming.length} icon="📋" accent="#6366f1" />
        <Stat label="Results Available" value={myResults.length} icon="📊" accent="#10b981" />
        <Stat label="Average Score" value={avg + "%"} icon="⭐" accent="#c8a96e" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
            Upcoming Exams
            <Btn small variant="ghost" onClick={() => onNav("myexams")}>View All</Btn>
          </div>
          {upcoming.map(e => (
            <div key={e.id} style={{ padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{e.title}</div>
              <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>{fmt(e.date)} · {e.time} · {e.duration} min</div>
              <div style={{ color: "#94a3b8", fontSize: 12 }}>Venue: Main Hall · Total: {e.totalMarks} marks</div>
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
            Recent Results
            <Btn small variant="ghost" onClick={() => onNav("myresults")}>View All</Btn>
          </div>
          {myResults.slice(0, 4).map(r => {
            const exam = EXAMS.find(e => e.id === r.examId);
            return (
              <div key={r.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{exam?.subject}</div>
                  <div style={{ color: "#64748b", fontSize: 11 }}>{r.marks}/{exam?.totalMarks}</div>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: gradeColor(r.grade) + "22", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: gradeColor(r.grade), fontSize: 13 }}>{r.grade}</div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
};

// ── EXAM MANAGEMENT ──────────────────────────────────────────────────────────
const ExamForm = ({ onSave, onClose, user }) => {
  const [form, setForm] = useState({ title: "", subject: "", date: "", time: "", duration: 60, totalMarks: 100, class: "Form 4A", instructions: "", status: "upcoming" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div>
      <Input label="Exam Title" value={form.title} onChange={e => set("title", e.target.value)} placeholder="e.g. Mathematics End-of-Term Exam" />
      <Select label="Subject" value={form.subject} onChange={e => set("subject", e.target.value)} options={[{ value: "", label: "Select Subject…" }, ...SUBJECTS.map(s => ({ value: s, label: s }))]} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Input label="Date" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
        <Input label="Time" type="time" value={form.time} onChange={e => set("time", e.target.value)} />
        <Input label="Duration (minutes)" type="number" value={form.duration} onChange={e => set("duration", e.target.value)} />
        <Input label="Total Marks" type="number" value={form.totalMarks} onChange={e => set("totalMarks", e.target.value)} />
      </div>
      <Select label="Class" value={form.class} onChange={e => set("class", e.target.value)} options={["Form 4A", "Form 4B", "Form 3A", "Form 3B", "Form 2A"].map(c => ({ value: c, label: c }))} />
      <Textarea label="Instructions" value={form.instructions} onChange={e => set("instructions", e.target.value)} placeholder="Instructions for students…" />
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#475569", marginBottom: 6 }}>Upload Exam File</label>
        <div style={{ border: "2px dashed #e2e8f0", borderRadius: 10, padding: "20px", textAlign: "center", color: "#94a3b8", cursor: "pointer", background: "#fafafa" }}>
          <div style={{ fontSize: 24 }}>📄</div>
          <div style={{ fontSize: 13, marginTop: 4 }}>Click to upload PDF / Word document</div>
          <div style={{ fontSize: 11, marginTop: 2 }}>Max file size: 10MB</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => { onSave({ ...form, id: Date.now(), teacher: user.id, file: form.title.replace(/\s+/g, "_").toLowerCase() + ".pdf" }); onClose(); }}>Save Exam</Btn>
      </div>
    </div>
  );
};

const ExamsPage = ({ user }) => {
  const [exams, setExams] = useState(EXAMS);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [viewExam, setViewExam] = useState(null);
  const canAdd = user.role === "admin" || user.role === "teacher";
  const visible = exams
    .filter(e => user.role === "teacher" ? e.teacher === user.id : true)
    .filter(e => filter === "all" || e.status === filter)
    .filter(e => e.title.toLowerCase().includes(search.toLowerCase()) || e.subject.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700 }}>{user.role === "teacher" ? "My Exams" : "Exam Management"}</div>
          <div style={{ color: "#64748b", fontSize: 14 }}>{visible.length} exam{visible.length !== 1 ? "s" : ""} found</div>
        </div>
        {canAdd && <Btn onClick={() => setShowForm(true)}>➕ {user.role === "teacher" ? "Upload Exam" : "Schedule Exam"}</Btn>}
      </div>
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <input style={{ flex: 1, minWidth: 200, padding: "9px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, background: "#fafafa" }} placeholder="🔍 Search exams…" value={search} onChange={e => setSearch(e.target.value)} />
          {["all","upcoming","completed","graded"].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{ padding: "8px 16px", borderRadius: 8, border: `1.5px solid ${filter === s ? "#1a1a2e" : "#e2e8f0"}`, background: filter === s ? "#1a1a2e" : "#fff", color: filter === s ? "#fff" : "#64748b", fontWeight: 600, fontSize: 13, cursor: "pointer", textTransform: "capitalize" }}>{s}</button>
          ))}
        </div>
      </Card>
      <div style={{ display: "grid", gap: 14 }}>
        {visible.map(e => {
          const teacher = USERS.find(u => u.id === e.teacher);
          return (
            <Card key={e.id} style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }} >
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>📝</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{e.title}</span>
                  <Badge status={e.status} />
                </div>
                <div style={{ color: "#64748b", fontSize: 13, marginTop: 3 }}>
                  {e.subject} · {e.class} · {fmt(e.date)} at {e.time}
                </div>
                <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 2 }}>
                  Duration: {e.duration} min · Total: {e.totalMarks} marks · By: {teacher?.name}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <Btn small variant="ghost" onClick={() => setViewExam(e)}>👁 View</Btn>
                {canAdd && <Btn small variant="ghost">✏️ Edit</Btn>}
                {user.role === "admin" && <Btn small variant="danger">🗑</Btn>}
              </div>
            </Card>
          );
        })}
        {visible.length === 0 && (
          <Card style={{ textAlign: "center", padding: 48, color: "#94a3b8" }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>📋</div>
            <div style={{ fontWeight: 600 }}>No exams found</div>
            <div style={{ fontSize: 13 }}>Try adjusting your filters or search term</div>
          </Card>
        )}
      </div>
      <Modal open={showForm} onClose={() => setShowForm(false)} title="Upload / Schedule Exam" width={560}>
        <ExamForm user={user} onSave={exam => setExams(prev => [{ ...exam, status: "upcoming" }, ...prev])} onClose={() => setShowForm(false)} />
      </Modal>
      <Modal open={!!viewExam} onClose={() => setViewExam(null)} title="Exam Details">
        {viewExam && (
          <div>
            <div style={{ background: "#f8f7f4", borderRadius: 12, padding: 16, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{viewExam.title}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[["Subject", viewExam.subject], ["Class", viewExam.class], ["Date", fmt(viewExam.date)], ["Time", viewExam.time], ["Duration", viewExam.duration + " minutes"], ["Total Marks", viewExam.totalMarks]].map(([k, v]) => (
                  <div key={k}><span style={{ color: "#64748b", fontSize: 12 }}>{k}</span><div style={{ fontWeight: 600, fontSize: 14 }}>{v}</div></div>
                ))}
              </div>
            </div>
            {viewExam.instructions && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>Instructions</div>
                <div style={{ color: "#475569", fontSize: 14, background: "#fef3c7", padding: "10px 14px", borderRadius: 10 }}>{viewExam.instructions}</div>
              </div>
            )}
            <div style={{ display: "flex", gap: 8 }}>
              <Btn variant="success">📥 Download Exam Paper</Btn>
              {(user.role === "admin" || user.role === "teacher") && <Btn variant="ghost">✏️ Edit Exam</Btn>}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ── RESULTS ──────────────────────────────────────────────────────────────────
const ResultsPage = ({ user }) => {
  const [results, setResults] = useState(RESULTS);
  const [showEntry, setShowEntry] = useState(false);
  const [selExam, setSelExam] = useState(null);
  const [entries, setEntries] = useState({});
  const [filter, setFilter] = useState("all");

  const relevantExams = user.role === "teacher" ? EXAMS.filter(e => e.teacher === user.id && (e.status === "completed" || e.status === "graded")) : EXAMS.filter(e => e.status === "completed" || e.status === "graded");

  const openEntry = (exam) => { setSelExam(exam); const init = {}; STUDENTS_LIST.filter(s => s.class === exam.class).forEach(s => { const ex = results.find(r => r.examId === exam.id && r.studentId === s.id); init[s.id] = ex ? { marks: ex.marks, remarks: ex.remarks } : { marks: "", remarks: "" }; }); setEntries(init); setShowEntry(true); };

  const calcGrade = (marks, total) => { const p = (marks / total) * 100; if (p >= 90) return "A"; if (p >= 80) return "A-"; if (p >= 75) return "B+"; if (p >= 70) return "B"; if (p >= 65) return "B-"; if (p >= 60) return "C+"; if (p >= 55) return "C"; if (p >= 50) return "D"; return "F"; };

  const saveResults = () => {
    const newResults = Object.entries(entries).map(([sid, val]) => {
      const student = STUDENTS_LIST.find(s => s.id === parseInt(sid));
      return { id: Date.now() + parseInt(sid), examId: selExam.id, studentId: parseInt(sid), studentName: student?.name, marks: parseInt(val.marks) || 0, grade: calcGrade(val.marks, selExam.totalMarks), remarks: val.remarks };
    });
    setResults(prev => [...prev.filter(r => r.examId !== selExam.id), ...newResults]);
    setShowEntry(false);
  };

  const displayResults = results.filter(r => {
    if (user.role === "teacher") { const exam = EXAMS.find(e => e.id === r.examId); return exam?.teacher === user.id; }
    return true;
  }).filter(r => filter === "all" || EXAMS.find(e => e.id === r.examId)?.subject === filter);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700 }}>Results Management</div>
          <div style={{ color: "#64748b", fontSize: 14 }}>Enter and manage exam results</div>
        </div>
      </div>
      {(user.role === "teacher" || user.role === "admin") && (
        <Card style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 14 }}>📊 Enter Results for Completed Exams</div>
          <div style={{ display: "grid", gap: 10 }}>
            {relevantExams.map(e => (
              <div key={e.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: "#f8f7f4", borderRadius: 12 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{e.title}</div>
                  <div style={{ color: "#64748b", fontSize: 12 }}>{e.class} · {fmt(e.date)} · {e.totalMarks} marks</div>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <Badge status={e.status} />
                  <Btn small variant="accent" onClick={() => openEntry(e)}>✏️ Enter Results</Btn>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Results Register ({displayResults.length})</div>
          <select style={{ padding: "7px 12px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 13, background: "#fafafa" }} value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All Subjects</option>
            {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#f8f7f4" }}>
                {["Student","Exam","Subject","Marks","Grade","Remarks"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#475569", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayResults.map(r => {
                const exam = EXAMS.find(e => e.id === r.examId);
                return (
                  <tr key={r.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 14px" }}><div style={{ fontWeight: 600 }}>{r.studentName}</div></td>
                    <td style={{ padding: "12px 14px", color: "#475569" }}>{exam?.title?.slice(0,30)}…</td>
                    <td style={{ padding: "12px 14px", color: "#475569" }}>{exam?.subject}</td>
                    <td style={{ padding: "12px 14px", fontWeight: 700 }}>{r.marks}/{exam?.totalMarks}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ background: gradeColor(r.grade) + "22", color: gradeColor(r.grade), padding: "3px 10px", borderRadius: 8, fontWeight: 700, fontSize: 13 }}>{r.grade}</span>
                    </td>
                    <td style={{ padding: "12px 14px", color: "#64748b" }}>{r.remarks}</td>
                  </tr>
                );
              })}
              {displayResults.length === 0 && (
                <tr><td colSpan={6} style={{ padding: 32, textAlign: "center", color: "#94a3b8" }}>No results yet</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal open={showEntry} onClose={() => setShowEntry(false)} title={`Enter Results: ${selExam?.title}`} width={600}>
        {selExam && (
          <div>
            <div style={{ background: "#f8f7f4", borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#475569" }}>
              {selExam.class} · {selExam.subject} · Total Marks: {selExam.totalMarks}
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {STUDENTS_LIST.filter(s => s.class === selExam.class).map(s => (
                <div key={s.id} style={{ display: "grid", gridTemplateColumns: "1fr 100px 1fr", gap: 10, alignItems: "center", padding: "10px 14px", background: "#f8f7f4", borderRadius: 10 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div>
                    <div style={{ color: "#94a3b8", fontSize: 11 }}>{s.studentId}</div>
                  </div>
                  <input type="number" placeholder="Marks" max={selExam.totalMarks} min={0} value={entries[s.id]?.marks || ""} onChange={e => setEntries(prev => ({ ...prev, [s.id]: { ...prev[s.id], marks: e.target.value } }))} style={{ padding: "8px 10px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 14, textAlign: "center", fontWeight: 700, background: "#fff" }} />
                  <input placeholder="Remarks" value={entries[s.id]?.remarks || ""} onChange={e => setEntries(prev => ({ ...prev, [s.id]: { ...prev[s.id], remarks: e.target.value } }))} style={{ padding: "8px 12px", border: "1.5px solid #e2e8f0", borderRadius: 8, fontSize: 13, background: "#fff" }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
              <Btn variant="ghost" onClick={() => setShowEntry(false)}>Cancel</Btn>
              <Btn variant="accent" onClick={saveResults}>💾 Save All Results</Btn>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ── STUDENT PAGES ────────────────────────────────────────────────────────────
const MyExamsPage = ({ user }) => {
  const [view, setView] = useState(null);
  const exams = EXAMS.filter(e => e.class === user.grade);
  return (
    <div>
      <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700, marginBottom: 24 }}>My Exams</div>
      <div style={{ display: "grid", gap: 14 }}>
        {exams.map(e => {
          const teacher = USERS.find(u => u.id === e.teacher);
          return (
            <Card key={e.id} style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: statusColor(e.status).bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>📝</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 700 }}>{e.title}</span>
                  <Badge status={e.status} />
                </div>
                <div style={{ color: "#64748b", fontSize: 13, marginTop: 2 }}>{fmt(e.date)} at {e.time} · {e.duration} min · {e.totalMarks} marks</div>
                <div style={{ color: "#94a3b8", fontSize: 12 }}>Instructor: {teacher?.name}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn small variant="ghost" onClick={() => setView(e)}>👁 Details</Btn>
                {e.status !== "upcoming" && <Btn small variant="success">📊 Results</Btn>}
              </div>
            </Card>
          );
        })}
      </div>
      <Modal open={!!view} onClose={() => setView(null)} title="Exam Details">
        {view && (
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{view.title}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, background: "#f8f7f4", borderRadius: 12, padding: 16, marginBottom: 16 }}>
              {[["Date", fmt(view.date)], ["Time", view.time], ["Duration", view.duration + " min"], ["Total Marks", view.totalMarks], ["Class", view.class], ["Venue", "Main Hall"]].map(([k, v]) => (
                <div key={k}><span style={{ color: "#64748b", fontSize: 12 }}>{k}</span><div style={{ fontWeight: 600 }}>{v}</div></div>
              ))}
            </div>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>📋 Instructions</div>
            <div style={{ color: "#475569", background: "#fef3c7", padding: "12px 14px", borderRadius: 10, fontSize: 14 }}>{view.instructions}</div>
          </div>
        )}
      </Modal>
    </div>
  );
};

const MyResultsPage = ({ user }) => {
  const myResults = RESULTS.filter(r => r.studentId === user.id);
  const avg = myResults.length ? Math.round(myResults.reduce((s, r) => s + (r.marks / (EXAMS.find(e => e.id === r.examId)?.totalMarks || 100)) * 100, 0) / myResults.length) : 0;
  return (
    <div>
      <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>My Results</div>
      <div style={{ color: "#64748b", marginBottom: 24 }}>Academic performance overview for {user.name}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 24 }}>
        <Stat label="Exams Taken" value={myResults.length} icon="📝" accent="#6366f1" />
        <Stat label="Average Score" value={avg + "%"} icon="📈" accent="#10b981" />
        <Stat label="A Grades" value={myResults.filter(r => r.grade.startsWith("A")).length} icon="⭐" accent="#c8a96e" />
      </div>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Results Transcript</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#f8f7f4" }}>
                {["Exam","Subject","Date","Score","Grade","Remarks"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#475569", fontSize: 12, textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {myResults.map(r => {
                const exam = EXAMS.find(e => e.id === r.examId);
                const pct = Math.round((r.marks / (exam?.totalMarks || 100)) * 100);
                return (
                  <tr key={r.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 14px", fontWeight: 600 }}>{exam?.title?.slice(0,28)}…</td>
                    <td style={{ padding: "12px 14px", color: "#475569" }}>{exam?.subject}</td>
                    <td style={{ padding: "12px 14px", color: "#475569" }}>{fmt(exam?.date)}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <div style={{ fontWeight: 700 }}>{r.marks}/{exam?.totalMarks}</div>
                      <div style={{ background: "#e2e8f0", borderRadius: 4, height: 4, marginTop: 4, width: 80 }}>
                        <div style={{ background: gradeColor(r.grade), height: 4, borderRadius: 4, width: pct + "%" }} />
                      </div>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ background: gradeColor(r.grade) + "22", color: gradeColor(r.grade), padding: "4px 12px", borderRadius: 8, fontWeight: 800, fontSize: 14 }}>{r.grade}</span>
                    </td>
                    <td style={{ padding: "12px 14px", color: "#64748b" }}>{r.remarks}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
          <Btn variant="ghost" small>📥 Download Transcript</Btn>
          <Btn variant="ghost" small>🖨️ Print Report Card</Btn>
        </div>
      </Card>
    </div>
  );
};

// ── ADMIN PAGES ──────────────────────────────────────────────────────────────
const StudentsPage = () => {
  const [search, setSearch] = useState("");
  const filtered = STUDENTS_LIST.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.studentId.includes(search));
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700 }}>Student Registry</div>
        <Btn>➕ Add Student</Btn>
      </div>
      <Card style={{ marginBottom: 16 }}>
        <input style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, background: "#fafafa" }} placeholder="🔍 Search by name or ID…" value={search} onChange={e => setSearch(e.target.value)} />
      </Card>
      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#f8f7f4" }}>
              {["Student","ID","Class","Actions"].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "#475569", fontSize: 12, textTransform: "uppercase" }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar initials={s.name.split(" ").map(n => n[0]).join("")} size={34} color="#6366f1" />
                    <span style={{ fontWeight: 600 }}>{s.name}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px", color: "#64748b", fontFamily: "monospace" }}>{s.studentId}</td>
                <td style={{ padding: "12px 14px" }}><span style={{ background: "#dbeafe", color: "#1d4ed8", padding: "3px 10px", borderRadius: 8, fontWeight: 600, fontSize: 12 }}>{s.class}</span></td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn small variant="ghost">👁 View</Btn>
                    <Btn small variant="ghost">📊 Results</Btn>
                    <Btn small variant="danger">🗑</Btn>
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

const TeachersPage = () => {
  const teachers = USERS.filter(u => u.role === "teacher");
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700 }}>Teaching Staff</div>
        <Btn>➕ Add Teacher</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {teachers.map(t => (
          <Card key={t.id}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
              <Avatar initials={t.avatar} size={48} color="#6366f1" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                <div style={{ color: "#64748b", fontSize: 13 }}>{t.dept} Department</div>
              </div>
            </div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 12 }}>✉️ {t.email}</div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn small variant="ghost">📋 Exams ({EXAMS.filter(e => e.teacher === t.id).length})</Btn>
              <Btn small variant="ghost">📊 Results</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const AnnouncementsPage = ({ user }) => {
  const canPost = user.role === "admin" || user.role === "teacher";
  const [showForm, setShowForm] = useState(false);
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS);
  const [form, setForm] = useState({ title: "", body: "", priority: "medium" });
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700 }}>Announcements</div>
        {canPost && <Btn onClick={() => setShowForm(true)}>📣 Post Announcement</Btn>}
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {announcements.map(a => (
          <Card key={a.id}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ fontSize: 24 }}>{a.priority === "high" ? "🔴" : "🟡"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{a.title}</div>
                <div style={{ color: "#475569", fontSize: 14, lineHeight: 1.6 }}>{a.body}</div>
                <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 8 }}>{a.author} · {fmt(a.date)}</div>
              </div>
              {canPost && <Btn small variant="danger">🗑</Btn>}
            </div>
          </Card>
        ))}
      </div>
      <Modal open={showForm} onClose={() => setShowForm(false)} title="Post Announcement">
        <Input label="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
        <Textarea label="Message" value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))} />
        <Select label="Priority" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))} options={[{ value: "medium", label: "Medium" }, { value: "high", label: "High" }]} />
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Btn variant="ghost" onClick={() => setShowForm(false)}>Cancel</Btn>
          <Btn onClick={() => { setAnnouncements(p => [{ ...form, id: Date.now(), date: new Date().toISOString().slice(0,10), author: user.name }, ...p]); setShowForm(false); setForm({ title: "", body: "", priority: "medium" }); }}>Post</Btn>
        </div>
      </Modal>
    </div>
  );
};

const ReportsPage = ({ user }) => {
  const relevant = user.role === "teacher" ? RESULTS.filter(r => EXAMS.find(e => e.id === r.examId && e.teacher === user.id)) : RESULTS;
  const bySubject = {};
  relevant.forEach(r => {
    const exam = EXAMS.find(e => e.id === r.examId);
    if (!exam) return;
    if (!bySubject[exam.subject]) bySubject[exam.subject] = [];
    bySubject[exam.subject].push(r);
  });
  return (
    <div>
      <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Performance Reports</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16, marginBottom: 24 }}>
        {Object.entries(bySubject).map(([subject, rs]) => {
          const avg = Math.round(rs.reduce((s, r) => { const ex = EXAMS.find(e => e.id === r.examId); return s + (r.marks / (ex?.totalMarks || 100)) * 100; }, 0) / rs.length);
          return (
            <Card key={subject}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>{subject}</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "#64748b", fontSize: 13 }}>Average Score</span>
                <span style={{ fontWeight: 700, color: avg >= 70 ? "#10b981" : avg >= 50 ? "#f59e0b" : "#ef4444" }}>{avg}%</span>
              </div>
              <div style={{ background: "#e2e8f0", borderRadius: 6, height: 8, marginBottom: 12 }}>
                <div style={{ background: avg >= 70 ? "#10b981" : avg >= 50 ? "#f59e0b" : "#ef4444", height: 8, borderRadius: 6, width: avg + "%" }} />
              </div>
              <div style={{ color: "#94a3b8", fontSize: 12 }}>{rs.length} result{rs.length !== 1 ? "s" : ""} · Grades: {[...new Set(rs.map(r => r.grade))].join(", ")}</div>
            </Card>
          );
        })}
      </div>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Export Options</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Btn variant="ghost">📥 Export as PDF</Btn>
          <Btn variant="ghost">📊 Export as Excel</Btn>
          <Btn variant="ghost">🖨️ Print Report</Btn>
          {user.role === "admin" && <Btn variant="ghost">📧 Email to Parents</Btn>}
        </div>
      </Card>
    </div>
  );
};

const TimetablePage = ({ user }) => {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const times = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];
  const schedule = { Monday: { "09:00": { subject: "Mathematics", teacher: "Mr. Kimani", room: "B201" }, "11:00": { subject: "English", teacher: "Mr. Kimani", room: "A101" }, "14:00": { subject: "Physics", teacher: "Ms. Nkrumah", room: "Lab 1" } }, Tuesday: { "08:00": { subject: "Chemistry", teacher: "Ms. Nkrumah", room: "Lab 2" }, "10:00": { subject: "Mathematics", teacher: "Mr. Kimani", room: "B201" }, "15:00": { subject: "Biology", teacher: "Ms. Nkrumah", room: "Lab 1" } }, Wednesday: { "09:00": { subject: "Physics", teacher: "Ms. Nkrumah", room: "Lab 1" }, "11:00": { subject: "Geography", teacher: "Mr. Osei", room: "A203" } }, Thursday: { "08:00": { subject: "English", teacher: "Mr. Kimani", room: "A101" }, "10:00": { subject: "Chemistry", teacher: "Ms. Nkrumah", room: "Lab 2" }, "14:00": { subject: "Mathematics", teacher: "Mr. Kimani", room: "B201" } }, Friday: { "09:00": { subject: "Biology", teacher: "Ms. Nkrumah", room: "Lab 1" }, "11:00": { subject: "Computer Science", teacher: "Mr. Asante", room: "ICT Lab" } } };
  const subjectColors = { Mathematics: "#dbeafe", Physics: "#fce7f3", Chemistry: "#d1fae5", English: "#fef3c7", Biology: "#ede9fe", Geography: "#ffedd5", "Computer Science": "#f0fdf4" };
  return (
    <div>
      <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Class Timetable</div>
      <div style={{ color: "#64748b", marginBottom: 24 }}>Form 4A — Term 2, 2025</div>
      <Card style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 700 }}>
          <thead>
            <tr>
              <th style={{ padding: "12px 14px", textAlign: "left", color: "#475569", width: 80 }}>Time</th>
              {days.map(d => <th key={d} style={{ padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "#1a1a2e", fontSize: 14 }}>{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {times.map(t => (
              <tr key={t} style={{ borderTop: "1px solid #f1f5f9" }}>
                <td style={{ padding: "10px 14px", color: "#94a3b8", fontWeight: 600, fontSize: 12, whiteSpace: "nowrap" }}>{t}</td>
                {days.map(d => {
                  const lesson = schedule[d]?.[t];
                  return (
                    <td key={d} style={{ padding: "6px 10px" }}>
                      {lesson ? (
                        <div style={{ background: subjectColors[lesson.subject] || "#f1f5f9", borderRadius: 8, padding: "8px 10px" }}>
                          <div style={{ fontWeight: 700, fontSize: 13 }}>{lesson.subject}</div>
                          <div style={{ color: "#64748b", fontSize: 11 }}>{lesson.room}</div>
                        </div>
                      ) : <div style={{ color: "#e2e8f0", fontSize: 12, textAlign: "center" }}>—</div>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const SettingsPage = ({ user, onLogout }) => (
  <div>
    <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Settings</div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Profile</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          <Avatar initials={user.avatar} size={56} color="#c8a96e" />
          <div><div style={{ fontWeight: 700, fontSize: 15 }}>{user.name}</div><div style={{ color: "#64748b", fontSize: 13 }}>{user.email}</div></div>
        </div>
        <Input label="Full Name" defaultValue={user.name} />
        <Input label="Email" defaultValue={user.email} />
        <Btn>Save Changes</Btn>
      </Card>
      <Card>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Security</div>
        <Input label="Current Password" type="password" placeholder="••••••••" />
        <Input label="New Password" type="password" placeholder="••••••••" />
        <Input label="Confirm Password" type="password" placeholder="••••••••" />
        <Btn variant="ghost">Update Password</Btn>
      </Card>
    </div>
    <div style={{ marginTop: 20 }}>
      <Btn variant="danger" onClick={onLogout}>🚪 Sign Out</Btn>
    </div>
  </div>
);

// ── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  const handleLogin = (u) => { setUser(u); setPage("dashboard"); };
  const handleLogout = () => { setUser(null); setPage("dashboard"); };

  const renderPage = () => {
    if (!user) return null;
    const p = { user, onNav: setPage };
    switch (page) {
      case "dashboard":
        if (user.role === "admin") return <AdminDashboard onNav={setPage} />;
        if (user.role === "teacher") return <TeacherDashboard {...p} />;
        return <StudentDashboard {...p} />;
      case "exams": return <ExamsPage {...p} />;
      case "myexams": return <MyExamsPage {...p} />;
      case "results": return <ResultsPage {...p} />;
      case "myresults": return <MyResultsPage {...p} />;
      case "students": return user.role !== "student" ? <StudentsPage /> : <StudentDashboard {...p} />;
      case "teachers": return user.role === "admin" ? <TeachersPage /> : <TeacherDashboard {...p} />;
      case "timetable": return <TimetablePage {...p} />;
      case "announcements": return <AnnouncementsPage {...p} />;
      case "reports": return <ReportsPage {...p} />;
      case "settings": return <SettingsPage user={user} onLogout={handleLogout} />;
      default: return <div style={{ padding: 40, color: "#64748b", textAlign: "center" }}>🚧 This section is under construction</div>;
    }
  };

  if (!user) return (
    <>
      <style>{G}</style>
      <Login onLogin={handleLogin} />
    </>
  );

  const sideW = collapsed ? 68 : 240;
  return (
    <>
      <style>{G}</style>
      <div style={{ minHeight: "100vh", background: "#f8f7f4" }}>
        <Sidebar user={user} active={page} onNav={setPage} collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
        <main style={{ marginLeft: sideW, transition: "margin 0.25s", minHeight: "100vh" }}>
          <header style={{ background: "#fff", borderBottom: "1px solid #e8e5df", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
            <div style={{ fontSize: 13, color: "#94a3b8" }}>
              <span style={{ color: "#1a1a2e", fontWeight: 600 }}>Greenfield Academy</span> / {page.charAt(0).toUpperCase() + page.slice(1)}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button style={{ background: "#f1f5f9", border: "none", borderRadius: 10, padding: "8px 12px", cursor: "pointer", fontSize: 16 }}>🔔</button>
              <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setPage("settings")}>
                <Avatar initials={user.avatar} size={32} color={user.role === "admin" ? "#c8a96e" : user.role === "teacher" ? "#6366f1" : "#10b981"} />
                <div style={{ fontSize: 13 }}>
                  <div style={{ fontWeight: 600 }}>{user.name.split(" ")[0]}</div>
                  <div style={{ color: "#94a3b8", fontSize: 11, textTransform: "capitalize" }}>{user.role}</div>
                </div>
              </div>
            </div>
          </header>
          <div style={{ padding: "32px", maxWidth: 1200 }}>
            {renderPage()}
          </div>
        </main>
      </div>
    </>
  );
}
