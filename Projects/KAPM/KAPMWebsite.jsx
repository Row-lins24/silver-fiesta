import { useState, useEffect, useRef } from "react";

const COLORS = {
  blueDark: "#3A6D96",
  blue: "#5B8DB8",
  blueLight: "#D0E4F2",
  brown: "#7B4527",
  brownDark: "#5A3219",
  brownLight: "#EDD9CC",
  white: "#FFFFFF",
  offWhite: "#F5F7F9",
  light: "#EEF3F8",
  border: "#DCE4ED",
  text: "#1A2332",
  textMuted: "#5C6B7C",
  success: "#2D7A4F",
};

/* ── Logo Component ── */
function KAPMLogo({ size = 40, onDark = false }) {
  const d = size * 0.38;
  const c = size / 2;
  const positions = [
    { x: c - d / 2, y: 0, color: onDark ? "rgba(255,255,255,0.9)" : COLORS.blue, letter: "A" },
    { x: 0, y: c - d / 2, color: onDark ? COLORS.brownLight : COLORS.brownLight, letter: "K" },
    { x: size - d, y: c - d / 2, color: onDark ? COLORS.brownLight : COLORS.brownLight, letter: "P" },
    { x: c - d / 2, y: size - d, color: onDark ? "rgba(255,255,255,0.9)" : COLORS.blue, letter: "m" },
  ];
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      {positions.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: d,
            height: d,
            background: p.color,
            borderRadius: size * 0.06,
            transform: "rotate(45deg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              transform: "rotate(-45deg)",
              fontSize: d * 0.52,
              fontWeight: 700,
              color: onDark ? COLORS.blueDark : COLORS.brownDark,
              fontFamily: "'DM Sans', sans-serif",
              lineHeight: 1,
            }}
          >
            {p.letter}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── Navbar ── */
