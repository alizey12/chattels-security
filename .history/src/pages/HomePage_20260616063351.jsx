import { Section, SectionLabel } from "../components/Section";
import { G, GL, GLL, BLACK, CHARCOAL, MUTED, WHITE, OFF } from "../constants/theme";
import { HERO_SERVICES } from "../constants/services";
import sf from '../imgs/sf.jpg';

const STATS = [
  { n: "15+", l: "Years in Security" },
  { n: "500+", l: "Clients Served" },
  { n: "24/7", l: "Response" },
  { n: "SIA", l: "ACS Approved" },
];

const WHY_ITEMS = [
  "SIA ACS Approved Contractor",
  "SafeContractor Accredited",
  "Serving London & Home Counties",
  "Dedicated Account Management",
];

export default function HomePage({ setActive }) {
  return (
    <div>
     <style>{`
  .hero-wedge  { display: block; }
  .hero-img    { display: block; }
  .hero-img-mobile { display: none; }

  @media (max-width: 768px) {
    .hero-wedge      { display: none !important; }
    .hero-img        { display: none !important; }
    .hero-img-mobile {
      display: block !important;
      width: 100% !important;
      height: 280px !important;
      object-fit: cover !important;
      object-position: center top !important;
    }
    .hero-content { padding: 48px 24px 44px !important; }
    .why-grid     { grid-template-columns: 1fr !important; gap: 32px !important; }
    .stats-grid   { grid-template-columns: repeat(2,1fr) !important; }
  }

  @media (max-width: 480px) {
    .hero-img-mobile { height: 220px !important; }
    .stats-grid      { grid-template-columns: repeat(2,1fr) !important; }
  }
`}</style>

{/* ── Hero ── */}
<div style={{
  background: `linear-gradient(160deg, ${BLACK} 0%, ${CHARCOAL} 100%)`,
  minHeight: "92vh",
  display: "flex", alignItems: "center",
  position: "relative", overflow: "hidden",
}}>
  {/* Green wedge — desktop only */}
  <div className="hero-wedge" style={{
    position: "absolute", right: 0, top: 0, bottom: 0, width: "42%",
    background: G,
    clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
    opacity: 0.9,
  }} />

  {/* Hero image — desktop wedge */}
  <img
    className="hero-img"
    src={sf}
    alt="Security professional"
    style={{
      position: "absolute", right: 0, top: 0,
      width: "42%", height: "100%",
      objectFit: "cover",
      clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
      zIndex: 1, opacity: 0.85,
    }}
  />

  {/* Dot overlay */}
  <div style={{
    position: "absolute", inset: 0,
    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
    backgroundSize: "32px 32px",
    zIndex: 1,
  }} />

  {/* Hero content */}
  <div className="hero-content" style={{
    maxWidth: 1180, margin: "0 auto",
    padding: "80px 24px 60px",
    position: "relative", zIndex: 2, width: "100%",
    boxSizing: "border-box",
  }}>
    <div style={{ maxWidth: 580 }}>
      {/* Badge */}
      <div className="fade-up" style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "rgba(42,157,92,0.2)",
        border: "1px solid rgba(42,157,92,0.4)",
        borderRadius: 3, padding: "5px 14px", marginBottom: 28,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: GL, flexShrink: 0 }} />
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11, fontWeight: 600,
          letterSpacing: "0.18em", color: GL, textTransform: "uppercase",
        }}>
          SIA ACS Approved Contractor
        </span>
      </div>

      <h1 className="fade-up-2" style={{
        fontFamily: "'Libre Baskerville', serif",
        fontSize: "clamp(32px, 5.5vw, 64px)",
        fontWeight: 700, color: WHITE,
        lineHeight: 1.12, marginBottom: 22,
      }}>
        Professional<br />Security Services<br />
        <span style={{ color: GL }}>You Can Trust</span>
      </h1>

      <p className="fade-up-3" style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 16, fontWeight: 400,
        color: "rgba(255,255,255,0.65)",
        lineHeight: 1.8, marginBottom: 38, maxWidth: 480,
      }}>
        Chattels Security &amp; Services is a leading SIA-accredited provider of integrated
        security solutions across London and the Home Counties.
      </p>

      <div className="fade-up-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button
          onClick={() => setActive("Services")}
          style={{
            background: G, border: `2px solid ${G}`,
            cursor: "pointer", padding: "13px 30px", borderRadius: 4,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14, fontWeight: 700,
            letterSpacing: "0.04em", color: WHITE,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = GL)}
          onMouseLeave={(e) => (e.currentTarget.style.background = G)}
        >
          Our Services
        </button>
        <button
          onClick={() => setActive("Contact")}
          style={{
            background: "transparent",
            border: "2px solid rgba(255,255,255,0.4)",
            cursor: "pointer", padding: "13px 30px", borderRadius: 4,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14, fontWeight: 600,
            letterSpacing: "0.04em", color: WHITE,
            transition: "border-color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = WHITE)}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)")}
        >
          Get a Quote →
        </button>
      </div>
    </div>
  </div>
