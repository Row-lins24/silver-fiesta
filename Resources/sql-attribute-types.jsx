import { useState, useEffect, useRef } from "react";

/* ─── THEME ─────────────────────────────────────────────────── */
const T = {
  bg:      "#110d08",
  surface: "#1c1610",
  card:    "#231a11",
  border:  "#3d2e1e",
  borderL: "#5a4230",
  amber:   "#f59e0b",
  gold:    "#fbbf24",
  cream:   "#fef3c7",
  muted:   "#a8896a",
  dim:     "#6b5340",
  red:     "#ef4444",
  green:   "#22c55e",
  blue:    "#60a5fa",
  purple:  "#a78bfa",
  teal:    "#2dd4bf",
  pink:    "#f472b6",
  text:    "#f0e6d3",
};

/* ─── DATA ───────────────────────────────────────────────────── */
const categories = [
  { id: "numeric",   icon: "🔢", label: "Numeric"     },
  { id: "string",    icon: "🔤", label: "String"      },
  { id: "datetime",  icon: "📅", label: "Date & Time" },
  { id: "boolean",   icon: "☑️",  label: "Boolean"     },
  { id: "binary",    icon: "💾", label: "Binary"      },
  { id: "json",      icon: "📦", label: "JSON"        },
  { id: "enum",      icon: "📋", label: "ENUM & SET"  },
  { id: "constraints","icon": "🔒", label: "Constraints" },
  { id: "chooser",   icon: "🎯", label: "Pick the Right Type" },
  { id: "realworld", icon: "🏗️", label: "Real-World Table" },
];

const numericTypes = [
  { type: "TINYINT",   bytes: 1,  signed: "-128 → 127",                  unsigned: "0 → 255",          use: "Flags, small counters, age" },
  { type: "SMALLINT",  bytes: 2,  signed: "-32,768 → 32,767",            unsigned: "0 → 65,535",        use: "Year values, postal codes" },
  { type: "MEDIUMINT", bytes: 3,  signed: "-8.4M → 8.4M",               unsigned: "0 → 16.7M",         use: "Medium-sized counts" },
  { type: "INT",       bytes: 4,  signed: "-2.1B → 2.1B",               unsigned: "0 → 4.3B",          use: "IDs, counts, general integers" },
  { type: "BIGINT",    bytes: 8,  signed: "-9.2 × 10¹⁸ → 9.2 × 10¹⁸", unsigned: "0 → 1.8 × 10¹⁹",  use: "Large IDs, timestamps (ms)" },
  { type: "DECIMAL",   bytes: "varies",signed:"Exact precision",         unsigned: "No rounding errors", use: "Money, financial data ✅" },
  { type: "FLOAT",     bytes: 4,  signed: "7 decimal digits",            unsigned: "Approx. values",     use: "Scientific data, coordinates" },
  { type: "DOUBLE",    bytes: 8,  signed: "15 decimal digits",           unsigned: "More precise floats", use: "Precision calculations" },
];

const stringTypes = [
  { type: "CHAR(n)",      max: "255 chars",   storage: "Fixed n bytes",     use: "Fixed-length: country codes, MD5 hashes", speed: "⚡ Fastest" },
  { type: "VARCHAR(n)",   max: "65,535 chars", storage: "n + 1–2 bytes",    use: "Variable names, emails, titles", speed: "⚡ Fast" },
  { type: "TINYTEXT",     max: "255 chars",   storage: "L + 1 byte",        use: "Short descriptions", speed: "🟡 Medium" },
  { type: "TEXT",         max: "65,535 chars", storage: "L + 2 bytes",      use: "Blog posts, comments, articles", speed: "🟡 Medium" },
  { type: "MEDIUMTEXT",   max: "16 MB",        storage: "L + 3 bytes",      use: "Large documents, manuals", speed: "🔴 Slower" },
  { type: "LONGTEXT",     max: "4 GB",         storage: "L + 4 bytes",      use: "Massive content, raw data dumps", speed: "🔴 Slowest" },
];

const dateTypes = [
  { type: "DATE",      format: "YYYY-MM-DD",            example: "2024-07-15",            range: "1000-01-01 → 9999-12-31",   use: "Birthdays, deadlines, event dates" },
  { type: "TIME",      format: "HH:MM:SS",              example: "14:30:00",              range: "-838:59:59 → 838:59:59",    use: "Duration, session start/end" },
  { type: "DATETIME",  format: "YYYY-MM-DD HH:MM:SS",   example: "2024-07-15 14:30:00",   range: "1000 → 9999",               use: "Meeting times, log entries" },
  { type: "TIMESTAMP", format: "YYYY-MM-DD HH:MM:SS",   example: "2024-07-15 14:30:00 UTC",range: "1970 → 2038 ⚠️",          use: "created_at, updated_at (auto-updates!)" },
  { type: "YEAR",      format: "YYYY",                  example: "2024",                  range: "1901 → 2155",               use: "Graduation year, model year" },
];

/* ─── SHARED COMPONENTS ─────────────────────────────────────── */
function Tag({ children, color = T.amber }) {
  return (
    <span style={{
      background: color + "22", border: `1px solid ${color}55`,
      color, borderRadius: 4, padding: "1px 7px", fontSize: 11,
      fontFamily: "monospace", fontWeight: 600, whiteSpace: "nowrap"
    }}>{children}</span>
  );
}

function SectionHead({ icon, title, subtitle }) {
  return (
    <div style={{ marginBottom: "1.8rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <span style={{ fontSize: 28 }}>{icon}</span>
        <h2 style={{
          margin: 0, fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "1.65rem", color: T.cream, letterSpacing: "-0.3px", fontWeight: 700
        }}>{title}</h2>
      </div>
      {subtitle && <p style={{ margin: "0 0 0 46px", color: T.muted, fontSize: 14, lineHeight: 1.7 }}>{subtitle}</p>}
      <div style={{ height: 1, background: `linear-gradient(90deg, ${T.amber}66, transparent)`, marginTop: 14 }} />
    </div>
  );
}

function Analogy({ emoji, title, children }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, #2a1e0e, #1c1610)`,
      border: `1px solid ${T.amber}44`, borderLeft: `4px solid ${T.amber}`,
      borderRadius: 10, padding: "1rem 1.2rem", margin: "1.2rem 0"
    }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 7 }}>
        <span style={{ fontSize: 18 }}>{emoji}</span>
        <span style={{ color: T.amber, fontFamily: "monospace", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>ANALOGY · {title}</span>
      </div>
      <p style={{ margin: 0, color: T.muted, lineHeight: 1.75, fontSize: 14 }}>{children}</p>
    </div>
  );
}