function Navbar({ activePage, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Home", "About", "Membership", "Training", "Publications", "Consultancy", "Contact"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? "rgba(26,35,50,0.97)" : COLORS.blueDark,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.25)" : "none",
        transition: "all 0.3s ease",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Brand */}
        <button
          onClick={() => setPage("Home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <KAPMLogo size={42} onDark />
          <div>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: "#fff",
                letterSpacing: 0.5,
              }}
            >
              KAPM
            </div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.6)", letterSpacing: 1, textTransform: "uppercase" }}>
              Kenya Association of Project Managers
            </div>
          </div>
        </button>

        {/* Desktop Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {links.slice(1, -1).map((l) => (
            <button
              key={l}
              onClick={() => setPage(l)}
              style={{
                background: "none",
                border: "none",
                color: activePage === l ? "#fff" : "rgba(255,255,255,0.75)",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: activePage === l ? 600 : 400,
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: 6,
                borderBottom: activePage === l ? `2px solid ${COLORS.brownLight}` : "2px solid transparent",
                transition: "all 0.2s",
              }}
            >
              {l}
            </button>
          ))}
          <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.2)", margin: "0 8px" }} />
          <button
            onClick={() => setPage("Contact")}
            style={{
              background: COLORS.brown,
              border: "none",
              color: "#fff",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              padding: "8px 18px",
              borderRadius: 7,
              transition: "all 0.2s",
            }}
          >
            Member Login
          </button>
        </div>
      </div>
    </nav>
  );
}

/* ── Hero Section ── */
function Hero({ setPage }) {
  return (
    <section
      style={{
        background: `linear-gradient(135deg, ${COLORS.blueDark} 0%, ${COLORS.blue} 55%, #6FAEC8 100%)`,
        paddingTop: 140,
        paddingBottom: 80,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: "absolute",
          top: -80,
          right: -80,
          width: 400,
          height: 400,
          background: "rgba(255,255,255,0.04)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: "40%",
          width: 300,
          height: 300,
          background: "rgba(255,255,255,0.03)",
          borderRadius: "50%",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative" }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: 20,
            padding: "5px 16px",
            fontSize: 11,
            fontFamily: "'DM Sans', sans-serif",
            color: "rgba(255,255,255,0.9)",
            letterSpacing: 0.5,
            marginBottom: 20,
            fontWeight: 500,
          }}
        >
          Kenya's Premier Project Management Body
        </div>

        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(36px, 5vw, 60px)",
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.15,
            marginBottom: 20,
            maxWidth: 620,
          }}
        >
          Leading &amp; Shaping
          <br />
          Project Management
          <br />
          <span style={{ color: COLORS.brownLight }}>in Kenya</span>
        </h1>

        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 16,
            color: "rgba(255,255,255,0.82)",
            maxWidth: 520,
            lineHeight: 1.7,
            marginBottom: 36,
          }}
        >
          The Kenya Association of Project Managers (KAPM) is the professional body for
          project managers — connecting professionals, providing certifications, and driving
          industry standards since 2011.
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <button
            onClick={() => setPage("Membership")}
            style={{
              background: "#fff",
              color: COLORS.blueDark,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              padding: "13px 30px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              transition: "transform 0.2s",
            }}
          >
            Join KAPM Today
          </button>
          <button
            onClick={() => setPage("About")}
            style={{
              background: "transparent",
              color: "#fff",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: 14,
              padding: "13px 30px",
              borderRadius: 8,
              border: "1.5px solid rgba(255,255,255,0.45)",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            Learn More →
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Stats Bar ── */
function StatsBar() {
  const stats = [
    { value: "2011", label: "Founded" },
    { value: "500+", label: "Members" },
    { value: "5", label: "Membership Tiers" },
    { value: "Monthly", label: "Newsletter" },
    { value: "Nairobi", label: "HQ, Kenya" },
  ];
  return (
    <div
      style={{
        background: COLORS.brownDark,
        padding: "20px 24px",
        display: "flex",
        justifyContent: "center",
        gap: 0,
      }}
    >
      {stats.map((s, i) => (
        <div
          key={i}
          style={{
            textAlign: "center",
            color: "#fff",
            padding: "0 36px",
            borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.15)" : "none",
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 26,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {s.value}
          </div>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              opacity: 0.7,
              textTransform: "uppercase",
              letterSpacing: 1,
              marginTop: 4,
            }}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Section Header ── */
function SectionHeader({ eyebrow, title, subtitle, centered = true }) {
  return (
    <div style={{ textAlign: centered ? "center" : "left", marginBottom: 40 }}>
      {eyebrow && (
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: COLORS.brown,
            marginBottom: 8,
          }}
        >
          {eyebrow}
        </div>
      )}
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 32,
          fontWeight: 700,
          color: COLORS.text,
          marginBottom: 12,
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            color: COLORS.textMuted,
            maxWidth: 560,
            margin: centered ? "0 auto" : undefined,
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── Service Card ── */
function ServiceCard({ icon, title, desc, accentBrown = false }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "#fff",
        border: `1px solid ${COLORS.border}`,
        borderRadius: 12,
        padding: "24px 22px",
        transition: "all 0.25s",
        transform: hover ? "translateY(-4px)" : "none",
        boxShadow: hover ? `0 12px 32px rgba(58,109,150,0.12)` : "none",
        borderTop: `3px solid ${accentBrown ? COLORS.brown : COLORS.blue}`,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 10,
          background: accentBrown ? COLORS.brownLight : COLORS.blueLight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          marginBottom: 14,
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 16,
          fontWeight: 700,
          color: COLORS.text,
          marginBottom: 8,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13,
          color: COLORS.textMuted,
          lineHeight: 1.6,
        }}
      >
        {desc}
      </p>
    </div>
  );
}

/* ── Services Section ── */
function ServicesSection() {
  const services = [
    { icon: "🎓", title: "Training & Certification", desc: "Industry-recognised project management certifications opening doors to diverse career opportunities locally and internationally.", brown: false },
    { icon: "📰", title: "Publications & Research", desc: "Monthly newsletter and quarterly journal covering latest project management practices, trends, and research in Kenya.", brown: true },
    { icon: "💼", title: "Project Consultancy", desc: "Expert advisory services helping organisations improve project workflows, processes, and outcomes.", brown: false },
    { icon: "🤝", title: "Professional Networking", desc: "Connect with certified project managers across industries, government agencies, and NGOs in Kenya.", brown: true },
    { icon: "⚖️", title: "Policy Advocacy", desc: "Lobbying for favourable project management policies and professional standards at national level.", brown: false },
    { icon: "🏆", title: "Accreditation", desc: "Accredit and certify project management workers, supervisors, and training centres across Kenya.", brown: true },
  ];
  return (
    <section style={{ padding: "80px 24px", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="What We Do"
          title="Our Core Services"
          subtitle="Empowering project professionals across Kenya and beyond"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 20,
          }}
        >
          {services.map((s, i) => (
            <ServiceCard key={i} icon={s.icon} title={s.title} desc={s.desc} accentBrown={s.brown} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── About Snippet ── */
function AboutSnippet({ setPage }) {
  return (
    <section style={{ padding: "80px 24px", background: COLORS.offWhite }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: COLORS.brown,
                marginBottom: 10,
              }}
            >
              About KAPM
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.text,
                lineHeight: 1.3,
                marginBottom: 16,
              }}
            >
              Established in 2011 as Kenya's Premier Project Management Body
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                color: COLORS.textMuted,
                lineHeight: 1.75,
                marginBottom: 24,
              }}
            >
              KAPM came into existence as a professional body responsible for monitoring and
              evaluating the conduct of project managers and project management firms, providing
              leadership and policy direction in the project management sector. Registered under
              the Societies Act (Certificate No. 36474).
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
              {[
                { label: "Vision", text: "Leading professional body in project planning & management", color: COLORS.blueLight, textColor: COLORS.blueDark },
                { label: "Mission", text: "Facilitate quality training, research & certification", color: COLORS.brownLight, textColor: COLORS.brownDark },
              ].map((v, i) => (
                <div
                  key={i}
                  style={{
                    background: v.color,
                    borderRadius: 10,
                    padding: "16px 14px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 16,
                      fontWeight: 700,
                      color: v.textColor,
                      marginBottom: 6,
                    }}
                  >
                    {v.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 11,
                      color: COLORS.textMuted,
                    }}
                  >
                    {v.text}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setPage("About")}
              style={{
                background: COLORS.blueDark,
                color: "#fff",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: 13,
                padding: "11px 24px",
                borderRadius: 7,
                border: "none",
                cursor: "pointer",
              }}
            >
              Read Our Story →
            </button>
          </div>

          <div
            style={{
              background: COLORS.blueDark,
              borderRadius: 16,
              padding: 36,
              color: "#fff",
            }}
          >
            <h3
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 20,
                opacity: 0.85,
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              Our Core Values
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {["Professionalism", "Integrity", "Impartiality", "Openness", "Improvement", "Respect"].map((v) => (
                <div
                  key={v}
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    padding: "10px 12px",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 12,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span style={{ color: COLORS.brownLight, fontWeight: 700 }}>✓</span>
                  {v}
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 24,
                padding: "16px",
                background: "rgba(255,255,255,0.07)",
                borderRadius: 10,
                borderLeft: `3px solid ${COLORS.brownLight}`,
              }}
            >
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, opacity: 0.7, marginBottom: 4 }}>
                Registration
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>
                Societies Act · Cert No. 36474
                <br />
                Reg. No. SOC/62148
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Membership Preview ── */
function MembershipPreview({ setPage }) {
  const tiers = [
    {
      name: "Associate",
      req: "Certificate / Diploma / Undergrad Students",
      features: ["Newsletter access", "Events participation", "Member directory"],
      featured: false,
    },
    {
      name: "Full Member",
      req: "Degree in Project Planning & Management",
      features: ["All Associate benefits", "AGM voting rights", "CPD programme", "Membership certificate", "KAPM designation"],
      featured: true,
    },
    {
      name: "Fellow",
      req: "Master's + 5yrs experience + 3yrs membership",
      features: ["All Full Member benefits", "FKAPM designation", "Board seat eligibility", "Mentor programme"],
      featured: false,
    },
    {
      name: "Corporate",
      req: "Organisations with 3+ PM staff",
      features: ["3 staff memberships", "Logo on KAPM website", "Procurement listing", "Corporate certificate"],
      featured: false,
    },
  ];

  return (
    <section style={{ padding: "80px 24px", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Membership"
          title="Find Your Membership Category"
          subtitle="From students to seasoned professionals — KAPM has a membership tier for you"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 18,
            marginBottom: 32,
          }}
        >
          {tiers.map((t, i) => (
            <div
              key={i}
              style={{
                border: `2px solid ${t.featured ? COLORS.blue : COLORS.border}`,
                borderRadius: 14,
                padding: "22px 20px",
                position: "relative",
                background: t.featured
                  ? `linear-gradient(180deg, ${COLORS.blueLight} 0%, #fff 100%)`
                  : "#fff",
              }}
            >
              {t.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: -12,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: COLORS.blueDark,
                    color: "#fff",
                    fontSize: 9,
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 700,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    padding: "3px 12px",
                    borderRadius: 10,
                    whiteSpace: "nowrap",
                  }}
                >
                  Most Popular
                </div>
              )}
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 17,
                  fontWeight: 700,
                  color: COLORS.blueDark,
                  marginBottom: 6,
                }}
              >
                {t.name}
              </h3>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11,
                  color: COLORS.textMuted,
                  marginBottom: 14,
                  lineHeight: 1.4,
                }}
              >
                {t.req}
              </div>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {t.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      color: COLORS.textMuted,
                      padding: "4px 0",
                      paddingLeft: 16,
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        color: COLORS.success,
                        fontWeight: 700,
                        fontSize: 12,
                      }}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <button
            onClick={() => setPage("Membership")}
            style={{
              background: COLORS.brown,
              color: "#fff",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              padding: "13px 32px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              boxShadow: `0 4px 18px rgba(123,69,39,0.25)`,
            }}
          >
            Apply for Membership →
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── News Section ── */
function NewsSection({ setPage }) {
  const news = [
    {
      cat: "Event",
      catColor: COLORS.brown,
      title: "KAPM Annual General Meeting 2025",
      desc: "Registration open for the 2025 AGM. Members encouraged to attend and participate in voting.",
      date: "March 2025",
    },
    {
      cat: "Publication",
      catColor: COLORS.blue,
      title: "Q1 2025 Project Management Journal Released",
      desc: "Read the latest research and best practices from Kenya's PM community.",
      date: "February 2025",
    },
    {
      cat: "Training",
      catColor: COLORS.success,
      title: "New Certification Programme Launched for 2025",
      desc: "Enrol in KAPM's updated project management certification with exciting new modules.",
      date: "January 2025",
    },
  ];

  return (
    <section style={{ padding: "80px 24px", background: COLORS.offWhite }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionHeader
          eyebrow="Stay Informed"
          title="Latest News & Events"
          subtitle="Keep up with the latest developments from KAPM and the project management sector in Kenya"
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {news.map((n, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                border: `1px solid ${COLORS.border}`,
                borderRadius: 12,
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  height: 120,
                  background: `linear-gradient(135deg, ${COLORS.blueLight}, ${COLORS.brownLight})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <KAPMLogo size={50} />
              </div>
              <div style={{ padding: "18px 20px" }}>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                    color: n.catColor,
                    marginBottom: 6,
                  }}
                >
                  {n.cat}
                </div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 15,
                    fontWeight: 700,
                    color: COLORS.text,
                    lineHeight: 1.4,
                    marginBottom: 8,
                  }}
                >
                  {n.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 12,
                    color: COLORS.textMuted,
                    lineHeight: 1.6,
                    marginBottom: 12,
                  }}
                >
                  {n.desc}
                </p>
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 10,
                    color: COLORS.textMuted,
                    opacity: 0.7,
                  }}
                >
                  {n.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA Strip ── */
function CTAStrip({ setPage }) {
  return (
    <section
      style={{
        background: COLORS.brown,
        padding: "64px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -60,
          left: -60,
          width: 250,
          height: 250,
          background: "rgba(255,255,255,0.04)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -40,
          right: -40,
          width: 200,
          height: 200,
          background: "rgba(255,255,255,0.04)",
          borderRadius: "50%",
        }}
      />
      <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 32,
            fontWeight: 700,
            color: "#fff",
            marginBottom: 14,
          }}
        >
          Ready to Join Kenya's PM Community?
        </h2>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 15,
            color: "rgba(255,255,255,0.83)",
            marginBottom: 32,
            lineHeight: 1.6,
          }}
        >
          Become a member of KAPM and access training, certifications, networking, and
          policy advocacy.
        </p>
        <div style={{ display: "inline-flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <button
            onClick={() => setPage("Membership")}
            style={{
              background: "#fff",
              color: COLORS.brownDark,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              padding: "13px 30px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
            }}
          >
            Join Now
          </button>
          <button
            onClick={() => setPage("Contact")}
            style={{
              background: "transparent",
              color: "#fff",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              fontSize: 14,
              padding: "13px 30px",
              borderRadius: 8,
              border: "1.5px solid rgba(255,255,255,0.45)",
              cursor: "pointer",
            }}
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer({ setPage }) {
  const [email, setEmail] = useState("");
  return (
    <footer style={{ background: COLORS.text, color: "#fff", padding: "56px 24px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1.4fr", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <KAPMLogo size={38} onDark />
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff" }}>
                  KAPM
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.5)", letterSpacing: 1, textTransform: "uppercase" }}>
                  Kenya Association of Project Managers
                </div>
              </div>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 16 }}>
              Professional body for project management excellence in Kenya since 2011.
            </p>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 2 }}>
              📍 Buruburu Business Complex, Nairobi<br />
              📬 P.O. Box 42127-00100<br />
              📞 +254 202 006 491<br />
              📧 secretariat@kapm.or.ke
            </div>
          </div>

          {[
            { title: "Quick Links", links: ["About KAPM", "Membership", "Training", "Publications", "Consultancy"] },
            { title: "Members", links: ["Login", "Register", "CPD Records", "Certificates", "Directory"] },
          ].map((col) => (
            <div key={col.title}>
              <h5 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 16 }}>
                {col.title}
              </h5>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {col.links.map((l) => (
                  <li key={l} style={{ marginBottom: 8 }}>
                    <button
                      onClick={() => setPage(l.split(" ")[0])}
                      style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: "pointer", padding: 0, transition: "color 0.2s" }}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: 16 }}>
              Stay Connected
            </h5>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: 14 }}>
              Subscribe to our monthly newsletter for PM updates from Kenya.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 6,
                  padding: "9px 12px",
                  color: "#fff",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12,
                  outline: "none",
                }}
              />
              <button
                style={{
                  background: COLORS.brown,
                  border: "none",
                  color: "#fff",
                  borderRadius: 6,
                  padding: "9px 14px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11,
            color: "rgba(255,255,255,0.35)",
          }}
        >
          <span>© 2025 Kenya Association of Project Managers. All rights reserved.</span>
          <span>Privacy Policy · Terms of Use · Site Map</span>
        </div>
      </div>
    </footer>
  );
}

/* ── PAGE: Home ── */
function PageHome({ setPage }) {
  return (
    <>
      <Hero setPage={setPage} />
      <StatsBar />
      <ServicesSection />
      <AboutSnippet setPage={setPage} />
      <MembershipPreview setPage={setPage} />
      <NewsSection setPage={setPage} />
      <CTAStrip setPage={setPage} />
    </>
  );
}

/* ── PAGE: About ── */
function PageAbout({ setPage }) {
  return (
    <>
      <section
        style={{
          background: `linear-gradient(135deg, ${COLORS.blueDark}, ${COLORS.blue})`,
          paddingTop: 120,
          paddingBottom: 60,
          padding: "120px 24px 60px",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>
            About KAPM
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.2 }}>
            About the Kenya Association<br />of Project Managers
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 560 }}>
            Learn about Kenya's leading project management professional body — our history, purpose, and leadership.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr", gap: 48 }}>
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: COLORS.blue, marginBottom: 10 }}>
              Our Story
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: COLORS.text, marginBottom: 16, lineHeight: 1.3 }}>
              Established October 2011
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.textMuted, lineHeight: 1.8, marginBottom: 14 }}>
              The Kenya Association of Project Managers came into existence as a professional body responsible for monitoring and evaluating the conduct of project managers and project management firms, providing leadership and policy direction in the project management sector.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.textMuted, lineHeight: 1.8, marginBottom: 14 }}>
              Registered under the Societies Act (Certificate No. 36474), KAPM is the trusted voice of project management professionals in Kenya. KAPM is committed to providing professional services in project planning and management for the public and private sectors in order to achieve sustainable socio-economic development in Kenya and beyond.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.textMuted, lineHeight: 1.8 }}>
              The Association serves as a platform for networking, knowledge sharing, and professional development among project management practitioners across all sectors of the Kenyan economy, including government, NGOs, private sector, and academia.
            </p>
          </div>
          <div>
            <div style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 22, borderLeft: `4px solid ${COLORS.blue}` }}>
              <h4 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, color: COLORS.text, marginBottom: 16 }}>Quick Facts</h4>
              {[
                { icon: "📍", text: "Buruburu Business Complex, Nairobi" },
                { icon: "📬", text: "P.O. Box 42127-00100" },
                { icon: "📞", text: "+254 202 006 491" },
                { icon: "📧", text: "secretariat@kapm.or.ke" },
                { icon: "🌐", text: "www.kapm.or.ke" },
                { icon: "🏛", text: "Reg. No. SOC/62148" },
              ].map((f, i) => (
                <div key={i} style={{ display: "flex", gap: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.textMuted, padding: "5px 0", borderBottom: i < 5 ? `1px solid ${COLORS.border}` : "none" }}>
                  <span>{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 24px", background: COLORS.offWhite }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { label: "Our Vision", text: "To be the leading professional body in project planning and management", color: COLORS.blue, bg: COLORS.blueLight },
              { label: "Our Mission", text: "To facilitate provision of quality project management training, research documents and certification of competent project managers", color: COLORS.brown, bg: COLORS.brownLight },
              { label: "Quality Policy", text: "Committed to providing professional services in project planning and management for public and private sectors to achieve sustainable socio-economic development in Kenya and beyond.", color: COLORS.text, bg: COLORS.light },
            ].map((v, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 24, borderTop: `4px solid ${v.color}` }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>{v.label}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.textMuted, fontStyle: "italic", lineHeight: 1.7 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTAStrip setPage={setPage} />
    </>
  );
}

/* ── PAGE: Membership ── */
function PageMembership({ setPage }) {
  const tiers = [
    { name: "Associate", req: "Certificate / Diploma / Undergrad Student in PM", features: ["Newsletter access", "Events participation", "Member directory", "Annual subscription fee applies"] },
    { name: "Full Member", req: "Graduate in Project Planning & Management", features: ["All Associate benefits", "AGM voting rights", "CPD programme access", "Membership certificate", "KAPM designation letters"], featured: true },
    { name: "Fellow", req: "Master's + 5yrs practice + 3yrs membership", features: ["All Full Member benefits", "FKAPM designation", "Board seat eligibility", "Mentor programme"] },
    { name: "Honorary", req: "By Board nomination only", features: ["Meets Fellow requirements", "Conspicuous service to KAPM or Republic", "Elected by Board of Trustees"] },
  ];

  return (
    <>
      <section style={{ background: `linear-gradient(135deg, ${COLORS.brown}, #9B5537)`, paddingTop: 120, padding: "120px 24px 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: -40, right: -40, width: 200, height: 200, background: "rgba(255,255,255,0.05)", borderRadius: "50%" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.65)", marginBottom: 10 }}>Join KAPM</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#fff", marginBottom: 14 }}>Membership</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.82)", maxWidth: 480, lineHeight: 1.6 }}>
            Become part of Kenya's premier project management professional body. Choose the membership tier that fits your qualifications and experience.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeader eyebrow="Individual Membership" title="Choose Your Tier" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 18, marginBottom: 32 }}>
            {tiers.map((t, i) => (
              <div key={i} style={{ border: `2px solid ${t.featured ? COLORS.blue : COLORS.border}`, borderRadius: 14, padding: "22px 20px", position: "relative", background: t.featured ? `linear-gradient(180deg, ${COLORS.blueLight} 0%, #fff 100%)` : "#fff" }}>
                {t.featured && (
                  <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: COLORS.blueDark, color: "#fff", fontSize: 9, fontFamily: "'DM Sans', sans-serif", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", padding: "3px 12px", borderRadius: 10, whiteSpace: "nowrap" }}>
                    Most Popular
                  </div>
                )}
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: COLORS.blueDark, marginBottom: 6 }}>{t.name}</h3>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.textMuted, marginBottom: 14, lineHeight: 1.4 }}>{t.req}</div>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {t.features.map((f) => (
                    <li key={f} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, padding: "4px 0 4px 16px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: COLORS.success, fontWeight: 700 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Corporate */}
          <div style={{ background: COLORS.brownLight, border: `2px solid ${COLORS.brown}`, borderRadius: 14, padding: "24px 28px" }}>
            <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
              <div style={{ fontSize: 40 }}>🏢</div>
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 700, color: COLORS.brownDark, marginBottom: 6 }}>Corporate Membership</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.textMuted, marginBottom: 14, lineHeight: 1.6 }}>For organisations practising Project Planning and Management. Must provide evidence of PM work and have at least 3 qualified PM staff.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  {["Corporate membership certificate", "Logo on KAPM website", "Procurement directory listing", "3 staff individual memberships"].map((b) => (
                    <span key={b} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.brownDark, display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: COLORS.success, fontWeight: 700 }}>✓</span> {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 24px", background: COLORS.offWhite }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeader eyebrow="Process" title="How to Apply" subtitle="Three simple steps to join Kenya's premier PM association" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { n: "1", icon: "🎯", t: "Choose Your Category", d: "Review membership tiers and select the one that matches your qualifications and experience." },
              { n: "2", icon: "📋", t: "Complete Application", d: "Fill in the online application form and upload supporting documents including certificates." },
              { n: "3", icon: "💳", t: "Pay Subscription", d: "Pay annual membership fee via MPesa, bank transfer, or card payment to activate membership." },
            ].map((s, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 24 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: i % 2 === 0 ? COLORS.blueLight : COLORS.brownLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 14 }}>
                  {s.icon}
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, fontWeight: 700, color: COLORS.blueDark, marginBottom: 8 }}>Step {s.n}: {s.t}</div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTAStrip setPage={setPage} />
    </>
  );
}

/* ── PAGE: Training ── */
function PageTraining({ setPage }) {
  const programmes = [
    { title: "Project Management Professional (PMP)", level: "Advanced", duration: "6 Months", icon: "🎓" },
    { title: "Certified Associate in PM (CAPM)", level: "Entry Level", duration: "3 Months", icon: "📚" },
    { title: "Project Management Fundamentals", level: "Beginner", duration: "1 Month", icon: "🌱" },
    { title: "Agile & Scrum Certification", level: "Intermediate", duration: "2 Months", icon: "⚡" },
    { title: "Risk Management in Projects", level: "Intermediate", duration: "6 Weeks", icon: "🛡️" },
    { title: "Public Sector PM Programme", level: "All Levels", duration: "4 Months", icon: "🏛" },
  ];

  return (
    <>
      <section style={{ background: `linear-gradient(135deg, ${COLORS.blueDark}, ${COLORS.blue})`, padding: "120px 24px 60px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>Training & Certification</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#fff", marginBottom: 14 }}>Training &<br/>Certification Programmes</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 520, lineHeight: 1.6 }}>
            Industry-recognised project management certifications opening doors to diverse career opportunities locally and internationally.
          </p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeader eyebrow="Our Programmes" title="Certification Courses" subtitle="From beginner to advanced — structured learning pathways for every stage of your PM career" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {programmes.map((p, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 24, borderLeft: `4px solid ${i % 2 === 0 ? COLORS.blue : COLORS.brown}` }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{p.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>{p.title}</h3>
                <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, background: COLORS.blueLight, color: COLORS.blueDark, padding: "2px 10px", borderRadius: 10, fontWeight: 600 }}>{p.level}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: COLORS.textMuted }}>⏱ {p.duration}</span>
                </div>
                <button style={{ background: COLORS.blueDark, color: "#fff", border: "none", borderRadius: 6, padding: "8px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTAStrip setPage={setPage} />
    </>
  );
}

/* ── PAGE: Publications ── */
function PagePublications({ setPage }) {
  const pubs = [
    { type: "Journal", title: "Q1 2025 KAPM Project Management Journal", date: "March 2025", desc: "Latest research and best practices from Kenya's PM community." },
    { type: "Newsletter", title: "February 2025 KAPM Newsletter", date: "February 2025", desc: "Monthly updates on KAPM activities, member news, and industry developments." },
    { type: "Journal", title: "Q4 2024 KAPM Project Management Journal", date: "December 2024", desc: "Year-end research compendium covering project management trends in Kenya." },
    { type: "Newsletter", title: "January 2025 KAPM Newsletter", date: "January 2025", desc: "New year edition featuring 2025 strategic plans and upcoming events." },
    { type: "Report", title: "Kenya PM Industry Report 2024", date: "November 2024", desc: "Comprehensive overview of project management trends and challenges in Kenya." },
    { type: "Newsletter", title: "December 2024 KAPM Newsletter", date: "December 2024", desc: "Year in review: highlights and achievements of KAPM members." },
  ];
  const colors = { Journal: COLORS.blue, Newsletter: COLORS.brown, Report: COLORS.success };

  return (
    <>
      <section style={{ background: `linear-gradient(135deg, ${COLORS.blueDark}, ${COLORS.blue})`, padding: "120px 24px 60px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>Publications</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#fff", marginBottom: 14 }}>Publications &<br/>Research</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 520, lineHeight: 1.6 }}>Monthly newsletter and quarterly journal covering the latest project management practices, trends, and research in Kenya.</p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeader eyebrow="Archive" title="Latest Publications" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {pubs.map((p, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: colors[p.type] || COLORS.blue, background: `${colors[p.type]}22`, padding: "3px 10px", borderRadius: 10 }}>
                    {p.type}
                  </span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: COLORS.textMuted }}>{p.date}</span>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: COLORS.text, marginBottom: 8, lineHeight: 1.4 }}>{p.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: COLORS.textMuted, lineHeight: 1.6, marginBottom: 14 }}>{p.desc}</p>
                <button style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, color: COLORS.blueDark, background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "7px 14px", cursor: "pointer" }}>
                  📄 Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTAStrip setPage={setPage} />
    </>
  );
}

