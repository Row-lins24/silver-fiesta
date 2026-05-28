import { useState } from "react";

const PHASES = [
  {
    phase: "PHASE 01",
    title: "Define the Project",
    when: "Before you touch a keyboard",
    color: "#c8a96e",
    outcome: "A written brief you can hand to anyone and they understand the project",
    steps: [
      {
        n: "1",
        title: "Write down what you're building",
        detail: "One paragraph. What is it? Who uses it? What problem does it solve? If you can't write this, you're not ready to build yet.",
      },
      {
        n: "2",
        title: "List every feature — then cut it in half",
        detail: "Everything you think the app needs. Then remove anything that isn't required for the very first working version. Call that list your MVP (Minimum Viable Product).",
      },
      {
        n: "3",
        title: "Identify your user roles",
        detail: "Who can do what? e.g. Admin, Member, Guest. This directly shapes your auth system and your database design later.",
      },
      {
        n: "4",
        title: "Decide what data you need to store",
        detail: "For each feature, ask: what data does this require? Write it out loosely — Users have name/email/password. Posts have title/body/author/date. This becomes your schema draft.",
      },
    ],
  },
  {
    phase: "PHASE 02",
    title: "Choose Your Stack",
    when: "After you know what you're building",
    color: "#7ecfa0",
    outcome: "A locked-in tech decision you won't second-guess mid-project",
    steps: [
      {
        n: "5",
        title: "Pick your frontend framework",
        detail: "React if the UI has complex state or many interactive components. Plain HTML/CSS/JS if it's mostly content. Vue or Svelte as alternatives. Pick one and commit — don't switch mid-project.",
      },
      {
        n: "6",
        title: "Pick your backend runtime + framework",
        detail: "Node.js + Express is the most common. Django (Python), Rails (Ruby), Laravel (PHP) are solid options. Match your language comfort — this is not the time to learn a new language.",
      },
      {
        n: "7",
        title: "Pick your database",
        detail: "PostgreSQL for most things — relational, reliable, full-featured. MongoDB if your data is genuinely document-shaped and schema-free. SQLite for local dev and small apps. Don't mix both unless you have a clear reason.",
      },
      {
        n: "8",
        title: "Decide: monolith or separate frontend/backend",
        detail: "Monolith (server renders HTML): simpler, fewer moving parts — good for content sites. Separate SPA + REST API: more work but clean boundary — good for apps with rich client interaction. For most projects starting out, a monolith is the right call.",
      },
    ],
  },
  {
    phase: "PHASE 03",
    title: "Design the UI",
    when: "Before writing any code",
    color: "#82b4e8",
    outcome: "Screens you can build from — not polished, just clear",
    steps: [
      {
        n: "9",
        title: "List every screen/page the app needs",
        detail: "Write them out: Landing, Sign Up, Login, Dashboard, Profile, Settings, 404. Every role may have different screens. This is your full sitemap.",
      },
      {
        n: "10",
        title: "Wireframe each screen",
        detail: "Boxes and lines. No color, no fonts. Where is the nav? Where does the main content go? What are the buttons and forms? Figma, Excalidraw, or paper. Purpose: figure out layout and flow before you write a single line of CSS.",
      },
      {
        n: "11",
        title: "Define your design tokens",
        detail: "Pick: 1 primary color, 1 accent, background, text, error state. Pick 2 fonts max (display + body). Define spacing scale (4px, 8px, 16px, 24px, 32px…). Write these as CSS variables before touching any component.",
        code: `:root {
  --color-primary: #2563eb;
  --color-accent:  #f59e0b;
  --color-bg:      #0f172a;
  --color-text:    #e2e8f0;
  --font-display:  'Syne', sans-serif;
  --font-body:     'IBM Plex Mono', monospace;
  --radius:        6px;
}`,
      },
      {
        n: "12",
        title: "Design the most important screen first",
        detail: "Not the landing page — the core screen the user will spend most time in (Dashboard, Feed, Editor). Get that right first. Everything else follows its visual language.",
      },
    ],
  },
  {
    phase: "PHASE 04",
    title: "Set Up Your Project",
    when: "First day of actual coding",
    color: "#b8a0e8",
    outcome: "A running skeleton with version control, tooling, and folder structure",
    steps: [
      {
        n: "13",
        title: "Initialize the repository",
        detail: "git init. Create .gitignore immediately (node_modules, .env, dist). Make your first commit before writing any real code. Push to GitHub.",
        code: `git init
echo "node_modules/\n.env\ndist/" > .gitignore
git add . && git commit -m "init"`,
      },
      {
        n: "14",
        title: "Scaffold the folder structure",
        detail: "Backend: /routes, /controllers, /models, /middleware, /config. Frontend: /components, /pages, /hooks, /utils, /assets. Don't invent your own structure — use the convention your framework expects.",
        code: `server/
  routes/
  controllers/
  models/
  middleware/
  config/
  index.js
client/
  src/
    components/
    pages/
    hooks/
    utils/`,
      },
      {
        n: "15",
        title: "Set up your .env file",
        detail: "DATABASE_URL, JWT_SECRET, PORT, API keys. Never hardcode these. Create a .env.example with the keys but no values and commit that instead. The real .env is always gitignored.",
        code: `# .env.example (commit this)
DATABASE_URL=
JWT_SECRET=
PORT=
CLOUDINARY_URL=

# .env (never commit this)
DATABASE_URL=postgres://user:pass@localhost:5432/mydb`,
      },
      {
        n: "16",
        title: "Get a 'Hello World' running end-to-end",
        detail: "Backend returns 'ok' from GET /health. Frontend fetches it and renders it. Server starts without errors. This confirms your setup works before you build anything real on top of it.",
      },
    ],
  },
  {
    phase: "PHASE 05",
    title: "Build the Database",
    when: "Before writing any backend logic",
    color: "#e87c6e",
    outcome: "A running database with schema, migrations, and seed data",
    steps: [
      {
        n: "17",
        title: "Design your schema properly",
        detail: "Tables, columns, data types, primary keys, foreign keys, constraints. Draw the ERD (Entity Relationship Diagram). Every relationship must be explicit. Ask: is this a 1-to-many or many-to-many? A many-to-many needs a junction table.",
        code: `-- users table
CREATE TABLE users (
  id         SERIAL PRIMARY KEY,
  email      TEXT UNIQUE NOT NULL,
  password   TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- posts table
CREATE TABLE posts (
  id         SERIAL PRIMARY KEY,
  user_id    INT REFERENCES users(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  body       TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);`,
      },
      {
        n: "18",
        title: "Write migrations, not raw SQL",
        detail: "Migrations are versioned SQL files (or ORM migration scripts) that build the schema incrementally. You run them in order. This means any teammate (or your production server) can rebuild the exact same database from scratch. Never ALTER TABLE manually in production without a migration.",
      },
      {
        n: "19",
        title: "Add indexes on foreign keys and filter columns",
        detail: "Every foreign key column needs an index. Every column you'll filter by (WHERE user_id = ?) needs an index. Without them, queries scan the full table.",
        code: `CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created ON posts(created_at DESC);`,
      },
      {
        n: "20",
        title: "Seed your database with test data",
        detail: "Write a seed script that inserts realistic fake data. 3-5 users, 20+ posts, etc. You need real data to develop against — don't try to build UI on an empty database.",
      },
    ],
  },
  {
    phase: "PHASE 06",
    title: "Build the Backend",
    when: "After the database is set up",
    color: "#e8a86e",
    outcome: "A fully working REST API you can hit with curl or Postman",
    steps: [
      {
        n: "21",
        title: "Build auth first",
        detail: "Registration → hash password (bcrypt) → store user. Login → verify password → issue JWT. Middleware to protect routes: verify token on every protected request. Get this right before anything else — every feature after this builds on top of it.",
        code: `// Auth middleware
const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch { res.status(401).json({ error: 'Invalid token' }); }
};`,
      },
      {
        n: "22",
        title: "Build routes in CRUD order",
        detail: "For each resource: POST /resource (create), GET /resources (list), GET /resource/:id (single), PUT /resource/:id (update), DELETE /resource/:id (delete). Do all five for one resource before moving to the next.",
        code: `router.post('/',        protect, createPost);
router.get('/',         getPosts);      // public
router.get('/:id',      getPost);       // public
router.put('/:id',      protect, updatePost);
router.delete('/:id',   protect, deletePost);`,
      },
      {
        n: "23",
        title: "Validate inputs on every route",
        detail: "Never trust request data. Validate body, params, query — before hitting the database. Use express-validator, zod, or joi. Return 400 with a clear error message if validation fails. SQL injection and bad data start here.",
      },
      {
        n: "24",
        title: "Test every endpoint manually",
        detail: "Use Postman, Insomnia, or curl. Every route. With valid data AND invalid data. Make sure auth is enforced. Make sure error responses are clean JSON, not HTML stack traces.",
        code: `# Test with curl
curl -X POST http://localhost:3000/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"test@x.com","password":"pass123"}'

# Protected route
curl http://localhost:3000/api/posts \\
  -H "Authorization: Bearer <token>"`,
      },
    ],
  },
  {
    phase: "PHASE 07",
    title: "Build the Frontend",
    when: "After the API is working",
    color: "#6ec8c8",
    outcome: "Every screen built and wired to real API data",
    steps: [
      {
        n: "25",
        title: "Build layout and navigation first",
        detail: "Navbar, sidebar, footer, page shell. Set up your router (React Router, etc.) with routes matching your sitemap from Step 9. Every page should render without errors before you add real content.",
      },
      {
        n: "26",
        title: "Build components from smallest to largest",
        detail: "Button → Input → Form → Card → List → Page. Each component in isolation. Don't build a full page in one file — decompose. A good component does one thing, takes props, and has no side effects.",
      },
      {
        n: "27",
        title: "Wire up the API calls",
        detail: "Create a central API utility (axios instance or fetch wrapper) with your base URL and auth token injection. Then call real endpoints from your components. Replace all hardcoded/mock data with live data.",
        code: `// api/client.js — central axios instance
const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});

export default api;

// In a component
const { data } = await api.get('/posts');`,
      },
      {
        n: "28",
        title: "Handle every state: loading, error, empty, data",
        detail: "Every async operation has four states. Show a skeleton or spinner while loading. Show a proper error message (not a blank screen) on failure. Handle the empty state (no posts yet — show a prompt to create one). Then show the data. Missing any of these is an incomplete feature.",
        code: `if (loading) return <Spinner />;
if (error)   return <ErrorMessage msg={error} />;
if (!data.length) return <EmptyState />;
return <PostList posts={data} />;`,
      },
    ],
  },
  {
    phase: "PHASE 08",
    title: "Test & Debug",
    when: "Throughout build, and before deployment",
    color: "#c8e87c",
    outcome: "Confidence that the app works, edge cases handled, no console errors",
    steps: [
      {
        n: "29",
        title: "Write tests for your backend logic",
        detail: "At minimum: unit tests for any utility functions, integration tests for your API routes (Jest + Supertest). Test the happy path AND failure cases (wrong password, missing fields, unauthorized access).",
        code: `// Route test with Supertest
it('rejects login with wrong password', async () => {
  const res = await request(app)
    .post('/api/auth/login')
    .send({ email: 'u@x.com', password: 'wrong' });
  expect(res.status).toBe(401);
});`,
      },
      {
        n: "30",
        title: "Test as every user role",
        detail: "Log in as an admin. Log in as a regular user. Log out completely. Try accessing protected routes while logged out. Try accessing another user's data. Try submitting empty forms. Walk through every flow manually.",
      },
      {
        n: "31",
        title: "Check browser console and network tab",
        detail: "Zero errors in the console before shipping. Check the Network tab — are API calls returning the right status codes? Any 401s that shouldn't be there? Any CORS errors? Fix every one.",
      },
      {
        n: "32",
        title: "Test on mobile",
        detail: "Open Chrome DevTools → toggle device toolbar. Check every page at 375px width. Broken layouts and overflowing text are the most common issues. Fix before deploy, not after.",
      },
    ],
  },
  {
    phase: "PHASE 09",
    title: "Deploy",
    when: "After the app is working locally",
    color: "#e87cb8",
    outcome: "A live URL, HTTPS, running in production",
    steps: [
      {
        n: "33",
        title: "Set up your server or cloud platform",
        detail: "VPS (DigitalOcean, Hetzner): full control, you manage everything. PaaS (Railway, Render, Fly.io): simpler, less config, handles infrastructure. For most projects, Railway or Render is the right call — get a live URL in under an hour without touching Nginx.",
      },
      {
        n: "34",
        title: "Set production environment variables",
        detail: "Every value in your .env needs to be set in the production environment. DATABASE_URL pointing to your production DB. JWT_SECRET should be a long random string different from local. Never use local dev credentials in production.",
      },
      {
        n: "35",
        title: "Run database migrations on production",
        detail: "Your production database starts empty. Run your migrations against it before starting the app. This is the step most people forget. The order is: provision DB → run migrations → start app server.",
        code: `# Common deploy sequence
npm run migrate    # run all pending migrations
npm run build      # build frontend assets
npm start          # start the server`,
      },
      {
        n: "36",
        title: "Point your domain and verify HTTPS",
        detail: "Add your domain's A record pointing to your server IP (or CNAME to your platform URL). SSL/TLS — platforms like Railway/Render give you this free and automatic. On a VPS: use Nginx + Certbot (Let's Encrypt). Verify the padlock. Verify HTTP redirects to HTTPS.",
      },
    ],
  },
  {
    phase: "PHASE 10",
    title: "After Launch",
    when: "Day one in production",
    color: "#a0a0c8",
    outcome: "Visibility into what's happening, ability to fix issues fast",
    steps: [
      {
        n: "37",
        title: "Set up error monitoring",
        detail: "Sentry (free tier) catches unhandled errors in both frontend and backend and emails you when something breaks. Without this, you find out about errors from users, not from your own system. Add it before launch, not after.",
      },
      {
        n: "38",
        title: "Set up structured logging",
        detail: "console.log is not logging. Use Winston or Pino (Node.js) — structured JSON logs with levels (info, warn, error). Log every request, every error with stack trace, every external API call. In production, pipe logs to a service (Logtail, Papertrail).",
      },
      {
        n: "39",
        title: "Set up a CI/CD pipeline",
        detail: "GitHub Actions: on every push to main, run tests → if all pass, deploy automatically. This means you never manually SSH into a server to deploy again. It also means a broken test blocks the deploy.",
        code: `# .github/workflows/deploy.yml
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm ci && npm test
      - run: npm run deploy  # or trigger Railway/Render deploy hook`,
      },
      {
        n: "40",
        title: "Iterate based on real usage",
        detail: "Ship the MVP. Watch how real users use it (session replay tools like LogRocket, or just talk to them). The features you guessed would matter rarely match what actually matters. Build what the data shows users need, not what you assumed they'd want.",
      },
    ],
  },
];

