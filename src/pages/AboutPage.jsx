import { Section, SectionLabel } from "../components/Section";
import { G, BLACK, MUTED, WHITE, OFF } from "../constants/theme";

const VALUES = [
  { icon: "🎯", title: "Precision",      desc: "Every security solution is tailored around your unique risk profile and operational requirements." },
  { icon: "🤝", title: "Partnership",    desc: "We act as a long-term partner, not just a contractor. Your security is our personal commitment." },
  { icon: "🏅", title: "Compliance",     desc: "SIA ACS Approved and SafeContractor accredited. Fully vetted, insured and regulated." },
  { icon: "⚡", title: "Rapid Response", desc: "Strategic coverage and 24/7 availability mean you're never left vulnerable." },
];

const ACCREDITATIONS = [
  { title: "SIA ACS",           sub: "Approved Contractor Scheme" },
  { title: "SafeContractor",    sub: "Health & Safety Accredited" },
  { title: "Keyholding",        sub: "ACS Licensed" },
  { title: "Security Guarding", sub: "ACS Licensed" },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 68 }}>
      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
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
            About Us
          </p>
          <h1 style={{
            fontFamily: "'Libre Baskerville', serif",
            fontSize: "clamp(28px, 4.5vw, 52px)", fontWeight: 700,
            color: WHITE, maxWidth: 560, lineHeight: 1.18,
          }}>
            A Trusted Name in Professional Security
          </h1>
        </div>
      </div>

      {/* Story + Values */}
      <Section>
        <div className="about-grid" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 72, alignItems: "start",
        }}>
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              fontSize: "clamp(20px, 2.5vw, 32px)", fontWeight: 700,
              color: BLACK, marginBottom: 20,
            }}>
              Built on trust, integrity and expertise
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: MUTED, lineHeight: 1.9, marginBottom: 18 }}>
              Chattels Security &amp; Services Ltd is a leading professional, accredited supplier of
              security services. Through an innovative and customer-focused approach, we provide
              solutions to fit the objectives and unique requirements of each client.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: MUTED, lineHeight: 1.9 }}>
              Our aim is to mitigate security risk whilst offering commercial advantage —
              delivering peace of mind so you can focus on what matters most to your business.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {VALUES.map((v) => (
              <div key={v.title} style={{
                display: "flex", gap: 16, alignItems: "flex-start",
                padding: 20, background: OFF,
                border: "1px solid #e4ede8", borderRadius: 6,
              }}>
                <span style={{ fontSize: 24, flexShrink: 0 }}>{v.icon}</span>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: BLACK, marginBottom: 4 }}>
                    {v.title}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: MUTED, lineHeight: 1.7 }}>
                    {v.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Accreditations */}
      <Section bg={OFF}>
        <SectionLabel>Credentials</SectionLabel>
        <h2 style={{
          fontFamily: "'Libre Baskerville', serif",
          fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700,
          color: BLACK, marginBottom: 44,
        }}>
          Accreditations &amp; Approvals
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          {ACCREDITATIONS.map((a) => (
            <div key={a.title} style={{
              background: WHITE,
              border: `2px solid ${G}`,
              borderRadius: 6,
              padding: "28px 24px",
              borderTop: `4px solid ${G}`,
            }}>
              <div style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 20, fontWeight: 700, color: G, marginBottom: 6 }}>
                {a.title}
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: MUTED }}>
                {a.sub}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}