/* ── PAGE: Consultancy ── */
function PageConsultancy({ setPage }) {
  return (
    <>
      <section style={{ background: `linear-gradient(135deg, ${COLORS.blueDark}, ${COLORS.blue})`, padding: "120px 24px 60px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>Consultancy</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#fff", marginBottom: 14 }}>Project Consultancy<br/>Services</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 520, lineHeight: 1.6 }}>Expert advisory services helping organisations improve project workflows, processes, and outcomes across Kenya.</p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeader eyebrow="Our Services" title="How KAPM Can Help Your Organisation" subtitle="We offer expert PM consultancy to public and private sector organisations" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { icon: "📊", t: "Project Audits", d: "Independent review of ongoing or completed projects to assess performance, compliance, and outcomes." },
              { icon: "🔧", t: "Process Improvement", d: "Redesign and optimise project management workflows to improve efficiency and reduce risk." },
              { icon: "👥", t: "Capacity Building", d: "Training and coaching programmes to build internal PM capability within your organisation." },
              { icon: "📋", t: "PMO Setup", d: "Establish or improve your Project Management Office — governance, tools, and processes." },
              { icon: "🌍", t: "Development Projects", d: "Specialised support for donor-funded development projects across government and NGO sectors." },
              { icon: "📈", t: "Performance Monitoring", d: "Design M&E frameworks to track project performance and report to stakeholders." },
            ].map((s, i) => (
              <div key={i} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 24, borderTop: `3px solid ${i % 2 === 0 ? COLORS.blue : COLORS.brown}` }}>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>{s.t}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.textMuted, lineHeight: 1.6 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTAStrip setPage={setPage} />
    </>
  );
}

