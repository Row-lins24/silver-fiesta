import { useState, useEffect, useRef } from "react";

const chapters = [
  { id: "intro", icon: "🏗️", title: "What is Back-End?" },
  { id: "request", icon: "🔄", title: "Request & Response" },
  { id: "server", icon: "🖥️", title: "Servers" },
  { id: "database", icon: "🗄️", title: "Databases" },
  { id: "api", icon: "🔌", title: "APIs & REST" },
  { id: "auth", icon: "🔐", title: "Auth & Security" },
  { id: "crud", icon: "📝", title: "HTTP & CRUD" },
  { id: "arch", icon: "🏛️", title: "Architecture" },
  { id: "cache", icon: "⚡", title: "Caching" },
  { id: "stack", icon: "🧰", title: "Tech Stack" },
];

/* ─── Reusable Components ─────────────────────────────────────── */

function CodeBlock({ code, lang = "js" }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div style={{ position: "relative", margin: "1.2rem 0" }}>
      <div style={{
        background: "#0d1117", border: "1px solid #30363d",
        borderRadius: 10, overflow: "hidden"
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "6px 14px", background: "#161b22", borderBottom: "1px solid #21262d"
        }}>
          <span style={{ color: "#8b949e", fontSize: 11, fontFamily: "monospace" }}>{lang}</span>
          <button onClick={copy} style={{
            background: "none", border: "1px solid #30363d", color: copied ? "#3fb950" : "#8b949e",
            borderRadius: 5, padding: "2px 10px", cursor: "pointer", fontSize: 11, fontFamily: "monospace"
          }}>{copied ? "✓ copied" : "copy"}</button>
        </div>
        <pre style={{
          margin: 0, padding: "1rem 1.2rem", overflowX: "auto",
          fontSize: 13, lineHeight: 1.7, color: "#e6edf3", fontFamily: "'Fira Code', 'Cascadia Code', monospace"
        }}><code dangerouslySetInnerHTML={{ __html: code }} /></pre>
      </div>
    </div>
  );
}

function Analogy({ icon, title, children }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #1a1f2e 0%, #141824 100%)",
      border: "1px solid #2a3a5c", borderLeft: "4px solid #58a6ff",
      borderRadius: 10, padding: "1rem 1.2rem", margin: "1.2rem 0"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <span style={{ color: "#58a6ff", fontWeight: 700, fontSize: 13, letterSpacing: 1, fontFamily: "monospace" }}>
          ANALOGY: {title}
        </span>
      </div>
      <p style={{ margin: 0, color: "#b0bec5", lineHeight: 1.7, fontSize: 14 }}>{children}</p>
    </div>
  );
}

function Callout({ type = "info", children }) {
  const styles = {
    info: { bg: "#1a2744", border: "#388bfd", icon: "💡", label: "KEY CONCEPT" },
    warn: { bg: "#2b1d0e", border: "#d29922", icon: "⚠️", label: "IMPORTANT" },
    tip:  { bg: "#12261e", border: "#3fb950", icon: "✅", label: "REMEMBER" },
  };
  const s = styles[type];
  return (
    <div style={{
      background: s.bg, border: `1px solid ${s.border}`, borderRadius: 8,
      padding: "0.9rem 1.2rem", margin: "1rem 0"
    }}>
      <span style={{ fontSize: 11, color: s.border, fontWeight: 700, fontFamily: "monospace", letterSpacing: 1 }}>
        {s.icon} {s.label}
      </span>
      <p style={{ margin: "6px 0 0", color: "#c9d1d9", fontSize: 14, lineHeight: 1.7 }}>{children}</p>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontFamily: "'Syne', 'Outfit', sans-serif", fontSize: "1.55rem",
      color: "#e6edf3", margin: "0 0 1.2rem", letterSpacing: "-0.5px",
      borderBottom: "1px solid #21262d", paddingBottom: "0.6rem"
    }}>{children}</h2>
  );
}

function SubTitle({ children }) {
  return (
    <h3 style={{
      fontFamily: "'Syne', sans-serif", fontSize: "1.05rem",
      color: "#58a6ff", margin: "1.6rem 0 0.6rem", letterSpacing: "0.3px"
    }}>{children}</h3>
  );
}

function P({ children }) {
  return <p style={{ color: "#b0bec5", lineHeight: 1.8, fontSize: 14.5, margin: "0.6rem 0" }}>{children}</p>;
}

/* ─── Diagrams ────────────────────────────────────────────────── */