export default function WebDevProcess() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeStep, setActiveStep] = useState(null);

  const phase = PHASES[activePhase];

  return (
    <div style={{
      fontFamily: "'IBM Plex Mono', monospace",
      background: "#f5f0e8",
      minHeight: "100vh",
      display: "flex",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=Playfair+Display:wght@400;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; background: #ede8e0; }
        ::-webkit-scrollbar-thumb { background: #c8c0b0; border-radius: 2px; }
        .sidebar {
          width: 240px;
          min-width: 240px;
          background: #1a1612;
          display: flex;
          flex-direction: column;
          padding: 32px 0;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow-y: auto;
        }
        .sidebar-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 15px;
          color: #7a6a50;
          padding: 0 24px 28px;
          letter-spacing: 0.02em;
          border-bottom: 1px solid #2a2520;
          margin-bottom: 12px;
          line-height: 1.3;
        }
        .phase-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 24px;
          cursor: pointer;
          transition: background 0.15s;
          border: none;
          background: none;
          width: 100%;
          text-align: left;
        }
        .phase-btn:hover { background: #221e18; }
        .phase-btn.active { background: #2a2420; }
        .p-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
          opacity: 0.4;
          transition: opacity 0.15s;
        }
        .phase-btn.active .p-dot,
        .phase-btn:hover .p-dot { opacity: 1; }
        .p-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: #5a5040;
          display: block;
          margin-bottom: 2px;
        }
        .p-name {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          color: #8a7a60;
          transition: color 0.15s;
        }
        .phase-btn.active .p-name,
        .phase-btn:hover .p-name { color: #d0c0a0; }
        .main {
          flex: 1;
          padding: 48px 52px;
          overflow-y: auto;
          max-width: 820px;
        }
        .phase-header {
          margin-bottom: 40px;
          padding-bottom: 32px;
          border-bottom: 1px solid #ddd8ce;
        }
        .ph-tag {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.15em;
          margin-bottom: 10px;
          display: block;
        }
        .ph-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 36px;
          color: #1a1612;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 14px;
        }
        .ph-when {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 400;
          color: #9a8a70;
          margin-bottom: 18px;
          letter-spacing: 0.04em;
        }
        .ph-when::before { content: "WHEN → "; opacity: 0.5; }
        .ph-outcome {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11.5px;
          font-weight: 400;
          color: #6a5a40;
          line-height: 1.6;
          padding: 14px 18px;
          background: #eeeade;
          border-left: 3px solid currentColor;
          max-width: 580px;
        }
        .ph-outcome::before {
          content: "OUTCOME: ";
          font-weight: 600;
          font-size: 10px;
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 4px;
          opacity: 0.6;
        }
        .step-row {
          display: flex;
          gap: 20px;
          margin-bottom: 2px;
          cursor: pointer;
        }
        .step-num-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 36px;
          flex-shrink: 0;
        }
        .step-circle {
          width: 36px; height: 36px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: 'IBM Plex Mono', monospace;
          font-weight: 600;
          font-size: 12px;
          flex-shrink: 0;
          transition: background 0.15s, color 0.15s;
          background: #ede8e0;
          color: #9a8a70;
          border: 1.5px solid #ddd8ce;
        }
        .step-row.active .step-circle {
          color: #f5f0e8;
          border-color: transparent;
        }
        .step-line {
          width: 1px;
          flex: 1;
          background: #ddd8ce;
          min-height: 8px;
        }
        .step-content {
          flex: 1;
          padding-bottom: 28px;
        }
        .step-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 17px;
          color: #2a2218;
          line-height: 1.3;
          padding-top: 6px;
          transition: color 0.15s;
          margin-bottom: 0;
        }
        .step-row:hover .step-title { color: #1a1208; }
        .step-detail {
          margin-top: 10px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 12px;
          font-weight: 300;
          line-height: 1.85;
          color: #7a6a52;
          max-width: 600px;
          animation: detailIn 0.2s ease;
        }
        @keyframes detailIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .step-code {
          margin-top: 12px;
          background: #1a1612;
          color: #a09070;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          line-height: 1.7;
          padding: 14px 16px;
          white-space: pre;
          overflow-x: auto;
          border-radius: 3px;
          max-width: 600px;
        }
        .nav-btns {
          display: flex;
          gap: 10px;
          margin-top: 40px;
          padding-top: 32px;
          border-top: 1px solid #ddd8ce;
        }
        .nav-btn {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.06em;
          padding: 10px 20px;
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          border: 1.5px solid #ddd8ce;
          background: transparent;
          color: #7a6a52;
        }
        .nav-btn:hover:not(:disabled) {
          background: #1a1612;
          color: #d0c0a0;
          border-color: #1a1612;
        }
        .nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }
        .progress {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 10px;
          color: #b0a080;
          letter-spacing: 0.1em;
          padding: 24px 24px 0;
        }
      `}</style>

      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-title">Web Dev<br/>Process</div>
        <div className="progress">{activePhase + 1} / {PHASES.length}</div>
        <div style={{ marginTop: 16 }}>
          {PHASES.map((p, i) => (
            <button
              key={i}
              className={`phase-btn ${activePhase === i ? "active" : ""}`}
              onClick={() => { setActivePhase(i); setActiveStep(null); }}
            >
              <div className="p-dot" style={{ background: p.color }} />
              <div>
                <span className="p-label">{p.phase}</span>
                <span className="p-name">{p.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <div className="phase-header">
          <span className="ph-tag" style={{ color: phase.color }}>{phase.phase}</span>
          <div className="ph-title">{phase.title}</div>
          <div className="ph-when">{phase.when}</div>
          <div className="ph-outcome" style={{ borderColor: phase.color, color: "#5a4a32" }}>
            {phase.outcome}
          </div>
        </div>

        {/* Steps */}
        {phase.steps.map((step, si) => {
          const key = `${activePhase}-${si}`;
          const isOpen = activeStep === key;
          return (
            <div
              key={key}
              className={`step-row ${isOpen ? "active" : ""}`}
              onClick={() => setActiveStep(isOpen ? null : key)}
            >
              <div className="step-num-col">
                <div
                  className="step-circle"
                  style={isOpen ? { background: phase.color } : {}}
                >
                  {step.n}
                </div>
                {si < phase.steps.length - 1 && <div className="step-line" />}
              </div>
              <div className="step-content">
                <div className="step-title">{step.title}</div>
                {isOpen && (
                  <>
                    <div className="step-detail">{step.detail}</div>
                    {step.code && (
                      <div className="step-code">{step.code}</div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* Nav */}
        <div className="nav-btns">
          <button
            className="nav-btn"
            disabled={activePhase === 0}
            onClick={() => { setActivePhase(p => p - 1); setActiveStep(null); }}
          >
            ← PREV
          </button>
          <button
            className="nav-btn"
            disabled={activePhase === PHASES.length - 1}
            onClick={() => { setActivePhase(p => p + 1); setActiveStep(null); }}
          >
            NEXT →
          </button>
        </div>
      </div>
    </div>
  );
}