/* ── PAGE: Contact ── */
function PageContact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <>
      <section style={{ background: `linear-gradient(135deg, ${COLORS.blueDark}, ${COLORS.blue})`, padding: "120px 24px 60px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>Get In Touch</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 700, color: "#fff", marginBottom: 14 }}>Contact Us</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", maxWidth: 480, lineHeight: 1.6 }}>Reach out to the KAPM secretariat for membership enquiries, training, or any other information.</p>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 60 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700, color: COLORS.text, marginBottom: 24 }}>KAPM Secretariat</h2>
            {[
              { icon: "📍", label: "Address", value: "Buruburu Business Complex, Nairobi, Kenya" },
              { icon: "📬", label: "Postal Address", value: "P.O. Box 42127-00100, Nairobi" },
              { icon: "📞", label: "Phone", value: "+254 202 006 491" },
              { icon: "📧", label: "Email", value: "secretariat@kapm.or.ke" },
              { icon: "🌐", label: "Website", value: "www.kapm.or.ke" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{c.icon}</span>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: COLORS.textMuted, marginBottom: 2 }}>{c.label}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.text }}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div>
            {sent ? (
              <div style={{ background: COLORS.blueLight, borderRadius: 14, padding: 40, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: COLORS.blueDark, marginBottom: 10 }}>Message Sent!</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: COLORS.textMuted }}>Thank you for contacting KAPM. The secretariat will respond within 2 business days.</p>
              </div>
            ) : (
              <div style={{ background: COLORS.offWhite, borderRadius: 14, padding: 32 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: COLORS.text, marginBottom: 24 }}>Send a Message</h3>
                {["name", "email", "subject"].map((k) => (
                  <div key={k} style={{ marginBottom: 16 }}>
                    <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>
                      {k.charAt(0).toUpperCase() + k.slice(1)}
                    </label>
                    <input
                      value={form[k]}
                      onChange={handle(k)}
                      style={{ width: "100%", background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "10px 14px", fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.text, outline: "none", boxSizing: "border-box" }}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Message</label>
                  <textarea
                    value={form.message}
                    onChange={handle("message")}
                    rows={5}
                    style={{ width: "100%", background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 7, padding: "10px 14px", fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: COLORS.text, outline: "none", resize: "vertical", boxSizing: "border-box" }}
                  />
                </div>
                <button
                  onClick={() => setSent(true)}
                  style={{ background: COLORS.brown, color: "#fff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, padding: "12px 28px", borderRadius: 8, border: "none", cursor: "pointer", width: "100%" }}
                >
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Main App ── */
export default function App() {
  const [page, setPage] = useState("Home");
  const topRef = useRef(null);

  const handleSetPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    // Load Google Fonts
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
    const reset = document.createElement("style");
    reset.innerHTML = `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; } body { font-family: 'DM Sans', sans-serif; background: #F5F7F9; } button { font-family: inherit; } input, textarea { font-family: inherit; }`;
    document.head.appendChild(reset);
  }, []);

  const pages = {
    Home: <PageHome setPage={handleSetPage} />,
    About: <PageAbout setPage={handleSetPage} />,
    Membership: <PageMembership setPage={handleSetPage} />,
    Training: <PageTraining setPage={handleSetPage} />,
    Publications: <PagePublications setPage={handleSetPage} />,
    Consultancy: <PageConsultancy setPage={handleSetPage} />,
    Contact: <PageContact />,
  };

  return (
    <div ref={topRef} style={{ minHeight: "100vh", background: COLORS.offWhite }}>
      <Navbar activePage={page} setPage={handleSetPage} />
      <main>{pages[page] || pages.Home}</main>
      <Footer setPage={handleSetPage} />
    </div>
  );
}