function RequestResponseDiagram() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep(s => (s + 1) % 7), 1400);
    return () => clearInterval(t);
  }, []);

  const steps = [
    { label: "User types URL & hits Enter", pos: 0 },
    { label: "DNS resolves domain → IP address", pos: 1 },
    { label: "Browser sends HTTP Request", pos: 2 },
    { label: "Server receives & processes request", pos: 3 },
    { label: "Server queries Database if needed", pos: 4 },
    { label: "Server builds HTTP Response", pos: 5 },
    { label: "Browser renders the HTML/CSS/JS", pos: 6 },
  ];

  const active = steps[step];

  return (
    <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: 12, padding: "1.5rem", margin: "1.2rem 0" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
        {/* Browser */}
        <div style={{
          textAlign: "center", opacity: active.pos <= 2 || active.pos === 6 ? 1 : 0.4,
          transition: "opacity 0.4s"
        }}>
          <div style={{
            width: 80, height: 60, background: active.pos === 0 || active.pos === 6 ? "#1f6feb44" : "#161b22",
            border: `2px solid ${active.pos === 0 || active.pos === 6 ? "#388bfd" : "#30363d"}`,
            borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, transition: "all 0.4s", margin: "0 auto"
          }}>🌐</div>
          <div style={{ color: "#8b949e", fontSize: 11, marginTop: 6, fontFamily: "monospace" }}>BROWSER</div>
        </div>

        {/* Arrow 1 */}
        <div style={{ flex: 1, textAlign: "center", minWidth: 60 }}>
          <div style={{
            height: 2, background: active.pos >= 2 && active.pos <= 3 ? "#58a6ff" : "#21262d",
            position: "relative", transition: "background 0.4s", borderRadius: 2
          }}>
            <div style={{
              position: "absolute", right: -6, top: -5, color: active.pos >= 2 ? "#58a6ff" : "#21262d",
              fontSize: 12, transition: "color 0.4s"
            }}>▶</div>
          </div>
          <div style={{ color: "#3fb950", fontSize: 10, marginTop: 5, fontFamily: "monospace" }}>HTTP REQUEST</div>
          <div style={{
            height: 2, background: active.pos >= 5 ? "#3fb950" : "#21262d",
            position: "relative", marginTop: 8, transition: "background 0.4s", borderRadius: 2
          }}>
            <div style={{
              position: "absolute", left: -6, top: -5, color: active.pos >= 5 ? "#3fb950" : "#21262d",
              fontSize: 12, transition: "color 0.4s"
            }}>◀</div>
          </div>
          <div style={{ color: "#58a6ff", fontSize: 10, marginTop: 5, fontFamily: "monospace" }}>HTTP RESPONSE</div>
        </div>

        {/* Server */}
        <div style={{
          textAlign: "center", opacity: active.pos >= 3 ? 1 : 0.4, transition: "opacity 0.4s"
        }}>
          <div style={{
            width: 80, height: 60, background: active.pos === 3 || active.pos === 5 ? "#1a3a1a" : "#161b22",
            border: `2px solid ${active.pos === 3 || active.pos === 5 ? "#3fb950" : "#30363d"}`,
            borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, transition: "all 0.4s", margin: "0 auto"
          }}>🖥️</div>
          <div style={{ color: "#8b949e", fontSize: 11, marginTop: 6, fontFamily: "monospace" }}>SERVER</div>
        </div>

        {/* Arrow 2 */}
        <div style={{ flex: 1, textAlign: "center", minWidth: 60 }}>
          <div style={{
            height: 2, background: active.pos === 4 ? "#f0883e" : "#21262d",
            position: "relative", transition: "background 0.4s", borderRadius: 2
          }}>
            <div style={{
              position: "absolute", right: -6, top: -5, color: active.pos === 4 ? "#f0883e" : "#21262d",
              fontSize: 12, transition: "color 0.4s"
            }}>▶</div>
          </div>
          <div style={{ color: "#f0883e", fontSize: 10, marginTop: 5, fontFamily: "monospace" }}>SQL QUERY</div>
          <div style={{
            height: 2, background: active.pos === 4 ? "#f0883e" : "#21262d",
            position: "relative", marginTop: 8, transition: "background 0.4s", borderRadius: 2
          }}>
            <div style={{
              position: "absolute", left: -6, top: -5, color: active.pos === 4 ? "#f0883e" : "#21262d",
              fontSize: 12, transition: "color 0.4s"
            }}>◀</div>
          </div>
          <div style={{ color: "#f0883e", fontSize: 10, marginTop: 5, fontFamily: "monospace" }}>DATA</div>
        </div>

        {/* Database */}
        <div style={{
          textAlign: "center", opacity: active.pos === 4 ? 1 : 0.4, transition: "opacity 0.4s"
        }}>
          <div style={{
            width: 80, height: 60, background: active.pos === 4 ? "#2b1d0e" : "#161b22",
            border: `2px solid ${active.pos === 4 ? "#f0883e" : "#30363d"}`,
            borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, transition: "all 0.4s", margin: "0 auto"
          }}>🗄️</div>
          <div style={{ color: "#8b949e", fontSize: 11, marginTop: 6, fontFamily: "monospace" }}>DATABASE</div>
        </div>
      </div>

      {/* Step indicator */}
      <div style={{
        marginTop: "1.2rem", background: "#161b22", borderRadius: 8, padding: "0.7rem 1rem",
        textAlign: "center", border: "1px solid #21262d"
      }}>
        <span style={{ color: "#58a6ff", fontFamily: "monospace", fontSize: 12 }}>
          Step {step + 1}/7: </span>
        <span style={{ color: "#c9d1d9", fontSize: 13 }}>{active.label}</span>
      </div>

      {/* Progress dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 10 }}>
        {steps.map((_, i) => (
          <div key={i} onClick={() => setStep(i)} style={{
            width: 8, height: 8, borderRadius: "50%", cursor: "pointer",
            background: i === step ? "#58a6ff" : "#30363d", transition: "background 0.3s"
          }} />
        ))}
      </div>
    </div>
  );
}

function DatabaseComparisonDiagram() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", margin: "1.2rem 0" }}>
      {/* SQL */}
      <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: 12, padding: "1.2rem" }}>
        <div style={{ color: "#58a6ff", fontFamily: "monospace", fontWeight: 700, marginBottom: "0.8rem", fontSize: 13 }}>
          📊 SQL (Relational)
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, fontFamily: "monospace" }}>
            <thead>
              <tr>
                {["id", "name", "email"].map(h => (
                  <th key={h} style={{
                    background: "#161b22", color: "#8b949e", padding: "6px 10px",
                    border: "1px solid #30363d", textAlign: "left"
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["1", "Alice", "alice@x.com"],
                ["2", "Bob", "bob@x.com"],
                ["3", "Carol", "carol@x.com"],
              ].map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} style={{
                      color: j === 0 ? "#f0883e" : "#c9d1d9",
                      padding: "5px 10px", border: "1px solid #21262d"
                    }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ color: "#3fb950", fontSize: 11, marginTop: 10 }}>
          ✓ Structured · Strict Schema · Relationships<br/>
          ✓ ACID Transactions · Complex Queries<br/>
          Examples: MySQL, PostgreSQL, SQLite
        </div>
      </div>

      {/* NoSQL */}
      <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: 12, padding: "1.2rem" }}>
        <div style={{ color: "#f0883e", fontFamily: "monospace", fontWeight: 700, marginBottom: "0.8rem", fontSize: 13 }}>
          🔷 NoSQL (Document)
        </div>
        <pre style={{
          fontSize: 11, color: "#e6edf3", fontFamily: "monospace",
          background: "#161b22", padding: "0.7rem", borderRadius: 6,
          border: "1px solid #30363d", margin: 0, overflowX: "auto"
        }}>{`{
  "_id": "a1b2c3",
  "name": "Alice",
  "email": "alice@x.com",
  "posts": [
    { "title": "Hello" },
    { "title": "World" }
  ],
  "verified": true
}`}</pre>
        <div style={{ color: "#3fb950", fontSize: 11, marginTop: 10 }}>
          ✓ Flexible Schema · Nested Data<br/>
          ✓ Horizontal Scaling · Fast Reads<br/>
          Examples: MongoDB, Firebase, DynamoDB
        </div>
      </div>
    </div>
  );
}

function MvcDiagram() {
  const [active, setActive] = useState(null);
  const boxes = [
    {
      id: "m", label: "MODEL", icon: "🗄️", color: "#f0883e",
      desc: "Talks to the database. Defines data structure and business rules."
    },
    {
      id: "v", label: "VIEW", icon: "👁️", color: "#58a6ff",
      desc: "What the user sees. HTML templates, React components, JSON responses."
    },
    {
      id: "c", label: "CONTROLLER", icon: "🎛️", color: "#3fb950",
      desc: "The brain. Receives requests, uses Models, returns Views."
    },
  ];

  return (
    <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: 12, padding: "1.5rem", margin: "1.2rem 0" }}>
      <div style={{ color: "#8b949e", fontSize: 12, fontFamily: "monospace", marginBottom: "1rem", textAlign: "center" }}>
        Click a box to learn more
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap" }}>
        {boxes.map((b, i) => (
          <div key={b.id} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div
              onClick={() => setActive(active === b.id ? null : b.id)}
              style={{
                width: 90, height: 90, borderRadius: 12, cursor: "pointer",
                background: active === b.id ? `${b.color}22` : "#161b22",
                border: `2px solid ${active === b.id ? b.color : "#30363d"}`,
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", gap: 4, transition: "all 0.3s",
                transform: active === b.id ? "scale(1.08)" : "scale(1)"
              }}
            >
              <span style={{ fontSize: 24 }}>{b.icon}</span>
              <span style={{ color: b.color, fontSize: 10, fontFamily: "monospace", fontWeight: 700 }}>{b.label}</span>
            </div>
            {i < boxes.length - 1 && (
              <div style={{ color: "#30363d", fontSize: 20 }}>⟷</div>
            )}
          </div>
        ))}
      </div>
      {active && (
        <div style={{
          marginTop: "1rem", background: "#161b22", borderRadius: 8,
          padding: "0.8rem 1rem", border: `1px solid ${boxes.find(b => b.id === active)?.color}44`
        }}>
          <span style={{ color: boxes.find(b => b.id === active)?.color, fontFamily: "monospace", fontSize: 12, fontWeight: 700 }}>
            {boxes.find(b => b.id === active)?.label}: </span>
          <span style={{ color: "#c9d1d9", fontSize: 13 }}>{boxes.find(b => b.id === active)?.desc}</span>
        </div>
      )}
    </div>
  );
}

