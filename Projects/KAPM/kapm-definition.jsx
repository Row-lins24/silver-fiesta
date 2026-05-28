import { useState } from "react";

const TEAL = "#0d7a6e";
const ORANGE = "#e8680a";
const NAVY = "#0e1f3b";
const CREAM = "#f7f4ef";
const MUTED = "#8a8070";

const sections = [
  {
    id: "brief",
    label: "01",
    title: "What We're Building",
    content: (
      <div>
        <p style={{ fontSize: 15, lineHeight: 1.9, color: "#3a3020", maxWidth: 680, marginBottom: 24 }}>
          A <strong>membership portal and public website</strong> for the Kenya Association of Project Managers (KAPM) — a registered professional body founded in 2011, based in Nairobi. The platform serves two audiences simultaneously: the <em>general public</em> (who can learn about KAPM, view events, and apply for membership) and <em>registered members</em> (who get a private dashboard with profile management, training access, job listings, forums, and referral tools).
        </p>
        <p style={{ fontSize: 15, lineHeight: 1.9, color: "#3a3020", maxWidth: 680, marginBottom: 24 }}>
          KAPM's current problem is that all membership operations — registration, subscription renewals, event sign-ups, certification tracking — are manual or scattered. This system centralises everything into one platform with automation handling onboarding, billing reminders, event certificates, and referral rewards.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
          {["Professional Association Portal","Membership SaaS","Event Management","Job Board","Certification Platform"].map(t => (
            <span key={t} style={{ background: NAVY, color: "#7ab8e8", fontSize: 11, fontFamily: "monospace", padding: "5px 12px", borderRadius: 2, letterSpacing: "0.06em" }}>{t}</span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "roles",
    label: "02",
    title: "User Roles",
    content: (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {[
          {
            role: "Guest / Public",
            color: MUTED,
            can: ["View homepage & about", "Browse events calendar", "Read public news/journals", "Apply for membership", "Contact KAPM"],
            cannot: ["Access dashboard", "View member directory", "Register for paid events"],
          },
          {
            role: "Associate",
            color: "#2e9e80",
            can: ["Member dashboard", "Update profile", "Browse job listings", "View resource library", "Discussion forums"],
            cannot: ["Publish to forums (read-only)", "Access fellow-tier content"],
          },
          {
            role: "Full Member",
            color: TEAL,
            can: ["All Associate access", "Post in forums", "Submit projects to portfolio", "Register + pay for events", "Referral system access"],
            cannot: ["Admin controls", "Approve other members"],
          },
          {
            role: "Fellow / Honorary",
            color: ORANGE,
            can: ["All Full Member access", "Exclusive fellow resources", "Mentorship listing", "Research publication uploads"],
            cannot: ["Admin controls"],
          },
          {
            role: "Admin",
            color: NAVY,
            can: ["Full system control", "Approve/reject memberships", "Manage events & training", "Manage subscriptions & billing", "View analytics & reports", "Email campaigns", "Board content management"],
            cannot: [],
          },
        ].map(r => (
          <div key={r.role} style={{ background: "#fff", border: `1.5px solid ${r.color}22`, borderTop: `3px solid ${r.color}`, padding: 16, borderRadius: 4 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: r.color, marginBottom: 12 }}>{r.role}</div>
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "#5a5040", lineHeight: 1.9 }}>
              {r.can.map(c => <div key={c}>✓ {c}</div>)}
              {r.cannot.map(c => <div key={c} style={{ color: "#c0b090" }}>✗ {c}</div>)}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "features",
    label: "03",
    title: "Features — MVP vs Full",
    content: (
      <div>
        <p style={{ fontSize: 13, fontFamily: "monospace", color: MUTED, marginBottom: 20 }}>MVP = ship first. Full = phase 2 after MVP is live.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {[
            {
              module: "Membership Management",
              mvp: ["Online registration form", "Email/password login", "Role assignment (Associate/Full/Fellow)", "Member profile page", "Subscription status tracking", "Admin approval workflow"],
              full: ["Automated credential verification", "Corporate membership portal", "Membership card PDF generation"],
            },
            {
              module: "Member Dashboard",
              mvp: ["Personalised home (notifications, stats)", "Profile editor", "Subscription/renewal status", "Activity feed"],
              full: ["Peer networking / connect feature", "Project portfolio showcase", "Mentorship matching"],
            },
            {
              module: "Events & Training",
              mvp: ["Event listing page", "Event detail + registration", "M-Pesa / card payment for paid events", "Admin event creation/editing", "Basic attendee tracking"],
              full: ["Zoom/Google Meet integration", "Automated certificate generation", "Trainer/facilitator profiles", "Feedback & evaluation forms", "Event analytics dashboard"],
            },
            {
              module: "Billing & Subscriptions",
              mvp: ["Annual subscription plans (Associate/Full/Fellow/Corporate)", "M-Pesa STK push integration", "Renewal reminder emails (30/7/1 day)", "Payment receipts"],
              full: ["PayPal / card fallback", "Automated invoicing", "Subscription analytics"],
            },
            {
              module: "Content & Resources",
              mvp: ["News/announcements section", "Resource library (PDF uploads)", "Public journal/newsletter archive"],
              full: ["Discussion forum", "Research publication uploads", "Job & opportunity board"],
            },
            {
              module: "Admin Panel",
              mvp: ["Member management (CRUD)", "Event management", "Subscription oversight", "Basic reports (member count, revenue)", "Email broadcast"],
              full: ["Referral commission management", "Advanced analytics", "Email marketing automation", "Audit logs"],
            },
            {
              module: "Referral System",
              mvp: null,
              full: ["Unique referral link per member", "Referral tracking", "Automated reward allocation", "Referral dashboard", "Fraud detection"],
            },
            {
              module: "Public Website",
              mvp: ["Homepage (hero, about, services, CTA)", "About KAPM + Board of Trustees", "Membership info page", "Contact form"],
              full: ["Job board (public view)", "Partner/affiliate logos", "Interactive events calendar"],
            },
          ].map(f => (
            <div key={f.module} style={{ background: "#fff", border: "1px solid #e8e0d4", borderRadius: 4, padding: 16 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 14, color: NAVY, marginBottom: 12, paddingBottom: 8, borderBottom: "1px solid #e8e0d4" }}>{f.module}</div>
              {f.mvp && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 9, fontFamily: "monospace", fontWeight: 700, letterSpacing: "0.12em", color: TEAL, marginBottom: 6 }}>MVP</div>
                  {f.mvp.map(i => <div key={i} style={{ fontSize: 11, fontFamily: "monospace", color: "#4a3a28", lineHeight: 1.8 }}>· {i}</div>)}
                </div>
              )}
              {f.full && (
                <div>
                  <div style={{ fontSize: 9, fontFamily: "monospace", fontWeight: 700, letterSpacing: "0.12em", color: ORANGE, marginBottom: 6 }}>PHASE 2</div>
                  {f.full.map(i => <div key={i} style={{ fontSize: 11, fontFamily: "monospace", color: "#9a8a70", lineHeight: 1.8 }}>· {i}</div>)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "data",
    label: "04",
    title: "Data Model — What We Store",
    content: (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
        {[
          {
            table: "users",
            color: TEAL,
            fields: ["id", "email", "password_hash", "role (enum)", "status (pending/active/suspended)", "created_at"],
          },
          {
            table: "member_profiles",
            color: TEAL,
            fields: ["user_id (FK)", "full_name", "phone", "county", "organization", "designation", "bio", "photo_url", "linkedin_url"],
          },
          {
            table: "membership_categories",
            color: "#2e7d6a",
            fields: ["id", "name (Associate/Full/Fellow/Honorary/Corporate)", "annual_fee", "description"],
          },
          {
            table: "subscriptions",
            color: "#2e7d6a",
            fields: ["id", "user_id (FK)", "category_id (FK)", "start_date", "end_date", "status (active/expired/cancelled)", "payment_ref"],
          },
          {
            table: "payments",
            color: "#2e7d6a",
            fields: ["id", "user_id (FK)", "amount", "currency (KES)", "method (mpesa/card/paypal)", "mpesa_code", "status", "paid_at"],
          },
          {
            table: "events",
            color: ORANGE,
            fields: ["id", "title", "description", "type (workshop/webinar/seminar)", "date", "location", "is_virtual", "meeting_link", "capacity", "fee", "created_by (FK)"],
          },
          {
            table: "event_registrations",
            color: ORANGE,
            fields: ["id", "event_id (FK)", "user_id (FK)", "payment_id (FK)", "attended (bool)", "certificate_issued (bool)", "registered_at"],
          },
          {
            table: "resources",
            color: "#8b5cf6",
            fields: ["id", "title", "type (pdf/template/report)", "file_url", "is_public", "uploaded_by (FK)", "created_at"],
          },
          {
            table: "news_posts",
            color: "#8b5cf6",
            fields: ["id", "title", "body (rich text)", "author_id (FK)", "is_published", "published_at", "cover_image_url"],
          },
          {
            table: "forum_threads",
            color: "#7c6a50",
            fields: ["id", "title", "body", "author_id (FK)", "category", "is_pinned", "created_at"],
          },
          {
            table: "forum_replies",
            color: "#7c6a50",
            fields: ["id", "thread_id (FK)", "author_id (FK)", "body", "created_at"],
          },
          {
            table: "referrals",
            color: "#d97706",
            fields: ["id", "referrer_id (FK)", "referred_user_id (FK)", "code", "reward_status", "reward_amount", "created_at"],
          },
          {
            table: "notifications",
            color: MUTED,
            fields: ["id", "user_id (FK)", "type", "message", "is_read", "created_at"],
          },
          {
            table: "board_members",
            color: NAVY,
            fields: ["id", "name", "title", "role", "bio", "photo_url", "order_index"],
          },
        ].map(t => (
          <div key={t.table} style={{ background: "#fff", border: "1px solid #e8e0d4", borderLeft: `3px solid ${t.color}`, padding: 14, borderRadius: "0 4px 4px 0" }}>
            <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13, color: t.color, marginBottom: 8 }}>{t.table}</div>
            {t.fields.map(f => (
              <div key={f} style={{ fontFamily: "monospace", fontSize: 11, color: "#7a6a52", lineHeight: 1.75 }}>{f}</div>
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "screens",
    label: "05",
    title: "Screens / Pages — Full Sitemap",
    content: (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {[
          {
            section: "Public (unauthenticated)",
            color: MUTED,
            pages: [
              "/ — Homepage (hero, services, stats, CTA, featured events)",
              "/about — About KAPM + Board of Trustees",
              "/membership — Membership tiers + pricing + apply CTA",
              "/events — Public events calendar & listing",
              "/events/:id — Event detail + registration",
              "/news — News & announcements listing",
              "/news/:slug — Single news article",
              "/resources — Public resource downloads",
              "/contact — Contact form + office map",
              "/register — Member registration form",
              "/login — Login page",
              "/forgot-password — Password reset",
            ],
          },
          {
            section: "Member Dashboard (authenticated)",
            color: TEAL,
            pages: [
              "/dashboard — Home (stats, notifications, quick actions)",
              "/dashboard/profile — View/edit profile",
              "/dashboard/subscription — Subscription status, renew, history",
              "/dashboard/events — My registered events",
              "/dashboard/resources — Member-only resource library",
              "/dashboard/forum — Discussion forum",
              "/dashboard/forum/:id — Forum thread view",
              "/dashboard/jobs — Job & opportunity board",
              "/dashboard/portfolio — Project portfolio",
              "/dashboard/referrals — Referral dashboard + link",
              "/dashboard/notifications — All notifications",
            ],
          },
          {
            section: "Admin Panel",
            color: NAVY,
            pages: [
              "/admin — Admin overview dashboard",
              "/admin/members — Member list, filter, approve/reject",
              "/admin/members/:id — Member detail & management",
              "/admin/events — Event list + create/edit/delete",
              "/admin/events/:id — Event detail + attendees",
              "/admin/subscriptions — Subscription overview & renewals",
              "/admin/payments — Payment logs & reconciliation",
              "/admin/content — News/resources/board management",
              "/admin/referrals — Referral program management",
              "/admin/reports — Analytics & reports",
              "/admin/emails — Email broadcast & automation",
            ],
          },
          {
            section: "System / Auth",
            color: ORANGE,
            pages: [
              "/verify-email — Email verification",
              "/reset-password/:token — Password reset form",
              "/membership/pending — Application received page",
              "/membership/approved — Welcome / setup profile",
              "/payment/success — Payment confirmed",
              "/payment/failed — Payment failed, retry",
              "/404 — Not found",
              "/403 — Forbidden",
            ],
          },
        ].map(s => (
          <div key={s.section} style={{ background: "#fff", border: "1px solid #e8e0d4", borderTop: `3px solid ${s.color}`, padding: 16, borderRadius: 4 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 13, color: s.color, marginBottom: 12 }}>{s.section}</div>
            {s.pages.map(p => {
              const [path, ...rest] = p.split(" — ");
              return (
                <div key={p} style={{ fontFamily: "monospace", fontSize: 11, color: "#4a3a28", lineHeight: 1.9, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ color: s.color, minWidth: 180 }}>{path}</span>
                  <span style={{ color: "#9a8a70" }}>{rest.join(" — ")}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "stack",
    label: "06",
    title: "Recommended Stack",
    content: (
      <div>
        <p style={{ fontSize: 13, fontFamily: "monospace", color: MUTED, marginBottom: 20 }}>Based on your existing skills (React, Redux, Node/Express, PostgreSQL, Tailwind, Nodemailer, Stripe, Cloudinary).</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
          {[
            {
              layer: "Frontend",
              color: "#38bdf8",
              items: [
                ["Framework", "React (Vite)"],
                ["State", "Redux Toolkit"],
                ["Routing", "React Router v6"],
                ["Styling", "Tailwind CSS"],
                ["Forms", "React Hook Form + Zod"],
                ["Rich text editor", "TipTap (for news posts)"],
                ["Charts", "Chart.js (admin analytics)"],
                ["File uploads", "Cloudinary"],
              ],
            },
            {
              layer: "Backend",
              color: TEAL,
              items: [
                ["Runtime", "Node.js"],
                ["Framework", "Express"],
                ["Auth", "JWT + bcrypt"],
                ["ORM", "Prisma (PostgreSQL)"],
                ["Email", "Nodemailer + SendGrid SMTP"],
                ["File storage", "Cloudinary"],
                ["Payments", "Daraja API (M-Pesa STK Push)"],
                ["Jobs/queues", "BullMQ + Redis"],
              ],
            },
            {
              layer: "Database",
              color: "#4ade80",
              items: [
                ["Primary DB", "PostgreSQL"],
                ["Cache / queues", "Redis"],
                ["Migrations", "Prisma migrate"],
                ["Hosting", "Supabase or Railway (PostgreSQL)"],
              ],
            },
            {
              layer: "DevOps / Deploy",
              color: ORANGE,
              items: [
                ["Frontend host", "Vercel or Netlify"],
                ["Backend host", "Railway or Render"],
                ["Process manager", "PM2 (if VPS)"],
                ["Reverse proxy", "Nginx (if VPS)"],
                ["CI/CD", "GitHub Actions"],
                ["SSL", "Let's Encrypt / platform auto"],
                ["Domain", "kapm.or.ke (existing)"],
              ],
            },
          ].map(s => (
            <div key={s.layer} style={{ background: "#fff", border: "1px solid #e8e0d4", borderTop: `3px solid ${s.color}`, padding: 16, borderRadius: 4 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: s.color, marginBottom: 12 }}>{s.layer}</div>
              {s.items.map(([k, v]) => (
                <div key={k} style={{ display: "flex", gap: 8, fontFamily: "monospace", fontSize: 11, lineHeight: 2, borderBottom: "1px solid #f0ece4" }}>
                  <span style={{ color: "#9a8a70", minWidth: 140 }}>{k}</span>
                  <span style={{ color: "#2a1a08", fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24, background: "#fff8ef", border: "1px solid #e8c890", padding: 16, borderRadius: 4, maxWidth: 680 }}>
          <div style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 700, color: ORANGE, letterSpacing: "0.1em", marginBottom: 8 }}>MPESA NOTE</div>
          <div style={{ fontFamily: "monospace", fontSize: 12, color: "#5a4020", lineHeight: 1.8 }}>
            Safaricom's Daraja API requires a registered business shortcode. KAPM needs to apply for a <strong>paybill or till number</strong> if they don't have one. Test mode works on sandbox with any phone number. This is the most Kenya-critical integration — get credentials before writing the payment code.
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "phases",
    label: "07",
    title: "Build Order — What to Build First",
    content: (
      <div>
        {[
          {
            phase: "Phase 1 — Foundation",
            duration: "Weeks 1–2",
            color: TEAL,
            tasks: [
              "Project setup (repo, folder structure, env, DB)",
              "PostgreSQL schema + Prisma migrations",
              "Auth system: register, login, JWT, role middleware",
              "Member profile CRUD",
              "Admin: member list, approve/reject",
              "Basic email (Nodemailer): welcome, approval notification",
            ],
          },
          {
            phase: "Phase 2 — Subscriptions & Payments",
            duration: "Weeks 3–4",
            color: ORANGE,
            tasks: [
              "Membership tier/category model",
              "M-Pesa Daraja STK Push integration",
              "Subscription creation on payment success",
              "Renewal reminder emails (BullMQ scheduled jobs)",
              "Payment history page",
              "Admin: subscription & payment overview",
            ],
          },
          {
            phase: "Phase 3 — Events & Training",
            duration: "Weeks 5–6",
            color: "#8b5cf6",
            tasks: [
              "Event model + admin event creation/edit",
              "Public events listing & detail page",
              "Event registration + payment (paid events)",
              "Attendance marking (admin)",
              "Certificate PDF generation (phase 2+)",
              "Email reminders for registered events",
            ],
          },
          {
            phase: "Phase 4 — Member Features",
            duration: "Weeks 7–8",
            color: "#2e9e80",
            tasks: [
              "Member dashboard (notifications, stats)",
              "Resource library (Cloudinary uploads + listing)",
              "News/announcements (CMS: create, publish, list)",
              "Job board (admin posts, members view)",
              "Basic discussion forum",
            ],
          },
          {
            phase: "Phase 5 — Public Website Polish",
            duration: "Week 9",
            color: NAVY,
            tasks: [
              "Homepage with real content",
              "About page + Board of Trustees section",
              "Membership info page",
              "Contact form",
              "SEO meta tags, og:image, sitemap",
            ],
          },
          {
            phase: "Phase 6 — Deploy & Launch",
            duration: "Week 10",
            color: "#d97706",
            tasks: [
              "Production environment setup",
              "Domain (kapm.or.ke) pointing + SSL",
              "Run migrations on production DB",
              "Sentry error monitoring",
              "GitHub Actions CI/CD",
              "Smoke test all flows as every role",
            ],
          },
        ].map((p, i) => (
          <div key={p.phase} style={{ display: "flex", gap: 20, marginBottom: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 32, flexShrink: 0 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: p.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{i + 1}</div>
              {i < 5 && <div style={{ width: 1, flex: 1, background: "#e8e0d4", marginTop: 4 }} />}
            </div>
            <div style={{ flex: 1, background: "#fff", border: "1px solid #e8e0d4", borderLeft: `3px solid ${p.color}`, padding: 16, borderRadius: "0 4px 4px 0", marginBottom: i < 5 ? 0 : 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 14, color: p.color }}>{p.phase}</div>
                <div style={{ fontFamily: "monospace", fontSize: 10, color: MUTED, letterSpacing: "0.08em" }}>{p.duration}</div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.tasks.map(t => (
                  <span key={t} style={{ fontFamily: "monospace", fontSize: 11, color: "#4a3a28", background: "#f7f4ef", padding: "3px 8px", borderRadius: 2 }}>· {t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
];

export default function KAPMDefinition() {
  const [active, setActive] = useState("brief");

  return (
    <div style={{ fontFamily: "'IBM Plex Mono', monospace", background: CREAM, minHeight: "100vh", display: "flex" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=Playfair+Display:wght@400;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; background: #ede8e0; }
        ::-webkit-scrollbar-thumb { background: #c8c0b0; }
        .nav-item {
          display: flex; align-items: center; gap: 12px;
          padding: 12px 24px; cursor: pointer;
          border: none; background: none; width: 100%; text-align: left;
          transition: background 0.12s;
        }
        .nav-item:hover { background: #f0ece4; }
        .nav-item.active { background: #e8e0d4; }
        .nav-num { font-family: monospace; font-size: 10px; font-weight: 600; letter-spacing: 0.1em; color: #b0a080; width: 22px; }
        .nav-label { font-family: monospace; font-size: 12px; font-weight: 500; color: #5a4a30; transition: color 0.12s; }
        .nav-item.active .nav-label { color: ${NAVY}; font-weight: 600; }
        .nav-item.active .nav-num { color: ${TEAL}; }
        .nav-dot { width: 6px; height: 6px; border-radius: 50%; background: #c8b898; margin-left: auto; transition: background 0.12s; }
        .nav-item.active .nav-dot { background: ${TEAL}; }
      `}</style>

      {/* Sidebar */}
      <div style={{ width: 220, minWidth: 220, background: "#ede8e0", borderRight: "1px solid #d8d0c0", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid #d8d0c0" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: 13, color: NAVY, lineHeight: 1.3 }}>KAPM Portal</div>
          <div style={{ fontFamily: "monospace", fontSize: 10, color: MUTED, marginTop: 4, letterSpacing: "0.1em" }}>PROJECT DEFINITION</div>
        </div>
        <div style={{ padding: "12px 0", flex: 1 }}>
          {sections.map(s => (
            <button key={s.id} className={`nav-item ${active === s.id ? "active" : ""}`} onClick={() => setActive(s.id)}>
              <span className="nav-num">{s.label}</span>
              <span className="nav-label">{s.title}</span>
              <span className="nav-dot" />
            </button>
          ))}
        </div>
        <div style={{ padding: "16px 24px", borderTop: "1px solid #d8d0c0" }}>
          <div style={{ fontFamily: "monospace", fontSize: 10, color: MUTED }}>kapm.or.ke</div>
          <div style={{ fontFamily: "monospace", fontSize: 10, color: MUTED }}>Nairobi, Kenya</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "48px 48px 64px", overflowY: "auto", maxHeight: "100vh" }}>
        {sections.filter(s => s.id === active).map(s => (
          <div key={s.id}>
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontFamily: "monospace", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", color: TEAL, marginBottom: 8 }}>{s.label} / {s.id.toUpperCase()}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: 32, color: NAVY, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{s.title}</div>
              <div style={{ width: 48, height: 3, background: ORANGE, marginTop: 12 }} />
            </div>
            {s.content}
          </div>
        ))}
      </div>
    </div>
  );
}
