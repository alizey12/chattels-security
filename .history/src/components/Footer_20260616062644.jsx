import Logo from "./Logo";
import { BLACK, GL, WHITE } from "../constants/theme";

const TABS = ["Home", "About", "Services", "Contact"];
const ACCREDITATIONS = ["SIA ACS Approved", "SafeContractor", "Security Guarding", "Keyholding"];

export default function Footer({ setActive }) {
  return (
    <footer style={{ background: BLACK, color: WHITE, padding: "56px 24px 28px" }}>
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 48px;
          margin-bottom: 48px;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div className="footer-grid">

          {/* Brand column */}
          <div>
            <div onClick={() => setActive("Home")} style={{ cursor: "pointer", marginBottom: 18 }}>
              <Logo size={38} dark />
            </div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 14,
              color: "rgba(255,255,255,0.45)", lineHeight: 1.8, maxWidth: 300,
            }}>
              Leading SIA-accredited supplier of security services across London and the Home Counties.
            </p>
            <div style={{
              marginTop: 20, fontFamily: "'DM Sans', sans-serif",
              fontSize: 14, color: "rgba(255,255,255,0.55)",
            }}>
              <div style={{ marginBottom: 4 }}>📞 020 3375 6038</div>
              <div>✉️ sales@chattelsss.co.uk</div>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.18em", textTransform: "uppercase",
              color: GL, marginBottom: 18,
            }}>
              Navigation
            </div>
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                style={{
                  display: "block", background: "none", border: "none", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                  color: "rgba(255,255,255,0.5)",
                  padding: "0 0 10px", textAlign: "left",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = WHITE)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Accreditations column */}
          <div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.18em", textTransform: "uppercase",
              color: GL, marginBottom: 18,
            }}>
              Accreditations
            </div>
            {ACCREDITATIONS.map((a) => (
              <div key={a} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: 13,
                color: "rgba(255,255,255,0.5)", marginBottom: 8,
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <span style={{ color: GL }}>✓</span> {a}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 22,
          display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10,
        }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
            © 2024 Chattels Security &amp; Services Ltd. All rights reserved.
          </span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
            Registered in England &amp; Wales
          </span>
        </div>
      </div>
    </footer>
  );
}