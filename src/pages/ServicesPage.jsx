import { useState } from "react";
import { Section, SectionLabel } from "../components/Section";
import { G, GLL, BLACK, CHARCOAL, MUTED, WHITE, OFF } from "../constants/theme";
import { ALL_SERVICES, SERVICE_CATEGORIES } from "../constants/services";

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const filtered = ALL_SERVICES.filter((s) =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingTop: 68 }}>
      <style>{`
        @media (max-width: 480px) {
          .service-search { max-width: 100% !important; }
        }
        /* ── Tablet (768px – 1024px) ── */
@media (max-width: 1024px) and (min-width: 769px) {
  .contact-grid  { grid-template-columns: 1fr 1.2fr !important; gap: 32px !important; }
  .footer-grid   { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
  .why-grid      { gap: 36px !important; }
}

/* ── Mobile (under 768px) ── */
@media (max-width: 768px) {
  .contact-grid  { grid-template-columns: 1fr !important; gap: 28px !important; }
  .footer-grid   { grid-template-columns: 1fr 1fr !important; gap: 24px !important; }
  .why-grid      { grid-template-columns: 1fr !important; gap: 32px !important; }
  .stats-grid    { grid-template-columns: repeat(2,1fr) !important; }
  .about-grid    { grid-template-columns: 1fr !important; gap: 32px !important; }
  .form-row      { grid-template-columns: 1fr !important; }
  .form-box      { padding: 24px !important; }
}

/* ── Small mobile (under 480px) ── */
@media (max-width: 480px) {
  .stats-grid      { grid-template-columns: repeat(2,1fr) !important; }
  .hero-img-mobile { height: 200px !important; }
  .form-box        { padding: 16px !important; }
}

/* ── Large screens (1400px+) ── */
@media (min-width: 1400px) {
  .wide-container { max-width: 1380px !important; }
}
      `}</style>

      {/* Page header */}
      <div style={{ background: G, padding: "64px 24px 56px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12, fontWeight: 600,
            letterSpacing: "0.18em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.6)", marginBottom: 12,
          }}>
            Services
          </p>
          <h1 style={{
            fontFamily: "'Libre Baskerville', serif",
            fontSize: "clamp(28px, 4.5vw, 52px)", fontWeight: 700,
            color: WHITE, maxWidth: 580, lineHeight: 1.18, marginBottom: 24,
          }}>
            A Complete Range of Security &amp; Support Services
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: 16,
            color: "rgba(255,255,255,0.7)", maxWidth: 520, lineHeight: 1.75,
          }}>
            From front-of-house security to specialist healthcare roles — every service is
            delivered by vetted, SIA-licensed professionals.
          </p>
        </div>
      </div>

      {/* Service category cards */}
      <Section bg={OFF}>
        <SectionLabel>Service Categories</SectionLabel>
        <h2 style={{
          fontFamily: "'Libre Baskerville', serif",
          fontSize: "clamp(20px, 3vw, 34px)", fontWeight: 700,
          color: BLACK, marginBottom: 40,
        }}>
          What We Provide
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {SERVICE_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              style={{
                background: WHITE, border: "1px solid #e4ede8",
                borderRadius: 6, padding: 28,
                borderTop: `3px solid ${G}`,
                transition: "box-shadow 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 6px 30px rgba(27,110,60,0.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <span style={{ fontSize: 26 }}>{cat.icon}</span>
                <h3 style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 18, fontWeight: 700, color: BLACK }}>
                  {cat.title}
                </h3>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: MUTED, lineHeight: 1.7, marginBottom: 18 }}>
                {cat.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {cat.services.map((s) => (
                  <span key={s} style={{
                    background: GLL, color: G,
                    fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600,
                    padding: "4px 10px", borderRadius: 3,
                  }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Full service directory */}
      <Section>
        <SectionLabel>Full Directory</SectionLabel>
        <h2 style={{
          fontFamily: "'Libre Baskerville', serif",
          fontSize: "clamp(20px, 3vw, 34px)", fontWeight: 700,
          color: BLACK, marginBottom: 24,
        }}>
          All Service Types
        </h2>

        {/* Search */}
        <div className="service-search" style={{ position: "relative", maxWidth: 400, marginBottom: 36 }}>
          <span style={{
            position: "absolute", left: 14, top: "50%",
            transform: "translateY(-50%)", color: MUTED, fontSize: 16,
          }}>
            🔍
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services…"
            style={{
              width: "100%", padding: "12px 14px 12px 40px",
              border: "1px solid #d0ddd5", borderRadius: 4,
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: BLACK,
              background: OFF, boxSizing: "border-box",
            }}
          />
        </div>

        {/* Service grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
          {filtered.map((s) => (
            <div
              key={s}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "13px 16px",
                background: OFF, border: "1px solid #e4ede8", borderRadius: 4,
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: CHARCOAL, fontWeight: 500,
                transition: "border-color 0.15s, background 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = G;
                e.currentTarget.style.background = GLL;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e4ede8";
                e.currentTarget.style.background = OFF;
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: G, flexShrink: 0 }} />
              {s}
            </div>
          ))}

          {filtered.length === 0 && (
            <div style={{
              gridColumn: "1 / -1", textAlign: "center", padding: 40,
              color: MUTED, fontFamily: "'DM Sans', sans-serif", fontSize: 15,
            }}>
              No services match your search.
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}