</div>

{/* ── Mobile image — sits OUTSIDE hero, below it ── */}
<img
  className="hero-img-mobile"
  src={sf}
  alt="Security professional"
  style={{ display: "none" }}
/>

      {/* ── Hero ── */}
      <div style={{
        background: `linear-gradient(160deg, ${BLACK} 0%, ${CHARCOAL} 100%)`,
        minHeight: "92vh",
        display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden",
      }}>

        {/* Green wedge — desktop only */}
        <div className="hero-wedge" style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: "42%",
          background: G,
          clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
          opacity: 0.9,
        }} />

        {/* Hero image — desktop wedge */}
        <img
          className="hero-img"
          src={sf}
          alt="Security professional"
          style={{
            position: "absolute", right: 0, top: 0,
            width: "42%", height: "100%",
            objectFit: "cover",
            clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
            zIndex: 1, opacity: 0.85,
          }}
        />

        {/* Dot overlay */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          zIndex: 1,
        }} />

        {/* Hero content */}
        <div className="hero-content" style={{
          maxWidth: 1180, margin: "0 auto",
          padding: "80px 24px 60px",
          position: "relative", zIndex: 2, width: "100%",
          boxSizing: "border-box",
        }}>
          <div style={{ maxWidth: 580 }}>

            {/* Badge */}
            <div className="fade-up" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(42,157,92,0.2)",
              border: "1px solid rgba(42,157,92,0.4)",
              borderRadius: 3, padding: "5px 14px", marginBottom: 28,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: GL, flexShrink: 0 }} />
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11, fontWeight: 600,
                letterSpacing: "0.18em", color: GL, textTransform: "uppercase",
              }}>
                SIA ACS Approved Contractor
              </span>
            </div>

            <h1 className="fade-up-2" style={{
              fontFamily: "'Libre Baskerville', serif",
              fontSize: "clamp(32px, 5.5vw, 64px)",
              fontWeight: 700, color: WHITE,
              lineHeight: 1.12, marginBottom: 22,
            }}>
              Professional<br />Security Services<br />
              <span style={{ color: GL }}>You Can Trust</span>
            </h1>

            <p className="fade-up-3" style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16, fontWeight: 400,
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.8, marginBottom: 38, maxWidth: 480,
            }}>
              Chattels Security &amp; Services is a leading SIA-accredited provider of integrated
              security solutions across London and the Home Counties.
            </p>

            <div className="fade-up-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={() => setActive("Services")}
                style={{
                  background: G, border: `2px solid ${G}`,
                  cursor: "pointer", padding: "13px 30px", borderRadius: 4,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14, fontWeight: 700,
                  letterSpacing: "0.04em", color: WHITE,
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = GL)}
                onMouseLeave={(e) => (e.currentTarget.style.background = G)}
              >
                Our Services
              </button>
              <button
                onClick={() => setActive("Contact")}
                style={{
                  background: "transparent",
                  border: "2px solid rgba(255,255,255,0.4)",
                  cursor: "pointer", padding: "13px 30px", borderRadius: 4,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14, fontWeight: 600,
                  letterSpacing: "0.04em", color: WHITE,
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = WHITE)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)")}
              >
                Get a Quote →
              </button>
            </div>

            {/* Mobile image — appears below buttons on small screens */}
            <img
              className="hero-img-mobile"
              src={sf}
              alt="Security professional"
              style={{ display: "none" }}
            />

          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div style={{ background: G }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px" }}>
          <div className="stats-grid" style={{
            display: "grid", gridTemplateColumns: "repeat(4,1fr)",
            borderLeft: "1px solid rgba(255,255,255,0.15)",
          }}>
            {STATS.map((stat) => (
              <div key={stat.n} style={{
                padding: "24px 16px",
                borderRight: "1px solid rgba(255,255,255,0.15)",
                borderBottom: "1px solid rgba(255,255,255,0.15)",
                textAlign: "center",
              }}>
                <div style={{
                  fontFamily: "'Libre Baskerville', serif",
                  fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 700, color: WHITE,
                }}>
                  {stat.n}
                </div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12, fontWeight: 500,
                  color: "rgba(255,255,255,0.65)",
                  letterSpacing: "0.06em", marginTop: 4,
                }}>
                  {stat.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Service highlights ── */}
      <Section bg={OFF}>
        <SectionLabel>Core Services</SectionLabel>
        <h2 style={{
          fontFamily: "'Libre Baskerville', serif",
          fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 700,
          color: BLACK, marginBottom: 48, maxWidth: 520,
        }}>
          Comprehensive Security Solutions
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 2 }}>
          {HERO_SERVICES.map((service) => (
            <div
              key={service.label}
              style={{
                background: WHITE, border: "1px solid #e4ede8", padding: "32px 28px",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = G;
                e.currentTarget.style.boxShadow = "0 4px 24px rgba(27,110,60,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e4ede8";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 14 }}>{service.icon}</div>
              <h3 style={{
                fontFamily: "'Libre Baskerville', serif",
                fontSize: 18, fontWeight: 700, color: BLACK, marginBottom: 8,
              }}>
                {service.label}
              </h3>
              <div style={{ width: 32, height: 2, background: G, borderRadius: 2, marginBottom: 12 }} />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: MUTED, lineHeight: 1.75 }}>
                Professional, SIA-licensed personnel and systems tailored to your specific requirements.
              </p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36, textAlign: "center" }}>
          <button
            onClick={() => setActive("Services")}
            style={{
              background: "none", border: `2px solid ${G}`,
              cursor: "pointer", padding: "12px 32px", borderRadius: 4,
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700,
              color: G, transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = G;
              e.currentTarget.style.color = WHITE;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "none";
              e.currentTarget.style.color = G;
            }}
          >
            View All Services
          </button>
        </div>
      </Section>

      {/* ── Why us ── */}
      <Section>
        <div className="why-grid" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 64, alignItems: "center",
        }}>
          <div>
            <SectionLabel>Why Choose CSS</SectionLabel>
            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700,
              color: BLACK, marginBottom: 24,
            }}>
              Security you can rely on — day and night
            </h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16, color: MUTED, lineHeight: 1.85, marginBottom: 32,
            }}>
              From static guarding to complex integrated systems, Chattels Security &amp; Services
              delivers bespoke solutions across all sectors. Our SIA-licensed team is trained,
              vetted, and ready to respond.
            </p>
            {WHY_ITEMS.map((item) => (
              <div key={item} style={{
                display: "flex", alignItems: "center", gap: 12, marginBottom: 14,
                fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: CHARCOAL, fontWeight: 500,
              }}>
                <span style={{
                  width: 22, height: 22, borderRadius: "50%",
                  background: GLL, display: "flex", alignItems: "center", justifyContent: "center",
                  color: G, fontSize: 12, flexShrink: 0,
                }}>✓</span>
                {item}
              </div>
            ))}
          </div>

          {/* Emergency contact card */}
          <div style={{
            background: `linear-gradient(145deg, ${G} 0%, ${CHARCOAL} 100%)`,
            borderRadius: 8, padding: "48px 40px", color: WHITE,
          }}>
            <div style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
              Emergency Line
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(24px, 4vw, 34px)", fontWeight: 700, marginBottom: 4 }}>
              020 3375 6038
            </div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 13,
              color: "rgba(255,255,255,0.6)", letterSpacing: "0.1em",
              textTransform: "uppercase", marginBottom: 32,
            }}>
              Available 24 hours, 7 days
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: 24 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 4 }}>
                Email us at
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600 }}>
                sales@chattelsss.co.uk
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}