function Note({ type = "info", children }) {
  const map = {
    info:  { color: T.blue,   icon: "💡", label: "NOTE" },
    warn:  { color: "#f59e0b", icon: "⚠️", label: "CAUTION" },
    tip:   { color: T.green,  icon: "✅", label: "BEST PRACTICE" },
    error: { color: T.red,    icon: "❌", label: "AVOID" },
  };
  const s = map[type];
  return (
    <div style={{
      background: s.color + "11", border: `1px solid ${s.color}33`,
      borderRadius: 8, padding: "0.75rem 1rem", margin: "1rem 0"
    }}>
      <span style={{ color: s.color, fontSize: 11, fontFamily: "monospace", fontWeight: 700, letterSpacing: 1 }}>
        {s.icon} {s.label}
      </span>
      <p style={{ margin: "5px 0 0", color: T.text, fontSize: 13.5, lineHeight: 1.7 }}>{children}</p>
    </div>
  );
}

function SQL({ code }) {
  const [copied, setCopied] = useState(false);
  const keywords = ["CREATE","TABLE","INSERT","INTO","VALUES","SELECT","FROM","WHERE","UPDATE","SET","DELETE","NOT","NULL","DEFAULT","PRIMARY","KEY","FOREIGN","REFERENCES","UNIQUE","CHECK","AUTO_INCREMENT","UNSIGNED","CONSTRAINT","ALTER","ADD","INDEX","ON"];
  const types = ["INT","BIGINT","SMALLINT","TINYINT","MEDIUMINT","VARCHAR","CHAR","TEXT","TINYTEXT","MEDIUMTEXT","LONGTEXT","DECIMAL","FLOAT","DOUBLE","DATE","DATETIME","TIMESTAMP","TIME","YEAR","BOOLEAN","BOOL","BLOB","TINYBLOB","MEDIUMBLOB","LONGBLOB","BINARY","VARBINARY","JSON","ENUM","SET"];
  
  const highlighted = code.replace(/--[^\n]*/g, m => `<span style="color:${T.dim};font-style:italic">${m}</span>`)
    .replace(/\b(\d+(?:\.\d+)?)\b/g, `<span style="color:#fb923c">$1</span>`)
    .replace(/'([^']*)'/g, `<span style="color:#86efac">'$1'</span>`)
    .replace(new RegExp(`\\b(${keywords.join("|")})\\b`, "g"), `<span style="color:#f472b6;font-weight:600">$1</span>`)
    .replace(new RegExp(`\\b(${types.join("|")})\\b`, "g"), `<span style="color:#67e8f9;font-weight:600">$1</span>`);

  return (
    <div style={{ margin: "1.2rem 0", borderRadius: 10, overflow: "hidden", border: `1px solid ${T.border}` }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "6px 14px", background: "#0d0a06", borderBottom: `1px solid ${T.border}`
      }}>
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
        </div>
        <span style={{ color: T.dim, fontSize: 11, fontFamily: "monospace" }}>SQL</span>
        <button onClick={() => { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
          style={{ background: "none", border: `1px solid ${T.border}`, color: copied ? T.green : T.dim, borderRadius: 4, padding: "2px 8px", cursor: "pointer", fontSize: 10, fontFamily: "monospace" }}>
          {copied ? "✓" : "copy"}
        </button>
      </div>
      <pre style={{
        margin: 0, padding: "1rem 1.2rem", background: "#0d0a06",
        fontSize: 13, lineHeight: 1.8, color: T.text, overflowX: "auto",
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace"
      }}><code dangerouslySetInnerHTML={{ __html: highlighted }} /></pre>
    </div>
  );
}

/* ─── CHAPTER COMPONENTS ─────────────────────────────────────── */