function HttpMethodsTable() {
  const methods = [
    { method: "GET", color: "#3fb950", desc: "Read / Fetch data", example: "GET /users/42", crud: "READ" },
    { method: "POST", color: "#58a6ff", desc: "Create new resource", example: "POST /users", crud: "CREATE" },
    { method: "PUT", color: "#f0883e", desc: "Update entire resource", example: "PUT /users/42", crud: "UPDATE" },
    { method: "PATCH", color: "#d2a8ff", desc: "Update partial resource", example: "PATCH /users/42", crud: "UPDATE" },
    { method: "DELETE", color: "#f85149", desc: "Remove a resource", example: "DELETE /users/42", crud: "DELETE" },
  ];

  return (
    <div style={{ margin: "1.2rem 0", overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: "monospace" }}>
        <thead>
          <tr>
            {["Method", "Operation", "Example", "CRUD"].map(h => (
              <th key={h} style={{
                background: "#161b22", color: "#8b949e", padding: "10px 14px",
                border: "1px solid #30363d", textAlign: "left", fontSize: 11, letterSpacing: 1
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {methods.map(m => (
            <tr key={m.method} style={{ transition: "background 0.2s" }}>
              <td style={{ padding: "9px 14px", border: "1px solid #21262d" }}>
                <span style={{
                  color: m.color, fontWeight: 700, background: `${m.color}15`,
                  padding: "2px 8px", borderRadius: 4
                }}>{m.method}</span>
              </td>
              <td style={{ color: "#c9d1d9", padding: "9px 14px", border: "1px solid #21262d" }}>{m.desc}</td>
              <td style={{ color: "#8b949e", padding: "9px 14px", border: "1px solid #21262d" }}>{m.example}</td>
              <td style={{ padding: "9px 14px", border: "1px solid #21262d" }}>
                <span style={{
                  color: m.color, fontSize: 10, fontWeight: 700,
                  background: `${m.color}15`, padding: "2px 8px", borderRadius: 4
                }}>{m.crud}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TechStackGrid() {
  const stacks = [
    { name: "Node.js", icon: "💚", lang: "JavaScript", use: "Fast I/O, Real-time apps", color: "#3fb950" },
    { name: "Django", icon: "🐍", lang: "Python", use: "Rapid dev, AI/ML integration", color: "#3572A5" },
    { name: "Spring Boot", icon: "🌱", lang: "Java", use: "Enterprise, Banking systems", color: "#6db33f" },
    { name: "Laravel", icon: "🔺", lang: "PHP", use: "Web apps, E-commerce", color: "#ff2d20" },
    { name: "Ruby on Rails", icon: "💎", lang: "Ruby", use: "Startups, Quick prototypes", color: "#cc0000" },
    { name: "FastAPI", icon: "⚡", lang: "Python", use: "High-performance APIs", color: "#009688" },
    { name: "Go (Gin)", icon: "🐹", lang: "Go", use: "Microservices, High load", color: "#00add8" },
    { name: "Express.js", icon: "🚂", lang: "JavaScript", use: "Minimal, flexible APIs", color: "#f0883e" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "0.8rem", margin: "1.2rem 0" }}>
      {stacks.map(s => (
        <div key={s.name} style={{
          background: "#161b22", border: "1px solid #30363d", borderRadius: 10,
          padding: "1rem", borderTop: `3px solid ${s.color}`,
          transition: "transform 0.2s, border-color 0.2s",
          cursor: "default"
        }}
          onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
          onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
        >
          <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
          <div style={{ color: "#e6edf3", fontWeight: 700, fontSize: 13, fontFamily: "monospace" }}>{s.name}</div>
          <div style={{ color: s.color, fontSize: 11, marginTop: 2, fontFamily: "monospace" }}>{s.lang}</div>
          <div style={{ color: "#8b949e", fontSize: 11, marginTop: 4 }}>{s.use}</div>
        </div>
      ))}
    </div>
  );
}

/* ─── Chapter Content ─────────────────────────────────────────── */

function ChapterIntro() {
  return (
    <div>
      <SectionTitle>🏗️ What is Back-End Development?</SectionTitle>
      <P>
        Every website or app you use has two sides: the <strong style={{ color: "#58a6ff" }}>Front-End</strong> (what you see — buttons, colors, animations) and the <strong style={{ color: "#3fb950" }}>Back-End</strong> (the engine powering it all behind the scenes).
      </P>
      <Analogy icon="🍽️" title="The Restaurant">
        Imagine a restaurant. The <strong>front-end</strong> is the beautiful dining room — the décor, the menus, the waiter. The <strong>back-end</strong> is the <em>kitchen</em> — where food is prepared, recipes are followed, ingredients are stored, and orders are processed. Customers never see the kitchen, but without it, no food ever arrives.
      </Analogy>
      <P>
        The back-end is responsible for <strong style={{ color: "#f0883e" }}>three core things</strong>:
      </P>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.8rem", margin: "1rem 0" }}>
        {[
          { icon: "🧠", title: "Logic", desc: "Processing rules, calculations, decisions" },
          { icon: "🗄️", title: "Data", desc: "Storing and retrieving information in databases" },
          { icon: "🔗", title: "Communication", desc: "Serving data to front-ends via APIs" },
        ].map(item => (
          <div key={item.title} style={{
            background: "#161b22", border: "1px solid #30363d", borderRadius: 10,
            padding: "1rem", textAlign: "center"
          }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{item.icon}</div>
            <div style={{ color: "#58a6ff", fontWeight: 700, fontSize: 14 }}>{item.title}</div>
            <div style={{ color: "#8b949e", fontSize: 12, marginTop: 4 }}>{item.desc}</div>
          </div>
        ))}
      </div>
      <Callout type="info">
        Back-end code runs on a <strong>server</strong> — a computer that is always on, always connected to the internet, and waiting for requests from users. You never directly interact with it.
      </Callout>
      <SubTitle>Front-End vs. Back-End at a Glance</SubTitle>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {["", "Front-End", "Back-End"].map(h => (
                <th key={h} style={{ background: "#161b22", color: "#8b949e", padding: "10px 14px", border: "1px solid #30363d", textAlign: "left", fontFamily: "monospace", fontSize: 11 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["Runs on", "User's browser", "Server (cloud/datacenter)"],
              ["Languages", "HTML, CSS, JavaScript", "Python, Node.js, Java, Go, PHP"],
              ["Visible?", "Yes — users see it", "No — invisible to users"],
              ["Job", "Display data, UI interactions", "Process logic, manage data"],
              ["Analogy", "Restaurant dining room", "Restaurant kitchen"],
            ].map(([label, front, back]) => (
              <tr key={label}>
                <td style={{ color: "#8b949e", padding: "8px 14px", border: "1px solid #21262d", fontFamily: "monospace", fontSize: 11 }}>{label}</td>
                <td style={{ color: "#58a6ff", padding: "8px 14px", border: "1px solid #21262d" }}>{front}</td>
                <td style={{ color: "#3fb950", padding: "8px 14px", border: "1px solid #21262d" }}>{back}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ChapterRequest() {
  return (
    <div>
      <SectionTitle>🔄 The Request–Response Cycle</SectionTitle>
      <P>
        Every interaction on the web follows one fundamental pattern: a client <strong style={{ color: "#58a6ff" }}>sends a request</strong>, and a server <strong style={{ color: "#3fb950" }}>sends back a response</strong>. This is the heartbeat of the internet.
      </P>
      <Analogy icon="📮" title="Sending a Letter">
        You (the browser) write a letter (HTTP Request) and send it to an address (the server). The server reads your letter, prepares a reply, and posts it back. The reply is the HTTP Response — it might contain a webpage, JSON data, or an error message.
      </Analogy>
      <RequestResponseDiagram />
      <SubTitle>What's Inside an HTTP Request?</SubTitle>
      <CodeBlock lang="http" code={`GET /api/users/42 HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
Content-Type: application/json
Accept: application/json

<span style="color:#8b949e">// ↑ Method  ↑ Path  ↑ Headers (metadata)
// Body is empty for GET; POST/PUT would have JSON data here</span>`} />
      <SubTitle>What's Inside an HTTP Response?</SubTitle>
      <CodeBlock lang="http" code={`HTTP/1.1 200 OK
Content-Type: application/json
X-Request-Id: a1b2c3d4

{
  "id": 42,
  "name": "Alice Kimani",
  "email": "alice@kapm.co.ke",
  "role": "admin"
}

<span style="color:#8b949e">// ↑ Status code (200 = Success)
// Headers describe the response
// Body = the actual data</span>`} />
      <SubTitle>Common HTTP Status Codes</SubTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.6rem", margin: "1rem 0" }}>
        {[
          { code: "200 OK", desc: "Everything worked ✅", color: "#3fb950" },
          { code: "201 Created", desc: "Resource was created", color: "#3fb950" },
          { code: "301 Redirect", desc: "Moved to new URL", color: "#d2a8ff" },
          { code: "400 Bad Request", desc: "Client sent wrong data", color: "#d29922" },
          { code: "401 Unauthorized", desc: "Not logged in", color: "#d29922" },
          { code: "403 Forbidden", desc: "No permission", color: "#d29922" },
          { code: "404 Not Found", desc: "Resource doesn't exist", color: "#f85149" },
          { code: "500 Server Error", desc: "Server crashed/bug", color: "#f85149" },
        ].map(s => (
          <div key={s.code} style={{
            background: "#161b22", border: `1px solid ${s.color}33`,
            borderRadius: 8, padding: "0.7rem 1rem"
          }}>
            <div style={{ color: s.color, fontFamily: "monospace", fontWeight: 700, fontSize: 13 }}>{s.code}</div>
            <div style={{ color: "#8b949e", fontSize: 12, marginTop: 3 }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChapterServer() {
  return (
    <div>
      <SectionTitle>🖥️ Servers</SectionTitle>
      <P>A <strong style={{ color: "#58a6ff" }}>server</strong> is just a computer — but one that is always on, always connected to the internet, and runs special software that listens for and responds to requests.</P>
      <Analogy icon="📞" title="The Call Center">
        A server is like a call center. It sits there 24/7, waiting for calls (requests). When a call comes in, it looks up the answer (processes logic, queries data), and responds. It can handle thousands of calls simultaneously.
      </Analogy>
      <SubTitle>What Does a Server Actually Do?</SubTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", margin: "1rem 0" }}>
        {[
          { icon: "👂", title: "Listens", desc: "On a specific PORT (like 3000, 8080, 443) for incoming connections" },
          { icon: "🔍", title: "Routes", desc: "Matches the URL path to the right function (route handler)" },
          { icon: "⚙️", title: "Processes", desc: "Runs your code: validates data, applies business logic" },
          { icon: "📤", title: "Responds", desc: "Sends back JSON, HTML, files, or error messages" },
        ].map(item => (
          <div key={item.title} style={{
            background: "#161b22", border: "1px solid #30363d", borderRadius: 10, padding: "1rem"
          }}>
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <div style={{ color: "#58a6ff", fontWeight: 700, marginTop: 6, fontSize: 13 }}>{item.title}</div>
            <div style={{ color: "#8b949e", fontSize: 12, marginTop: 4 }}>{item.desc}</div>
          </div>
        ))}
      </div>
      <SubTitle>A Simple Node.js Server</SubTitle>
      <CodeBlock lang="javascript" code={`<span style="color:#ff7b72">const</span> express = <span style="color:#d2a8ff">require</span>(<span style="color:#a5d6ff">'express'</span>);
<span style="color:#ff7b72">const</span> app = <span style="color:#d2a8ff">express</span>();

<span style="color:#8b949e">// Route: when someone visits /hello, run this function</span>
app.<span style="color:#d2a8ff">get</span>(<span style="color:#a5d6ff">'/hello'</span>, (req, res) => {
  res.<span style="color:#d2a8ff">json</span>({ message: <span style="color:#a5d6ff">'Hello, World!'</span> });
});

<span style="color:#8b949e">// Route: get a user by ID</span>
app.<span style="color:#d2a8ff">get</span>(<span style="color:#a5d6ff">'/users/:id'</span>, (req, res) => {
  <span style="color:#ff7b72">const</span> userId = req.params.id; <span style="color:#8b949e">// extract from URL</span>
  res.<span style="color:#d2a8ff">json</span>({ id: userId, name: <span style="color:#a5d6ff">'Alice'</span> });
});

<span style="color:#8b949e">// Start listening on port 3000</span>
app.<span style="color:#d2a8ff">listen</span>(<span style="color:#f0883e">3000</span>, () => {
  console.<span style="color:#d2a8ff">log</span>(<span style="color:#a5d6ff">'Server running on port 3000 🚀'</span>);
});`} />
      <Callout type="tip">
        A <strong>port</strong> is like an apartment number in a building. The server is the building (IP address), and the port tells traffic exactly which "door" to knock on. Port 80 = HTTP, Port 443 = HTTPS, Port 3000 = common dev server.
      </Callout>
    </div>
  );
}

function ChapterDatabase() {
  return (
    <div>
      <SectionTitle>🗄️ Databases</SectionTitle>
      <P>
        A <strong style={{ color: "#58a6ff" }}>database</strong> is an organized system for storing and retrieving data persistently. Without databases, all data would disappear when the server restarts.
      </P>
      <Analogy icon="🗂️" title="The Filing Cabinet">
        A database is a giant, super-fast, organized filing cabinet. You can store millions of documents (rows/records), and instantly find any one of them by asking a specific question — like "give me all orders placed in Nairobi this month."
      </Analogy>
      <SubTitle>SQL vs NoSQL — The Two Main Camps</SubTitle>
      <DatabaseComparisonDiagram />
      <SubTitle>When to Use Which?</SubTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", margin: "1rem 0" }}>
        <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: 10, padding: "1rem" }}>
          <div style={{ color: "#58a6ff", fontWeight: 700, marginBottom: 8, fontFamily: "monospace" }}>Use SQL when...</div>
          {["Data is highly structured", "You need relationships (users → orders)", "Financial/transactional data", "Complex queries with JOINs", "e.g. Banking, E-commerce"].map(item => (
            <div key={item} style={{ color: "#c9d1d9", fontSize: 13, padding: "3px 0" }}>✓ {item}</div>
          ))}
        </div>
        <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: 10, padding: "1rem" }}>
          <div style={{ color: "#f0883e", fontWeight: 700, marginBottom: 8, fontFamily: "monospace" }}>Use NoSQL when...</div>
          {["Data is flexible/schema-less", "Need to scale horizontally fast", "Storing documents, JSON, blobs", "Real-time apps, social feeds", "e.g. Chats, Catalogs, Logs"].map(item => (
            <div key={item} style={{ color: "#c9d1d9", fontSize: 13, padding: "3px 0" }}>✓ {item}</div>
          ))}
        </div>
      </div>
      <SubTitle>Basic SQL Queries</SubTitle>
      <CodeBlock lang="sql" code={`<span style="color:#8b949e">-- Get all members from the KAPM database</span>
<span style="color:#ff7b72">SELECT</span> * <span style="color:#ff7b72">FROM</span> members;

<span style="color:#8b949e">-- Find a specific member</span>
<span style="color:#ff7b72">SELECT</span> name, email <span style="color:#ff7b72">FROM</span> members <span style="color:#ff7b72">WHERE</span> id = <span style="color:#f0883e">42</span>;

<span style="color:#8b949e">-- Insert a new member</span>
<span style="color:#ff7b72">INSERT INTO</span> members (name, email, role)
<span style="color:#ff7b72">VALUES</span> (<span style="color:#a5d6ff">'Alice Kamau'</span>, <span style="color:#a5d6ff">'alice@kapm.ke'</span>, <span style="color:#a5d6ff">'member'</span>);

<span style="color:#8b949e">-- Update a record</span>
<span style="color:#ff7b72">UPDATE</span> members <span style="color:#ff7b72">SET</span> role = <span style="color:#a5d6ff">'admin'</span> <span style="color:#ff7b72">WHERE</span> id = <span style="color:#f0883e">42</span>;

<span style="color:#8b949e">-- Delete a record</span>
<span style="color:#ff7b72">DELETE FROM</span> members <span style="color:#ff7b72">WHERE</span> id = <span style="color:#f0883e">42</span>;`} />
    </div>
  );
}

function ChapterApi() {
  return (
    <div>
      <SectionTitle>🔌 APIs & REST</SectionTitle>
      <P>
        An <strong style={{ color: "#58a6ff" }}>API</strong> (Application Programming Interface) is a set of rules that allows different software systems to talk to each other. A <strong style={{ color: "#3fb950" }}>REST API</strong> is the most common style — it uses standard HTTP methods and URLs.
      </P>
      <Analogy icon="🍽️" title="The Restaurant Menu">
        An API is the restaurant's menu. It lists exactly what you can order (available endpoints), how to order it (HTTP method + URL), what options you have (request parameters), and what you'll receive (response format). You don't need to know how the kitchen (server) works — you just follow the menu.
      </Analogy>
      <SubTitle>REST API Design — Resource-Based URLs</SubTitle>
      <CodeBlock lang="http" code={`<span style="color:#8b949e">// Think of each URL as a "noun" (resource)
// Methods are the "verbs" (actions)</span>

<span style="color:#3fb950">GET</span>    /api/members          <span style="color:#8b949e">→ List all members</span>
<span style="color:#3fb950">GET</span>    /api/members/42       <span style="color:#8b949e">→ Get member #42</span>
<span style="color:#58a6ff">POST</span>   /api/members          <span style="color:#8b949e">→ Create new member</span>
<span style="color:#f0883e">PUT</span>    /api/members/42       <span style="color:#8b949e">→ Replace member #42</span>
<span style="color:#d2a8ff">PATCH</span>  /api/members/42       <span style="color:#8b949e">→ Update part of member #42</span>
<span style="color:#f85149">DELETE</span> /api/members/42       <span style="color:#8b949e">→ Delete member #42</span>

<span style="color:#8b949e">// Nested resources</span>
<span style="color:#3fb950">GET</span>    /api/events/5/attendees  <span style="color:#8b949e">→ Attendees of event #5</span>`} />
      <SubTitle>A Real API Endpoint in Node.js</SubTitle>
      <CodeBlock lang="javascript" code={`<span style="color:#8b949e">// POST /api/members — Create a new KAPM member</span>
app.<span style="color:#d2a8ff">post</span>(<span style="color:#a5d6ff">'/api/members'</span>, <span style="color:#ff7b72">async</span> (req, res) => {
  <span style="color:#ff7b72">try</span> {
    <span style="color:#ff7b72">const</span> { name, email, membershipType } = req.body;
    
    <span style="color:#8b949e">// 1. Validate the input</span>
    <span style="color:#ff7b72">if</span> (!name || !email) {
      <span style="color:#ff7b72">return</span> res.<span style="color:#d2a8ff">status</span>(<span style="color:#f0883e">400</span>).<span style="color:#d2a8ff">json</span>({ error: <span style="color:#a5d6ff">'Name and email required'</span> });
    }
    
    <span style="color:#8b949e">// 2. Save to database</span>
    <span style="color:#ff7b72">const</span> newMember = <span style="color:#ff7b72">await</span> db.<span style="color:#d2a8ff">create</span>({ name, email, membershipType });
    
    <span style="color:#8b949e">// 3. Return the created resource</span>
    res.<span style="color:#d2a8ff">status</span>(<span style="color:#f0883e">201</span>).<span style="color:#d2a8ff">json</span>(newMember);
    
  } <span style="color:#ff7b72">catch</span> (error) {
    res.<span style="color:#d2a8ff">status</span>(<span style="color:#f0883e">500</span>).<span style="color:#d2a8ff">json</span>({ error: <span style="color:#a5d6ff">'Something went wrong'</span> });
  }
});`} />
      <Callout type="tip">
        REST APIs return data as <strong>JSON</strong> (JavaScript Object Notation) — a lightweight, human-readable format that both servers and browsers understand natively.
      </Callout>
    </div>
  );
}

function ChapterAuth() {
  return (
    <div>
      <SectionTitle>🔐 Authentication & Authorization</SectionTitle>
      <P>
        Two concepts that are often confused but are completely different:
      </P>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", margin: "1rem 0" }}>
        <div style={{ background: "#1a2744", border: "1px solid #388bfd", borderRadius: 10, padding: "1.2rem" }}>
          <div style={{ fontSize: 24 }}>🪪</div>
          <div style={{ color: "#58a6ff", fontWeight: 700, fontSize: 15, margin: "8px 0 4px" }}>Authentication</div>
          <div style={{ color: "#c9d1d9", fontSize: 13 }}><em>"Who are you?"</em><br />Verifying identity — like logging in with email + password</div>
        </div>
        <div style={{ background: "#12261e", border: "1px solid #3fb950", borderRadius: 10, padding: "1.2rem" }}>
          <div style={{ fontSize: 24 }}>🔑</div>
          <div style={{ color: "#3fb950", fontWeight: 700, fontSize: 15, margin: "8px 0 4px" }}>Authorization</div>
          <div style={{ color: "#c9d1d9", fontSize: 13 }}><em>"What can you do?"</em><br />Checking permissions — admins can delete, members can only view</div>
        </div>
      </div>
      <Analogy icon="🏨" title="The Hotel Key Card">
        Authentication = checking in at the hotel front desk and proving who you are (ID + booking). You get a key card. Authorization = what that key card unlocks. A regular guest key opens room 305. A master key opens every room. The <strong>manager key</strong> also unlocks the safe.
      </Analogy>
      <SubTitle>JWT — JSON Web Tokens</SubTitle>
      <P>The most popular method for stateless authentication in modern APIs. After login, the server gives the client a <strong style={{ color: "#f0883e" }}>token</strong> that proves their identity for future requests — no need to check the database every time.</P>
      <CodeBlock lang="javascript" code={`<span style="color:#8b949e">// 1. LOGIN — User provides credentials</span>
app.<span style="color:#d2a8ff">post</span>(<span style="color:#a5d6ff">'/auth/login'</span>, <span style="color:#ff7b72">async</span> (req, res) => {
  <span style="color:#ff7b72">const</span> { email, password } = req.body;
  
  <span style="color:#8b949e">// Find user in database</span>
  <span style="color:#ff7b72">const</span> user = <span style="color:#ff7b72">await</span> User.<span style="color:#d2a8ff">findOne</span>({ email });
  
  <span style="color:#8b949e">// Compare hashed passwords (NEVER store plain text!)</span>
  <span style="color:#ff7b72">const</span> valid = <span style="color:#ff7b72">await</span> bcrypt.<span style="color:#d2a8ff">compare</span>(password, user.hashedPassword);
  
  <span style="color:#ff7b72">if</span> (!valid) <span style="color:#ff7b72">return</span> res.<span style="color:#d2a8ff">status</span>(<span style="color:#f0883e">401</span>).<span style="color:#d2a8ff">json</span>({ error: <span style="color:#a5d6ff">'Invalid credentials'</span> });
  
  <span style="color:#8b949e">// Issue a JWT token (valid 24h)</span>
  <span style="color:#ff7b72">const</span> token = jwt.<span style="color:#d2a8ff">sign</span>({ userId: user.id, role: user.role }, SECRET, { expiresIn: <span style="color:#a5d6ff">'24h'</span> });
  
  res.<span style="color:#d2a8ff">json</span>({ token });
});

<span style="color:#8b949e">// 2. MIDDLEWARE — Protect routes, check the token</span>
<span style="color:#ff7b72">function</span> <span style="color:#d2a8ff">requireAuth</span>(req, res, next) {
  <span style="color:#ff7b72">const</span> token = req.headers.authorization?.<span style="color:#d2a8ff">split</span>(<span style="color:#a5d6ff">' '</span>)[<span style="color:#f0883e">1</span>];
  <span style="color:#ff7b72">if</span> (!token) <span style="color:#ff7b72">return</span> res.<span style="color:#d2a8ff">status</span>(<span style="color:#f0883e">401</span>).<span style="color:#d2a8ff">json</span>({ error: <span style="color:#a5d6ff">'Login required'</span> });
  req.user = jwt.<span style="color:#d2a8ff">verify</span>(token, SECRET); <span style="color:#8b949e">// decode & attach to request</span>
  <span style="color:#d2a8ff">next</span>(); <span style="color:#8b949e">// continue to route handler</span>
}`} />
      <Callout type="warn">
        NEVER store passwords as plain text. Always use a hashing algorithm like <strong>bcrypt</strong>. Hashing is one-way — you can verify a password without ever being able to reverse it.
      </Callout>
    </div>
  );
}

function ChapterCrud() {
  return (
    <div>
      <SectionTitle>📝 HTTP Methods & CRUD</SectionTitle>
      <P>
        <strong style={{ color: "#58a6ff" }}>CRUD</strong> stands for the four fundamental database operations: <strong>C</strong>reate, <strong>R</strong>ead, <strong>U</strong>pdate, <strong>D</strong>elete. These map directly to HTTP methods.
      </P>
      <Analogy icon="📒" title="A Notebook">
        CRUD is like managing a notebook: you can <strong>add</strong> a new page (Create), <strong>read</strong> a page (Read), <strong>edit</strong> what's written (Update), and <strong>rip out</strong> a page (Delete). Every app boils down to these four operations.
      </Analogy>
      <HttpMethodsTable />
      <SubTitle>Full CRUD Example — Members API</SubTitle>
      <CodeBlock lang="javascript" code={`<span style="color:#3fb950">// READ — Get all members</span>
app.<span style="color:#d2a8ff">get</span>(<span style="color:#a5d6ff">'/api/members'</span>, <span style="color:#ff7b72">async</span> (req, res) => {
  <span style="color:#ff7b72">const</span> members = <span style="color:#ff7b72">await</span> Member.<span style="color:#d2a8ff">findAll</span>();
  res.<span style="color:#d2a8ff">json</span>(members);
});

<span style="color:#58a6ff">// CREATE — Add a new member</span>
app.<span style="color:#d2a8ff">post</span>(<span style="color:#a5d6ff">'/api/members'</span>, <span style="color:#ff7b72">async</span> (req, res) => {
  <span style="color:#ff7b72">const</span> member = <span style="color:#ff7b72">await</span> Member.<span style="color:#d2a8ff">create</span>(req.body);
  res.<span style="color:#d2a8ff">status</span>(<span style="color:#f0883e">201</span>).<span style="color:#d2a8ff">json</span>(member);
});

<span style="color:#f0883e">// UPDATE — Modify a member</span>
app.<span style="color:#d2a8ff">put</span>(<span style="color:#a5d6ff">'/api/members/:id'</span>, <span style="color:#ff7b72">async</span> (req, res) => {
  <span style="color:#ff7b72">await</span> Member.<span style="color:#d2a8ff">update</span>(req.body, { where: { id: req.params.id } });
  res.<span style="color:#d2a8ff">json</span>({ success: <span style="color:#f0883e">true</span> });
});

<span style="color:#f85149">// DELETE — Remove a member</span>
app.<span style="color:#d2a8ff">delete</span>(<span style="color:#a5d6ff">'/api/members/:id'</span>, <span style="color:#ff7b72">async</span> (req, res) => {
  <span style="color:#ff7b72">await</span> Member.<span style="color:#d2a8ff">destroy</span>({ where: { id: req.params.id } });
  res.<span style="color:#d2a8ff">json</span>({ message: <span style="color:#a5d6ff">'Deleted successfully'</span> });
});`} />
    </div>
  );
}

function ChapterArch() {
  return (
    <div>
      <SectionTitle>🏛️ Architecture Patterns</SectionTitle>
      <P>How you <em>organize</em> your back-end code is just as important as what it does. Architecture patterns are proven blueprints for structuring applications.</P>
      <SubTitle>MVC — Model, View, Controller</SubTitle>
      <P>The most popular pattern. Separates your app into three layers.</P>
      <MvcDiagram />
      <CodeBlock lang="javascript" code={`<span style="color:#8b949e">// controllers/memberController.js — handles request logic</span>
<span style="color:#ff7b72">async function</span> <span style="color:#d2a8ff">getMember</span>(req, res) {
  <span style="color:#ff7b72">const</span> member = <span style="color:#ff7b72">await</span> Member.<span style="color:#d2a8ff">findById</span>(req.params.id); <span style="color:#8b949e">// calls Model</span>
  res.<span style="color:#d2a8ff">json</span>(member);                                        <span style="color:#8b949e">// returns View (JSON)</span>
}

<span style="color:#8b949e">// models/Member.js — defines data structure</span>
<span style="color:#ff7b72">const</span> MemberSchema = <span style="color:#ff7b72">new</span> Schema({
  name: { type: String, required: <span style="color:#f0883e">true</span> },
  email: { type: String, unique: <span style="color:#f0883e">true</span> },
  role: { type: String, default: <span style="color:#a5d6ff">'member'</span> },
});

<span style="color:#8b949e">// routes/members.js — maps URLs to controllers</span>
router.<span style="color:#d2a8ff">get</span>(<span style="color:#a5d6ff">'/:id'</span>, getMember);`} />
      <SubTitle>Monolith vs. Microservices</SubTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", margin: "1rem 0" }}>
        <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: 10, padding: "1.2rem" }}>
          <div style={{ fontSize: 24 }}>🏠</div>
          <div style={{ color: "#58a6ff", fontWeight: 700, margin: "8px 0 4px", fontSize: 14 }}>Monolith</div>
          <div style={{ color: "#8b949e", fontSize: 12 }}>One big app with all features bundled together. Simpler to start with. Best for small/medium apps and early-stage projects.</div>
          <div style={{ color: "#3fb950", fontSize: 11, marginTop: 8 }}>✓ Easier to develop & deploy<br/>✓ Simple debugging<br/>✗ Hard to scale parts independently</div>
        </div>
        <div style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: 10, padding: "1.2rem" }}>
          <div style={{ fontSize: 24 }}>🏙️</div>
          <div style={{ color: "#f0883e", fontWeight: 700, margin: "8px 0 4px", fontSize: 14 }}>Microservices</div>
          <div style={{ color: "#8b949e", fontSize: 12 }}>Many small apps, each doing one thing. Auth service, payment service, notification service — each runs independently.</div>
          <div style={{ color: "#3fb950", fontSize: 11, marginTop: 8 }}>✓ Scale each service separately<br/>✓ Teams work independently<br/>✗ Complex infrastructure</div>
        </div>
      </div>
      <Callout type="info">
        Start with a <strong>monolith</strong>. Facebook, Twitter, and Shopify all started as monoliths and split into microservices only when their scale demanded it. Premature optimization is the root of all evil.
      </Callout>
    </div>
  );
}

function ChapterCache() {
  return (
    <div>
      <SectionTitle>⚡ Caching</SectionTitle>
      <P>
        <strong style={{ color: "#58a6ff" }}>Caching</strong> means storing the result of an expensive operation so you can serve it instantly next time, instead of re-computing or re-querying it.
      </P>
      <Analogy icon="🧊" title="The Fridge">
        When you cook a big pot of rice, you don't throw it away — you put it in the fridge. Next time you're hungry, you just reheat it in seconds instead of cooking from scratch. Caching is your server's fridge. Common cache stores: <strong>Redis</strong> (in-memory, lightning fast) and <strong>Memcached</strong>.
      </Analogy>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.8rem", margin: "1.2rem 0" }}>
        {[
          { icon: "📡", name: "No Cache", time: "~200ms", color: "#f85149", note: "Every request hits DB" },
          { icon: "⚡", name: "With Cache", time: "~2ms", color: "#3fb950", note: "Serve from memory" },
          { icon: "🔄", name: "Cache Miss", time: "~200ms", color: "#d29922", note: "Data not cached yet" },
        ].map(item => (
          <div key={item.name} style={{
            background: "#161b22", border: `1px solid ${item.color}44`, borderRadius: 10,
            padding: "1rem", textAlign: "center"
          }}>
            <div style={{ fontSize: 28 }}>{item.icon}</div>
            <div style={{ color: item.color, fontWeight: 700, fontSize: 14, margin: "6px 0 4px", fontFamily: "monospace" }}>{item.time}</div>
            <div style={{ color: "#c9d1d9", fontSize: 13, fontWeight: 600 }}>{item.name}</div>
            <div style={{ color: "#8b949e", fontSize: 11, marginTop: 4 }}>{item.note}</div>
          </div>
        ))}
      </div>
      <SubTitle>Caching with Redis</SubTitle>
      <CodeBlock lang="javascript" code={`<span style="color:#ff7b72">const</span> redis = <span style="color:#d2a8ff">require</span>(<span style="color:#a5d6ff">'redis'</span>);
<span style="color:#ff7b72">const</span> client = redis.<span style="color:#d2a8ff">createClient</span>();

app.<span style="color:#d2a8ff">get</span>(<span style="color:#a5d6ff">'/api/events'</span>, <span style="color:#ff7b72">async</span> (req, res) => {
  <span style="color:#ff7b72">const</span> cacheKey = <span style="color:#a5d6ff">'events:all'</span>;
  
  <span style="color:#8b949e">// 1. Try the cache first (the "fridge")</span>
  <span style="color:#ff7b72">const</span> cached = <span style="color:#ff7b72">await</span> client.<span style="color:#d2a8ff">get</span>(cacheKey);
  <span style="color:#ff7b72">if</span> (cached) {
    <span style="color:#ff7b72">return</span> res.<span style="color:#d2a8ff">json</span>(<span style="color:#d2a8ff">JSON.parse</span>(cached)); <span style="color:#8b949e">// ⚡ Instant!</span>
  }
  
  <span style="color:#8b949e">// 2. Cache miss — query the database</span>
  <span style="color:#ff7b72">const</span> events = <span style="color:#ff7b72">await</span> db.<span style="color:#d2a8ff">query</span>(<span style="color:#a5d6ff">'SELECT * FROM events'</span>);
  
  <span style="color:#8b949e">// 3. Store in cache for 5 minutes (TTL = time to live)</span>
  <span style="color:#ff7b72">await</span> client.<span style="color:#d2a8ff">setEx</span>(cacheKey, <span style="color:#f0883e">300</span>, JSON.<span style="color:#d2a8ff">stringify</span>(events));
  
  res.<span style="color:#d2a8ff">json</span>(events);
});`} />
    </div>
  );
}

function ChapterStack() {
  return (
    <div>
      <SectionTitle>🧰 The Tech Stack</SectionTitle>
      <P>A <strong style={{ color: "#58a6ff" }}>tech stack</strong> is the combination of technologies used to build an application. Different stacks suit different needs.</P>
      <TechStackGrid />
      <SubTitle>Popular Full Stacks</SubTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.8rem", margin: "1rem 0" }}>
        {[
          { name: "MEAN", color: "#3fb950", parts: ["MongoDB", "Express.js", "Angular", "Node.js"] },
          { name: "MERN", color: "#58a6ff", parts: ["MongoDB", "Express.js", "React", "Node.js"] },
          { name: "LAMP", color: "#d29922", parts: ["Linux", "Apache", "MySQL", "PHP"] },
          { name: "Django + React", color: "#f0883e", parts: ["Django (Python)", "PostgreSQL", "React", "REST API"] },
        ].map(stack => (
          <div key={stack.name} style={{
            background: "#161b22", border: `1px solid ${stack.color}44`,
            borderRadius: 10, padding: "1rem"
          }}>
            <div style={{ color: stack.color, fontFamily: "monospace", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{stack.name}</div>
            {stack.parts.map(p => (
              <div key={p} style={{ color: "#c9d1d9", fontSize: 12, padding: "2px 0" }}>• {p}</div>
            ))}
          </div>
        ))}
      </div>
      <SubTitle>The Full Back-End Learning Roadmap</SubTitle>
      <div style={{ background: "#0d1117", border: "1px solid #21262d", borderRadius: 12, padding: "1.2rem", margin: "1rem 0" }}>
        {[
          { step: "1", label: "Learn a language", detail: "Node.js (JavaScript) or Python are great starting points", color: "#58a6ff" },
          { step: "2", label: "Learn HTTP & servers", detail: "Express.js (Node) or Django/Flask (Python)", color: "#3fb950" },
          { step: "3", label: "Master databases", detail: "SQL first (PostgreSQL/MySQL), then explore MongoDB", color: "#f0883e" },
          { step: "4", label: "Build REST APIs", detail: "CRUD operations, proper status codes, JSON responses", color: "#d2a8ff" },
          { step: "5", label: "Authentication", detail: "JWT tokens, password hashing, OAuth (Google login)", color: "#d29922" },
          { step: "6", label: "Learn deployment", detail: "Railway, Render, AWS EC2, Docker", color: "#f85149" },
          { step: "7", label: "Advanced topics", detail: "Caching, WebSockets, microservices, CI/CD", color: "#58a6ff" },
        ].map(item => (
          <div key={item.step} style={{ display: "flex", alignItems: "flex-start", gap: "1rem", padding: "0.6rem 0", borderBottom: "1px solid #21262d" }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", background: `${item.color}22`,
              border: `2px solid ${item.color}`, color: item.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "monospace", fontWeight: 700, fontSize: 12, flexShrink: 0
            }}>{item.step}</div>
            <div>
              <div style={{ color: "#e6edf3", fontWeight: 600, fontSize: 14 }}>{item.label}</div>
              <div style={{ color: "#8b949e", fontSize: 12, marginTop: 2 }}>{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
      <Callout type="tip">
        For your KAPM project: you're already doing back-end work! Authentication, portal APIs, and form submissions — these are all core back-end concepts. You're building real skills.
      </Callout>
    </div>
  );
}

const chapterContent = {
  intro: <ChapterIntro />,
  request: <ChapterRequest />,
  server: <ChapterServer />,
  database: <ChapterDatabase />,
  api: <ChapterApi />,
  auth: <ChapterAuth />,
  crud: <ChapterCrud />,
  arch: <ChapterArch />,
  cache: <ChapterCache />,
  stack: <ChapterStack />,
};

/* ─── Main App ────────────────────────────────────────────────── */

export default function BackendMasterclass() {
  const [active, setActive] = useState("intro");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const contentRef = useRef(null);

  const handleNav = (id) => {
    setActive(id);
    setSidebarOpen(false);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Fira+Code:wght@400;500&display=swap";
    document.head.appendChild(link);
  }, []);

  const currentIdx = chapters.findIndex(c => c.id === active);

  return (
    <div style={{
      display: "flex", height: "100vh", background: "#010409",
      fontFamily: "'Syne', system-ui, sans-serif", overflow: "hidden"
    }}>
      {/* Sidebar */}
      <div style={{
        width: 240, background: "#0d1117", borderRight: "1px solid #21262d",
        display: "flex", flexDirection: "column", flexShrink: 0,
        overflowY: "auto"
      }}>
        <div style={{ padding: "1.2rem 1rem", borderBottom: "1px solid #21262d" }}>
          <div style={{
            color: "#58a6ff", fontWeight: 800, fontSize: 14, letterSpacing: 2,
            fontFamily: "monospace", textTransform: "uppercase"
          }}>⚙ BACKEND</div>
          <div style={{ color: "#8b949e", fontSize: 11, marginTop: 3, fontFamily: "monospace" }}>Masterclass</div>
        </div>
        <nav style={{ flex: 1, padding: "0.5rem 0" }}>
          {chapters.map((ch, i) => (
            <button key={ch.id} onClick={() => handleNav(ch.id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "0.6rem 1rem", background: active === ch.id ? "#1f6feb22" : "none",
              border: "none", borderLeft: `3px solid ${active === ch.id ? "#58a6ff" : "transparent"}`,
              cursor: "pointer", textAlign: "left", transition: "all 0.2s"
            }}>
              <span style={{ fontSize: 15 }}>{ch.icon}</span>
              <div>
                <div style={{
                  color: active === ch.id ? "#58a6ff" : "#c9d1d9",
                  fontSize: 12, fontWeight: active === ch.id ? 700 : 400
                }}>{ch.title}</div>
                <div style={{ color: "#484f58", fontSize: 10, fontFamily: "monospace" }}>{String(i + 1).padStart(2, "0")}</div>
              </div>
            </button>
          ))}
        </nav>
        <div style={{ padding: "1rem", borderTop: "1px solid #21262d" }}>
          <div style={{
            background: "#1f6feb22", border: "1px solid #388bfd44",
            borderRadius: 8, padding: "0.6rem 0.8rem"
          }}>
            <div style={{ color: "#58a6ff", fontSize: 11, fontFamily: "monospace" }}>
              {currentIdx + 1} / {chapters.length} chapters
            </div>
            <div style={{
              height: 3, background: "#21262d", borderRadius: 3, marginTop: 8, overflow: "hidden"
            }}>
              <div style={{
                height: "100%", width: `${((currentIdx + 1) / chapters.length) * 100}%`,
                background: "linear-gradient(90deg, #58a6ff, #3fb950)",
                transition: "width 0.4s", borderRadius: 3
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div ref={contentRef} style={{ flex: 1, overflowY: "auto", padding: "2rem" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          {chapterContent[active]}

          {/* Navigation Buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2.5rem", paddingTop: "1.5rem", borderTop: "1px solid #21262d" }}>
            {currentIdx > 0 ? (
              <button onClick={() => handleNav(chapters[currentIdx - 1].id)} style={{
                background: "#161b22", border: "1px solid #30363d", color: "#c9d1d9",
                borderRadius: 8, padding: "0.7rem 1.2rem", cursor: "pointer",
                fontFamily: "'Syne', sans-serif", fontSize: 13, display: "flex", alignItems: "center", gap: 6
              }}>
                ← {chapters[currentIdx - 1].icon} {chapters[currentIdx - 1].title}
              </button>
            ) : <div />}
            {currentIdx < chapters.length - 1 && (
              <button onClick={() => handleNav(chapters[currentIdx + 1].id)} style={{
                background: "#1f6feb22", border: "1px solid #388bfd",
                color: "#58a6ff", borderRadius: 8, padding: "0.7rem 1.2rem",
                cursor: "pointer", fontFamily: "'Syne', sans-serif",
                fontSize: 13, display: "flex", alignItems: "center", gap: 6
              }}>
                {chapters[currentIdx + 1].icon} {chapters[currentIdx + 1].title} →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