function ChNumeric() {
  const [selected, setSelected] = useState(null);
  const sel = numericTypes.find(t => t.type === selected);
  
  return (
    <div>
      <SectionHead icon="🔢" title="Numeric Types" subtitle="Used to store whole numbers, decimals, and floating-point values. Choosing the right size saves storage and improves performance." />
      
      <Analogy emoji="📦" title="Storage Containers">
        Think of numeric types as containers of different sizes. You wouldn't ship a single ring in a shipping container — and you wouldn't try to fit a car in a shoebox. Pick the <strong>smallest type</strong> that comfortably holds your data. A phone number fits in BIGINT; a person's age fits in TINYINT.
      </Analogy>

      <p style={{ color: T.muted, fontSize: 13, marginBottom: 10, fontFamily: "monospace" }}>Click any row to inspect:</p>

      <div style={{ overflowX: "auto", borderRadius: 10, border: `1px solid ${T.border}` }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#0d0a06" }}>
              {["Type", "Bytes", "Signed Range", "Unsigned Range", "Best For"].map(h => (
                <th key={h} style={{ padding: "10px 14px", color: T.muted, fontFamily: "monospace", fontSize: 11, letterSpacing: 1, textAlign: "left", borderBottom: `1px solid ${T.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {numericTypes.map((t, i) => {
              const isAlt = i % 2 === 1;
              const isSel = selected === t.type;
              return (
                <tr key={t.type} onClick={() => setSelected(isSel ? null : t.type)}
                  style={{ background: isSel ? T.amber + "15" : isAlt ? "#1a1209" : T.surface, cursor: "pointer", transition: "background 0.2s" }}>
                  <td style={{ padding: "9px 14px", borderBottom: `1px solid ${T.border}` }}>
                    <Tag color={isSel ? T.amber : T.teal}>{t.type}</Tag>
                  </td>
                  <td style={{ padding: "9px 14px", color: t.bytes === "varies" ? T.amber : T.text, fontFamily: "monospace", fontSize: 12, borderBottom: `1px solid ${T.border}` }}>
                    {t.bytes}{typeof t.bytes === "number" ? "B" : ""}
                  </td>
                  <td style={{ padding: "9px 14px", color: T.muted, fontSize: 12, fontFamily: "monospace", borderBottom: `1px solid ${T.border}` }}>{t.signed}</td>
                  <td style={{ padding: "9px 14px", color: T.muted, fontSize: 12, fontFamily: "monospace", borderBottom: `1px solid ${T.border}` }}>{t.unsigned}</td>
                  <td style={{ padding: "9px 14px", color: T.text, fontSize: 12, borderBottom: `1px solid ${T.border}` }}>{t.use}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Storage visualizer */}
      <div style={{ margin: "1.5rem 0" }}>
        <p style={{ color: T.muted, fontSize: 12, fontFamily: "monospace", marginBottom: 8 }}>STORAGE SIZE COMPARISON (integer types)</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { label: "TINYINT", bytes: 1, color: T.green },
            { label: "SMALLINT", bytes: 2, color: T.teal },
            { label: "MEDIUMINT", bytes: 3, color: T.blue },
            { label: "INT", bytes: 4, color: T.amber },
            { label: "BIGINT", bytes: 8, color: T.pink },
          ].map(item => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: T.muted, fontFamily: "monospace", fontSize: 11, width: 80, flexShrink: 0 }}>{item.label}</span>
              <div style={{ flex: 1, background: T.card, borderRadius: 4, height: 20, overflow: "hidden" }}>
                <div style={{
                  width: `${(item.bytes / 8) * 100}%`, height: "100%",
                  background: `linear-gradient(90deg, ${item.color}cc, ${item.color}66)`,
                  borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: 6,
                  transition: "width 0.8s"
                }}>
                  <span style={{ color: "#000", fontSize: 10, fontFamily: "monospace", fontWeight: 700 }}>{item.bytes}B</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SQL code={`-- Whole numbers
age          TINYINT UNSIGNED,       -- 0-255, perfect for age
year_founded SMALLINT,               -- e.g. 1998
member_count INT,                    -- millions of members
tweet_id     BIGINT UNSIGNED,        -- Twitter/X style IDs

-- Exact decimals (NEVER use FLOAT for money!)
price        DECIMAL(10, 2),         -- 99999999.99 max, exact
salary       DECIMAL(12, 2),         -- accurate to the cent

-- Approximate (scientific/coordinate use only)
latitude     FLOAT,                  -- -90.0 to 90.0
temperature  DOUBLE,                 -- high precision readings`} />

      <Note type="error">
        <strong>Never use FLOAT or DOUBLE for currency.</strong> Floating point arithmetic introduces rounding errors — 0.1 + 0.2 = 0.30000000000000004 in floating point math. Use <code>DECIMAL(10,2)</code> for money.
      </Note>
    </div>
  );
}

function ChString() {
  const [activeType, setActiveType] = useState("VARCHAR(n)");
  const charDemo = [
    { type: "CHAR(10)", input: "Hi", stored: "Hi        ", bytes: 10, note: "Pads with spaces to fill 10 bytes" },
    { type: "VARCHAR(10)", input: "Hi", stored: "Hi", bytes: 3, note: "Stores only 2 chars + 1 length byte" },
  ];

  return (
    <div>
      <SectionHead icon="🔤" title="String / Character Types" subtitle="Store text data — from single characters to gigabytes of content. The right choice depends on length, variability, and how often you query it." />
      
      <Analogy emoji="📄" title="Paper Sizes">
        CHAR is like pre-cut paper — every sheet is exactly the same size whether you write one word or fill it completely. VARCHAR is like a sticky note that stretches — it's exactly as big as what you write. For short, fixed content (like a country code "KE"), CHAR wins. For variable names and emails, VARCHAR wins.
      </Analogy>

      {/* CHAR vs VARCHAR interactive */}
      <div style={{ background: "#0d0a06", border: `1px solid ${T.border}`, borderRadius: 10, padding: "1.2rem", margin: "1.2rem 0" }}>
        <p style={{ color: T.muted, fontFamily: "monospace", fontSize: 11, letterSpacing: 1, margin: "0 0 1rem" }}>CHAR vs VARCHAR · Storing "Hi"</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {charDemo.map(d => (
            <div key={d.type} style={{ background: T.card, borderRadius: 8, padding: "1rem", border: `1px solid ${T.border}` }}>
              <Tag color={T.amber}>{d.type}</Tag>
              <div style={{ margin: "10px 0 6px", fontFamily: "monospace", fontSize: 12 }}>
                <span style={{ color: T.muted }}>Stored: </span>
                {d.stored.split("").map((ch, i) => (
                  <span key={i} style={{
                    display: "inline-block", width: 18, height: 22, lineHeight: "22px", textAlign: "center",
                    background: ch === " " ? T.dim + "33" : T.amber + "22",
                    border: `1px solid ${ch === " " ? T.dim + "44" : T.amber + "44"}`,
                    color: ch === " " ? T.dim : T.cream, fontSize: 11, marginRight: 2, borderRadius: 3
                  }}>{ch === " " ? "·" : ch}</span>
                ))}
              </div>
              <div style={{ color: T.green, fontFamily: "monospace", fontSize: 12, marginBottom: 4 }}>{d.bytes} bytes used</div>
              <div style={{ color: T.muted, fontSize: 12 }}>{d.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ overflowX: "auto", borderRadius: 10, border: `1px solid ${T.border}` }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#0d0a06" }}>
              {["Type", "Max Length", "Storage", "Speed", "Best For"].map(h => (
                <th key={h} style={{ padding: "10px 14px", color: T.muted, fontFamily: "monospace", fontSize: 11, letterSpacing: 1, textAlign: "left", borderBottom: `1px solid ${T.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stringTypes.map((t, i) => (
              <tr key={t.type} onClick={() => setActiveType(t.type)}
                style={{ background: activeType === t.type ? T.amber + "11" : i % 2 ? "#1a1209" : T.surface, cursor: "pointer", transition: "background 0.2s" }}>
                <td style={{ padding: "9px 14px", borderBottom: `1px solid ${T.border}` }}><Tag color={activeType === t.type ? T.amber : T.purple}>{t.type}</Tag></td>
                <td style={{ padding: "9px 14px", color: T.muted, fontSize: 12, fontFamily: "monospace", borderBottom: `1px solid ${T.border}` }}>{t.max}</td>
                <td style={{ padding: "9px 14px", color: T.muted, fontSize: 12, fontFamily: "monospace", borderBottom: `1px solid ${T.border}` }}>{t.storage}</td>
                <td style={{ padding: "9px 14px", fontSize: 12, borderBottom: `1px solid ${T.border}` }}>{t.speed}</td>
                <td style={{ padding: "9px 14px", color: T.text, fontSize: 12, borderBottom: `1px solid ${T.border}` }}>{t.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SQL code={`CREATE TABLE articles (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  country_code CHAR(2),         -- Always 2 chars: "KE", "US", "GB"
  username    VARCHAR(50),      -- Variable, max 50 chars
  email       VARCHAR(255),     -- Emails vary in length
  title       VARCHAR(200),     -- Post title
  summary     TINYTEXT,         -- Short blurb (max 255 chars)
  body        TEXT,             -- Full article content
  footnotes   MEDIUMTEXT,       -- Long supplementary content
  raw_dump    LONGTEXT          -- Only if you truly need GBs
);`} />

      <Note type="tip">
        Use <strong>VARCHAR(255)</strong> for most text fields — it's the sweet spot. Only upgrade to TEXT when content can genuinely be thousands of characters long (e.g. blog posts, comments, descriptions).
      </Note>
    </div>
  );
}

function ChDateTime() {
  const [now] = useState(new Date());
  const pad = n => String(n).padStart(2, "0");
  const fmtDate = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const fmtTime = d => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const fmtDT = d => `${fmtDate(d)} ${fmtTime(d)}`;

  return (
    <div>
      <SectionHead icon="📅" title="Date & Time Types" subtitle="SQL provides specialized types for temporal data. Never store dates as VARCHAR strings — you lose sorting, filtering, and arithmetic capabilities." />

      <Analogy emoji="🕰️" title="Clocks & Calendars">
        Storing a date as VARCHAR("15th July 2024") is like writing appointments on sticky notes in random formats — "tomorrow", "next Fri", "07/15/24". It's unqueriable. SQL date types are like a shared, standardized wall calendar everyone reads the same way. You can ask: "give me all events in July" and it actually works.
      </Analogy>

      {/* Live demo */}
      <div style={{ background: "#0d0a06", border: `1px solid ${T.border}`, borderRadius: 10, padding: "1.2rem", margin: "1.2rem 0" }}>
        <p style={{ color: T.muted, fontFamily: "monospace", fontSize: 11, letterSpacing: 1, margin: "0 0 1rem" }}>HOW RIGHT NOW LOOKS IN EACH TYPE</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.7rem" }}>
          {[
            { type: "DATE",      val: fmtDate(now), color: T.blue },
            { type: "TIME",      val: fmtTime(now), color: T.teal },
            { type: "DATETIME",  val: fmtDT(now),   color: T.amber },
            { type: "TIMESTAMP", val: fmtDT(now) + " UTC", color: T.pink },
            { type: "YEAR",      val: String(now.getFullYear()), color: T.green },
          ].map(item => (
            <div key={item.type} style={{ background: T.card, borderRadius: 8, padding: "0.8rem", border: `1px solid ${item.color}33` }}>
              <Tag color={item.color}>{item.type}</Tag>
              <div style={{ color: T.text, fontFamily: "monospace", fontSize: 12, marginTop: 8, wordBreak: "break-all" }}>{item.val}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ overflowX: "auto", borderRadius: 10, border: `1px solid ${T.border}` }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#0d0a06" }}>
              {["Type", "Format", "Range", "Best For"].map(h => (
                <th key={h} style={{ padding: "10px 14px", color: T.muted, fontFamily: "monospace", fontSize: 11, letterSpacing: 1, textAlign: "left", borderBottom: `1px solid ${T.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dateTypes.map((t, i) => (
              <tr key={t.type} style={{ background: i % 2 ? "#1a1209" : T.surface }}>
                <td style={{ padding: "9px 14px", borderBottom: `1px solid ${T.border}` }}><Tag color={T.teal}>{t.type}</Tag></td>
                <td style={{ padding: "9px 14px", color: T.muted, fontFamily: "monospace", fontSize: 11, borderBottom: `1px solid ${T.border}` }}>{t.format}</td>
                <td style={{ padding: "9px 14px", color: t.range.includes("⚠️") ? T.amber : T.muted, fontSize: 12, borderBottom: `1px solid ${T.border}` }}>{t.range}</td>
                <td style={{ padding: "9px 14px", color: T.text, fontSize: 12, borderBottom: `1px solid ${T.border}` }}>{t.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SQL code={`CREATE TABLE events (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  title        VARCHAR(200),
  event_date   DATE,                            -- "2024-11-05"
  start_time   TIME,                            -- "09:00:00"
  ends_at      DATETIME,                        -- "2024-11-05 17:00:00"
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- auto-set!
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
               ON UPDATE CURRENT_TIMESTAMP      -- auto-updates!
);

-- Powerful date queries
SELECT * FROM events WHERE event_date BETWEEN '2024-01-01' AND '2024-12-31';
SELECT * FROM events WHERE MONTH(event_date) = 7;    -- July events
SELECT DATEDIFF(ends_at, event_date) AS duration FROM events;`} />

      <Note type="warn">
        <strong>TIMESTAMP has a Year 2038 problem!</strong> It's stored as a 32-bit Unix timestamp and maxes out on Jan 19, 2038. For future-facing dates (beyond 2038), use <strong>DATETIME</strong> instead. TIMESTAMP is still great for <code>created_at</code> on current data.
      </Note>
    </div>
  );
}

function ChBoolean() {
  return (
    <div>
      <SectionHead icon="☑️" title="Boolean Type" subtitle="Stores true/false values. SQL's implementation is surprisingly nuanced." />

      <Analogy emoji="💡" title="A Light Switch">
        Boolean is the simplest type — it's a light switch. Either ON (true/1) or OFF (false/0). But SQL's implementation has a twist: under the hood, BOOLEAN is just a TINYINT(1). The values 1 and 0 are stored, not the words "true" or "false."
      </Analogy>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8rem", margin: "1.2rem 0" }}>
        {[
          { label: "TRUE", value: "1", color: T.green, note: "Also accepts: 1, TRUE, 'true'" },
          { label: "FALSE", value: "0", color: T.red, note: "Also accepts: 0, FALSE, 'false'" },
          { label: "NULL", value: "?", color: T.dim, note: "Unknown / not set" },
        ].map(item => (
          <div key={item.label} style={{ background: T.card, border: `1px solid ${item.color}44`, borderRadius: 10, padding: "1.2rem", textAlign: "center" }}>
            <div style={{ fontSize: 32, color: item.color, fontFamily: "monospace", fontWeight: 700 }}>{item.value}</div>
            <Tag color={item.color}>{item.label}</Tag>
            <div style={{ color: T.muted, fontSize: 11, marginTop: 8 }}>{item.note}</div>
          </div>
        ))}
      </div>

      <SQL code={`CREATE TABLE members (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(100),
  is_active    BOOLEAN DEFAULT TRUE,     -- 1 or 0
  is_verified  TINYINT(1) DEFAULT 0,    -- Same as BOOLEAN
  has_paid     BOOL NOT NULL DEFAULT 0
);

-- Inserting boolean values
INSERT INTO members (name, is_active, is_verified)
VALUES ('Alice', TRUE, FALSE);

-- Querying booleans
SELECT * FROM members WHERE is_active = TRUE;
SELECT * FROM members WHERE is_verified = 1;       -- Same thing
SELECT * FROM members WHERE NOT is_active;         -- Inactive members
SELECT * FROM members WHERE has_paid IS NULL;      -- Unknown payment status`} />

      <Note type="info">
        SQL has three-valued logic: TRUE, FALSE, and <strong>NULL</strong> (unknown). NULL is NOT the same as FALSE. A column with no value set is NULL, which means "we don't know" — not "definitely false." Always use <code>IS NULL</code> or <code>IS NOT NULL</code>, never <code>= NULL</code>.
      </Note>
    </div>
  );
}

function ChBinary() {
  return (
    <div>
      <SectionHead icon="💾" title="Binary Types" subtitle="Store raw bytes — images, files, encrypted data, hashes. Use sparingly; files are usually better stored on disk or cloud storage." />

      <Analogy emoji="📁" title="Putting Files in Drawers">
        Storing a photo in a database BLOB is like printing every photo and filing it in a metal cabinet. It works, but the cabinet gets heavy fast and searching becomes slow. Better practice: store the file on disk (or S3/cloud), and just save the <em>path</em> ("images/user_42.jpg") as VARCHAR in the database.
      </Analogy>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.8rem", margin: "1.2rem 0" }}>
        {[
          { type: "BINARY(n)", max: "255 bytes", note: "Fixed-length raw bytes. Use for: MD5 hashes, UUIDs (binary form)", color: T.blue },
          { type: "VARBINARY(n)", max: "65,535 bytes", note: "Variable raw bytes. Encrypted tokens, binary data of varying length", color: T.teal },
          { type: "TINYBLOB", max: "255 bytes", note: "Tiny binary objects. Rarely used.", color: T.muted },
          { type: "BLOB", max: "65 KB", note: "Small files: thumbnails, icons, short audio clips", color: T.amber },
          { type: "MEDIUMBLOB", max: "16 MB", note: "Medium files: profile pictures, documents", color: "#f97316" },
          { type: "LONGBLOB", max: "4 GB", note: "Large files: videos, large datasets. Avoid in most cases.", color: T.red },
        ].map(item => (
          <div key={item.type} style={{ background: T.card, border: `1px solid ${item.color}33`, borderRadius: 10, padding: "1rem" }}>
            <Tag color={item.color}>{item.type}</Tag>
            <div style={{ color: T.text, fontFamily: "monospace", fontSize: 12, margin: "6px 0 4px" }}>Max: {item.max}</div>
            <div style={{ color: T.muted, fontSize: 12 }}>{item.note}</div>
          </div>
        ))}
      </div>

      <SQL code={`-- ✅ Good use: storing password hashes (fixed 32 bytes for SHA-256)
CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  password_hash BINARY(32),              -- SHA-256 is always 32 bytes
  session_token VARBINARY(64)            -- variable encrypted token
);

-- ✅ Acceptable: small profile image as BLOB
CREATE TABLE profiles (
  user_id   INT PRIMARY KEY,
  avatar    BLOB,                        -- small thumbnail only!
  avatar_url VARCHAR(500)               -- BETTER: store the URL instead
);

-- ❌ Avoid: large files in the DB
-- Store on AWS S3, Cloudflare R2, or local disk
-- Save only the path/URL in VARCHAR`} />

      <Note type="tip">
        The best practice is: <strong>never store large files in the database.</strong> Upload images/videos to cloud storage (AWS S3, Cloudflare R2, Firebase Storage) and save only the URL in a VARCHAR column. Your database stays lean and fast.
      </Note>
    </div>
  );
}

function ChJson() {
  return (
    <div>
      <SectionHead icon="📦" title="JSON Type" subtitle="MySQL 5.7+ and PostgreSQL support a native JSON column type — allowing flexible, schema-less data within a structured table." />

      <Analogy emoji="🎒" title="The Flexible Backpack">
        The JSON column is like a backpack in your otherwise organized locker. Everything else (name, email, date) has its own neat drawer. But the backpack can hold anything — a keyboard, a sandwich, three books — and you don't have to decide ahead of time. Great for <em>flexible, per-user settings</em> or <em>custom fields</em> that differ for every row.
      </Analogy>

      <SQL code={`CREATE TABLE products (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(200),
  price      DECIMAL(10, 2),
  attributes JSON                        -- flexible extra fields
);

-- Insert JSON data
INSERT INTO products (name, price, attributes)
VALUES (
  'Laptop Pro X',
  1299.99,
  '{"ram": "16GB", "storage": "512GB SSD", "color": "Silver", "ports": ["USB-C", "HDMI", "SD"]}'
);

-- Query INTO JSON fields (MySQL)
SELECT name, attributes->>'$.ram' AS ram
FROM products
WHERE attributes->>'$.color' = 'Silver';

-- Check if a key exists
SELECT * FROM products
WHERE JSON_CONTAINS_PATH(attributes, 'one', '$.storage');`} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", margin: "1.2rem 0" }}>
        <div style={{ background: T.card, border: `1px solid ${T.green}44`, borderRadius: 10, padding: "1rem" }}>
          <div style={{ color: T.green, fontFamily: "monospace", fontWeight: 700, marginBottom: 8, fontSize: 13 }}>✅ Use JSON when:</div>
          {["Data structure varies per row", "Fields are optional/sparse", "Prototyping quickly", "Config/settings storage", "Third-party API response caching"].map(i => (
            <div key={i} style={{ color: T.muted, fontSize: 12, padding: "3px 0" }}>• {i}</div>
          ))}
        </div>
        <div style={{ background: T.card, border: `1px solid ${T.red}44`, borderRadius: 10, padding: "1rem" }}>
          <div style={{ color: T.red, fontFamily: "monospace", fontWeight: 700, marginBottom: 8, fontSize: 13 }}>❌ Avoid JSON when:</div>
          {["You frequently filter by that field", "Data is always the same structure", "You need JOINs on that data", "Performance is critical", "You need to enforce types strictly"].map(i => (
            <div key={i} style={{ color: T.muted, fontSize: 12, padding: "3px 0" }}>• {i}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChEnum() {
  const [selectedSize, setSelectedSize] = useState("S");
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const [selectedDays, setSelectedDays] = useState(["Monday", "Wednesday"]);
  const toggleDay = d => setSelectedDays(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]);

  return (
    <div>
      <SectionHead icon="📋" title="ENUM & SET Types" subtitle="ENUM restricts a column to one of a fixed list of values. SET allows multiple values from a list. Both save storage and enforce data integrity." />

      <Analogy emoji="🎽" title="Clothing Sizes">
        ENUM is like a size tag on a shirt — it can ONLY be XS, S, M, L, XL, or XXL. Nothing else. You can't insert "Extra Large" or "huge" — it rejects anything not on the list. SET is like selecting toppings on a pizza — you can pick one, many, or all from the defined list.
      </Analogy>

      {/* Interactive ENUM Demo */}
      <div style={{ background: "#0d0a06", border: `1px solid ${T.border}`, borderRadius: 10, padding: "1.2rem", margin: "1.2rem 0" }}>
        <p style={{ color: T.muted, fontFamily: "monospace", fontSize: 11, letterSpacing: 1, margin: "0 0 1rem" }}>ENUM DEMO — Pick one size (like a database column would)</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {sizes.map(s => (
            <button key={s} onClick={() => setSelectedSize(s)} style={{
              background: selectedSize === s ? T.amber + "22" : T.card,
              border: `2px solid ${selectedSize === s ? T.amber : T.border}`,
              color: selectedSize === s ? T.amber : T.muted, borderRadius: 8,
              padding: "6px 16px", cursor: "pointer", fontFamily: "monospace",
              fontSize: 13, transition: "all 0.2s"
            }}>{s}</button>
          ))}
        </div>
        <div style={{ marginTop: 12, fontFamily: "monospace", fontSize: 12, color: T.muted }}>
          Stored value: <span style={{ color: T.amber }}>'{selectedSize}'</span>
          <span style={{ color: T.dim }}> — internally mapped to index {sizes.indexOf(selectedSize) + 1}</span>
        </div>
      </div>

      {/* Interactive SET Demo */}
      <div style={{ background: "#0d0a06", border: `1px solid ${T.border}`, borderRadius: 10, padding: "1.2rem", margin: "1.2rem 0" }}>
        <p style={{ color: T.muted, fontFamily: "monospace", fontSize: 11, letterSpacing: 1, margin: "0 0 1rem" }}>SET DEMO — Toggle working days (multiple allowed)</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {days.map(d => (
            <button key={d} onClick={() => toggleDay(d)} style={{
              background: selectedDays.includes(d) ? T.teal + "22" : T.card,
              border: `2px solid ${selectedDays.includes(d) ? T.teal : T.border}`,
              color: selectedDays.includes(d) ? T.teal : T.muted, borderRadius: 8,
              padding: "5px 12px", cursor: "pointer", fontFamily: "monospace",
              fontSize: 11, transition: "all 0.2s"
            }}>{d.slice(0, 3)}</button>
          ))}
        </div>
        <div style={{ marginTop: 12, fontFamily: "monospace", fontSize: 12, color: T.muted }}>
          Stored: <span style={{ color: T.teal }}>'{selectedDays.join(",")}'</span>
        </div>
      </div>

      <SQL code={`CREATE TABLE applications (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  status       ENUM('pending','approved','rejected','waitlisted')
               DEFAULT 'pending',
  shirt_size   ENUM('XS','S','M','L','XL','XXL'),
  available_days SET('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday')
);

-- Insert with ENUM
INSERT INTO applications (status, shirt_size, available_days)
VALUES ('pending', 'L', 'Monday,Wednesday,Friday');

-- Update status
UPDATE applications SET status = 'approved' WHERE id = 1;

-- Query by ENUM value
SELECT * FROM applications WHERE status = 'pending';

-- Query SET — find members available on Monday
SELECT * FROM applications
WHERE FIND_IN_SET('Monday', available_days);`} />

      <Note type="warn">
        Adding new values to an ENUM later requires an ALTER TABLE, which can be slow on large tables. If your list of values changes often, use a separate <strong>lookup table</strong> with a FOREIGN KEY instead.
      </Note>
    </div>
  );
}

function ChConstraints() {
  const constraints = [
    { name: "NOT NULL", color: T.red, icon: "🚫", desc: "Column must always have a value. NULL is rejected.", example: "name VARCHAR(100) NOT NULL" },
    { name: "DEFAULT", color: T.blue, icon: "📌", desc: "Sets an automatic value if none is provided on insert.", example: "role VARCHAR(20) DEFAULT 'member'" },
    { name: "UNIQUE", color: T.purple, icon: "🔂", desc: "No two rows can have the same value in this column.", example: "email VARCHAR(255) UNIQUE" },
    { name: "PRIMARY KEY", color: T.amber, icon: "🔑", desc: "Uniquely identifies each row. Combination of NOT NULL + UNIQUE. One per table.", example: "id INT PRIMARY KEY AUTO_INCREMENT" },
    { name: "FOREIGN KEY", color: T.teal, icon: "🔗", desc: "Links a column to the PRIMARY KEY of another table. Enforces referential integrity.", example: "FOREIGN KEY (user_id) REFERENCES users(id)" },
    { name: "CHECK", color: T.green, icon: "✅", desc: "Enforces a custom condition on values before they can be saved.", example: "CHECK (age >= 18 AND age <= 120)" },
    { name: "AUTO_INCREMENT", color: T.pink, icon: "⬆️", desc: "Automatically assigns the next integer. Used with INT PRIMARY KEY.", example: "id INT AUTO_INCREMENT PRIMARY KEY" },
  ];
  const [active, setActive] = useState("PRIMARY KEY");
  const sel = constraints.find(c => c.name === active);

  return (
    <div>
      <SectionHead icon="🔒" title="Constraints" subtitle="Constraints are rules enforced by the database engine itself — not just your application code. They are the last line of defense for data integrity." />

      <Analogy emoji="🏗️" title="Building Codes">
        Constraints are like building codes and architectural rules. A "NOT NULL" constraint is like saying the building MUST have a roof. "UNIQUE" is like no two buildings can share the same address. "FOREIGN KEY" is like saying an apartment can't reference a building that doesn't exist. These rules are enforced at the foundation level — no exceptions.
      </Analogy>

      {/* Interactive constraint explorer */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1rem" }}>
        {constraints.map(c => (
          <button key={c.name} onClick={() => setActive(c.name)} style={{
            background: active === c.name ? c.color + "22" : T.card,
            border: `2px solid ${active === c.name ? c.color : T.border}`,
            color: active === c.name ? c.color : T.muted, borderRadius: 8,
            padding: "5px 12px", cursor: "pointer", fontFamily: "monospace",
            fontSize: 11, transition: "all 0.2s", fontWeight: active === c.name ? 700 : 400
          }}>{c.icon} {c.name}</button>
        ))}
      </div>

      {sel && (
        <div style={{ background: sel.color + "11", border: `1px solid ${sel.color}44`, borderRadius: 10, padding: "1.2rem", marginBottom: "1.2rem", transition: "all 0.3s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 20 }}>{sel.icon}</span>
            <Tag color={sel.color}>{sel.name}</Tag>
          </div>
          <p style={{ margin: "0 0 10px", color: T.text, fontSize: 14, lineHeight: 1.7 }}>{sel.desc}</p>
          <div style={{ background: "#0d0a06", borderRadius: 6, padding: "0.6rem 1rem", fontFamily: "monospace", fontSize: 12, color: T.teal, border: `1px solid ${T.border}` }}>
            {sel.example}
          </div>
        </div>
      )}

      <SQL code={`CREATE TABLE members (
  -- AUTO_INCREMENT + PRIMARY KEY: unique row identity
  id           INT AUTO_INCREMENT PRIMARY KEY,

  -- NOT NULL: must always have a value
  full_name    VARCHAR(100) NOT NULL,

  -- UNIQUE + NOT NULL: no duplicate emails
  email        VARCHAR(255) NOT NULL UNIQUE,

  -- DEFAULT: automatic fallback value
  role         ENUM('member','admin','moderator') DEFAULT 'member',
  is_active    BOOLEAN DEFAULT TRUE,

  -- CHECK constraint: enforce business rule
  age          TINYINT UNSIGNED CHECK (age >= 18),

  -- Timestamps with defaults
  joined_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  -- FOREIGN KEY: must reference valid org id
  org_id       INT,
  CONSTRAINT fk_org FOREIGN KEY (org_id) REFERENCES organizations(id)
    ON DELETE SET NULL    -- if org deleted, set to NULL
    ON UPDATE CASCADE     -- if org id changes, update here too
);`} />

      <Note type="tip">
        <strong>Constraints beat application-level validation.</strong> Your app code can have bugs. Requests can bypass your API. But database constraints <em>always</em> run — they are enforced at the storage engine level, no matter how the data enters.
      </Note>
    </div>
  );
}

function ChChooser() {
  const scenarios = [
    { q: "Store a user's age", ans: "TINYINT UNSIGNED", why: "Age is 0–120, fits perfectly in 1 byte. No need for INT.", color: T.green },
    { q: "Store a price like 1,299.99", ans: "DECIMAL(10,2)", why: "Exact decimal math. FLOAT/DOUBLE would introduce rounding errors.", color: T.amber },
    { q: "Store a username (max 50 chars)", ans: "VARCHAR(50)", why: "Length varies per user. VARCHAR only uses what's needed.", color: T.blue },
    { q: "Store a 2-letter country code", ans: "CHAR(2)", why: "Always exactly 2 chars. CHAR avoids the length-byte overhead.", color: T.teal },
    { q: "Store a blog post body", ans: "TEXT", why: "Could be a few sentences or several paragraphs — variable length.", color: T.purple },
    { q: "Store date of birth", ans: "DATE", why: "Only need the date, not time. Enables date arithmetic and sorting.", color: T.pink },
    { q: "Store created/updated timestamps", ans: "TIMESTAMP with DEFAULT", why: "Auto-sets and auto-updates. Built for audit trails.", color: T.amber },
    { q: "Store a yes/no 'is verified' flag", ans: "BOOLEAN (TINYINT(1))", why: "Just 1 bit of info. 1 byte storage.", color: T.green },
    { q: "Store a status: pending/active/banned", ans: "ENUM('pending','active','banned')", why: "Fixed set of values. Enforced at DB level, stored efficiently.", color: T.red },
    { q: "Store a user's profile photo", ans: "VARCHAR(500) for URL", why: "Store file on S3/cloud, save only the URL. Keep DB lean.", color: T.teal },
    { q: "Store flexible product attributes", ans: "JSON", why: "Attributes vary by product type. JSON avoids hundreds of nullable columns.", color: T.blue },
    { q: "Store a Twitter-scale ID (billions)", ans: "BIGINT UNSIGNED", why: "INT maxes at ~4.3 billion. BIGINT handles 18+ quintillion.", color: T.pink },
  ];

  const [revealed, setRevealed] = useState({});
  const toggle = i => setRevealed(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <div>
      <SectionHead icon="🎯" title="Pick the Right Type" subtitle="The most common decision you'll make. Click each scenario to reveal the best choice and why." />

      <p style={{ color: T.muted, fontSize: 13, marginBottom: "1rem" }}>🖱️ Click each card to reveal the answer:</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "0.8rem" }}>
        {scenarios.map((s, i) => (
          <div key={i} onClick={() => toggle(i)} style={{
            background: revealed[i] ? s.color + "11" : T.card,
            border: `1px solid ${revealed[i] ? s.color + "55" : T.border}`,
            borderRadius: 10, padding: "1rem", cursor: "pointer",
            transition: "all 0.3s", transform: revealed[i] ? "none" : "none"
          }}>
            <div style={{ color: T.text, fontSize: 13, marginBottom: revealed[i] ? 10 : 0, lineHeight: 1.5 }}>
              <span style={{ color: T.muted, fontFamily: "monospace", fontSize: 11 }}>Q: </span>{s.q}
            </div>
            {revealed[i] && (
              <div>
                <Tag color={s.color}>{s.ans}</Tag>
                <p style={{ color: T.muted, fontSize: 12, margin: "8px 0 0", lineHeight: 1.6 }}>{s.why}</p>
              </div>
            )}
            {!revealed[i] && (
              <div style={{ color: T.dim, fontSize: 11, fontFamily: "monospace", marginTop: 6 }}>click to reveal →</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ChRealWorld() {
  return (
    <div>
      <SectionHead icon="🏗️" title="Real-World Table: Members System" subtitle="Everything comes together. Here's a production-quality table using the right type for every column — annotated with reasoning." />

      <SQL code={`-- A real-world members table (KAPM-style)
CREATE TABLE members (

  -- ─── Identity ────────────────────────────────────────────
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,  -- 4B rows max
  uuid         CHAR(36) NOT NULL UNIQUE,                 -- UUID always 36 chars

  -- ─── Personal Info ───────────────────────────────────────
  first_name   VARCHAR(50)  NOT NULL,
  last_name    VARCHAR(50)  NOT NULL,
  date_of_birth DATE,                                    -- Date only, no time
  gender       ENUM('male','female','non-binary','prefer_not_to_say'),
  nationality  CHAR(2),                                  -- "KE", "UG", "TZ"

  -- ─── Contact ────────────────────────────────────────────
  email        VARCHAR(255) NOT NULL UNIQUE,             -- RFC max is 254 chars
  phone        VARCHAR(20),                              -- International format
  website      VARCHAR(500),                             -- URLs can be long

  -- ─── Membership ─────────────────────────────────────────
  membership_type ENUM('student','associate','full','fellow','honorary')
                  NOT NULL DEFAULT 'student',
  membership_no   CHAR(10) UNIQUE,                       -- Fixed format: KPM-00042
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  is_verified     BOOLEAN NOT NULL DEFAULT FALSE,

  -- ─── Financials ─────────────────────────────────────────
  annual_fee   DECIMAL(8,2),                             -- Exact money value
  balance_due  DECIMAL(10,2) DEFAULT 0.00,

  -- ─── Professional ────────────────────────────────────────
  job_title    VARCHAR(100),
  organization VARCHAR(150),
  bio          TEXT,                                     -- Variable length bio
  skills       SET('project_mgmt','agile','risk','procurement','leadership'),
  experience_years TINYINT UNSIGNED CHECK (experience_years <= 60),

  -- ─── Media ──────────────────────────────────────────────
  avatar_url   VARCHAR(500),                             -- Cloud storage URL
  cover_url    VARCHAR(500),

  -- ─── Flexible Data ──────────────────────────────────────
  social_links JSON,           -- {"linkedin": "...", "twitter": "..."}
  preferences  JSON,           -- {"notifications": true, "theme": "dark"}

  -- ─── Timestamps ─────────────────────────────────────────
  joined_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  last_login   DATETIME,

  -- ─── Foreign Keys ───────────────────────────────────────
  region_id    SMALLINT UNSIGNED,
  referred_by  INT UNSIGNED,   -- self-referencing

  CONSTRAINT fk_region   FOREIGN KEY (region_id) REFERENCES regions(id),
  CONSTRAINT fk_referrer FOREIGN KEY (referred_by) REFERENCES members(id)
    ON DELETE SET NULL

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
--       ↑ Always use utf8mb4 for full Unicode + emoji support!`} />

      <Note type="tip">
        Always set your table's character set to <strong>utf8mb4</strong>, not the older utf8. MySQL's "utf8" is actually a broken subset that can't store emojis or certain languages. <strong>utf8mb4</strong> is the real full Unicode standard.
      </Note>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "0.7rem", margin: "1.2rem 0" }}>
        {[
          { label: "Numeric types used", count: "5", color: T.amber },
          { label: "String types used", count: "4", color: T.blue },
          { label: "Date/Time types", count: "3", color: T.teal },
          { label: "Boolean columns", count: "2", color: T.green },
          { label: "JSON columns", count: "2", color: T.purple },
          { label: "Constraints applied", count: "8+", color: T.pink },
        ].map(item => (
          <div key={item.label} style={{ background: T.card, border: `1px solid ${item.color}33`, borderRadius: 10, padding: "0.9rem", textAlign: "center" }}>
            <div style={{ color: item.color, fontSize: 28, fontWeight: 800, fontFamily: "monospace" }}>{item.count}</div>
            <div style={{ color: T.muted, fontSize: 11, marginTop: 4 }}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const chapterComponents = {
  numeric:     <ChNumeric />,
  string:      <ChString />,
  datetime:    <ChDateTime />,
  boolean:     <ChBoolean />,
  binary:      <ChBinary />,
  json:        <ChJson />,
  enum:        <ChEnum />,
  constraints: <ChConstraints />,
  chooser:     <ChChooser />,
  realworld:   <ChRealWorld />,
};

/* ─── MAIN APP ───────────────────────────────────────────────── */
export default function SqlAttributeTypes() {
  const [active, setActive] = useState("numeric");
  const contentRef = useRef(null);
  const idx = categories.findIndex(c => c.id === active);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(link);
  }, []);

  const navigate = id => {
    setActive(id);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: T.bg, fontFamily: "'Georgia', serif", overflow: "hidden" }}>
      {/* ── Sidebar ── */}
      <div style={{ width: 230, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        {/* Logo */}
        <div style={{ padding: "1.3rem 1rem 1rem", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ color: T.amber, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: 3, fontWeight: 700 }}>SQL</div>
          <div style={{ color: T.cream, fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 800, lineHeight: 1.2, marginTop: 2 }}>Attribute Types</div>
          <div style={{ color: T.dim, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, marginTop: 4 }}>A Complete Guide</div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: "auto", padding: "0.5rem 0" }}>
          {categories.map((cat, i) => {
            const isActive = active === cat.id;
            return (
              <button key={cat.id} onClick={() => navigate(cat.id)} style={{
                display: "flex", alignItems: "center", gap: 10, width: "100%",
                padding: "0.65rem 1rem", background: isActive ? T.amber + "18" : "none",
                border: "none", borderLeft: `3px solid ${isActive ? T.amber : "transparent"}`,
                cursor: "pointer", transition: "all 0.2s", textAlign: "left"
              }}>
                <span style={{ fontSize: 14 }}>{cat.icon}</span>
                <div>
                  <div style={{ color: isActive ? T.amber : T.muted, fontSize: 12, fontFamily: "'JetBrains Mono', monospace", fontWeight: isActive ? 700 : 400 }}>{cat.label}</div>
                  <div style={{ color: T.dim, fontSize: 9, fontFamily: "monospace" }}>{String(i + 1).padStart(2, "0")}</div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Progress */}
        <div style={{ padding: "1rem", borderTop: `1px solid ${T.border}` }}>
          <div style={{ color: T.dim, fontFamily: "monospace", fontSize: 10, marginBottom: 6 }}>
            {idx + 1} / {categories.length}
          </div>
          <div style={{ height: 3, background: T.border, borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${((idx + 1) / categories.length) * 100}%`,
              background: `linear-gradient(90deg, ${T.amber}, ${T.teal})`,
              transition: "width 0.4s", borderRadius: 3
            }} />
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div ref={contentRef} style={{ flex: 1, overflowY: "auto", padding: "2rem 2.5rem" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {chapterComponents[active]}

          {/* Prev / Next */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "3rem", paddingTop: "1.5rem", borderTop: `1px solid ${T.border}` }}>
            {idx > 0 ? (
              <button onClick={() => navigate(categories[idx - 1].id)} style={{
                background: T.card, border: `1px solid ${T.border}`, color: T.muted,
                borderRadius: 8, padding: "0.6rem 1.2rem", cursor: "pointer",
                fontFamily: "'JetBrains Mono', monospace", fontSize: 12, display: "flex", alignItems: "center", gap: 6
              }}>
                ← {categories[idx - 1].icon} {categories[idx - 1].label}
              </button>
            ) : <div />}
            {idx < categories.length - 1 && (
              <button onClick={() => navigate(categories[idx + 1].id)} style={{
                background: T.amber + "18", border: `1px solid ${T.amber}66`, color: T.amber,
                borderRadius: 8, padding: "0.6rem 1.2rem", cursor: "pointer",
                fontFamily: "'JetBrains Mono', monospace", fontSize: 12, display: "flex", alignItems: "center", gap: 6
              }}>
                {categories[idx + 1].icon} {categories[idx + 1].label} →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
