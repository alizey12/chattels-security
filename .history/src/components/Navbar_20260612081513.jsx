import { useState, useEffect } from "react";
import Logo from "./Logo";
import { G, GL, WHITE } from "../constants/theme";
import moduleName from '../imgs/src/imgs/Chattelsss_1705917346cssfile2.png';

const TABS = ["Home", "About", "Services", "Contact"];

export default function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigate = (tab) => {
    setActive(tab);
    setMenuOpen(false);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: scrolled ? "rgba(27,110,60,0.98)" : G,
        backdropFilter: "blur(10px)",
        transition: "background 0.3s",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.18)" : "none",
      }}>
        <div style={{
          maxWidth: 1180, margin: "0 auto",
          padding: "0 24px", height: 68,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div onClick={() => navigate("Home")}>
            <Logo size={38} dark />
          </div>

          {/* Desktop tabs */}
          <div className="desk-only" style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => navigate(tab)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  padding: "8px 16px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14, fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: active === tab ? WHITE : "rgba(255,255,255,0.72)",
                  position: "relative",
                  transition: "color 0.2s",
                }}
              >
                {tab}
                {active === tab && (
                  <span style={{
                    position: "absolute", bottom: 0, left: 16, right: 16,
                    height: 2, background: WHITE, borderRadius: 2,
                    animation: "slideRight 0.25s ease both",
                    transformOrigin: "left",
                  }} />
                )}
              </button>
            ))}

            <button
              onClick={() => navigate("Contact")}
              style={{
                marginLeft: 16,
                background: WHITE,
                border: "none", cursor: "pointer",
                padding: "10px 22px", borderRadius: 4,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13, fontWeight: 700,
                letterSpacing: "0.05em",
                color: G,
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`mob-only ham${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", gap: 6, padding: 4,
            }}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          className="mob-only"
          style={{
            position: "fixed", top: 68, left: 0, right: 0, zIndex: 199,
            background: G,
            borderTop: "1px solid rgba(255,255,255,0.15)",
            padding: "12px 0 20px",
            animation: "fadeIn 0.2s ease",
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => navigate(tab)}
              style={{
                display: "block", width: "100%",
                background: active === tab ? "rgba(255,255,255,0.12)" : "none",
                border: "none", cursor: "pointer",
                padding: "14px 28px", textAlign: "left",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16, fontWeight: 600,
                color: WHITE,
                borderLeft: active === tab ? `3px solid ${WHITE}` : "3px solid transparent",
              }}
            >
              {tab}
            </button>
          ))}

          <div style={{ padding: "12px 24px 0" }}>
            <button
              onClick={() => navigate("Contact")}
              style={{
                width: "100%", background: WHITE,
                border: "none", cursor: "pointer",
                padding: "13px 0", borderRadius: 4,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14, fontWeight: 700, color: G,
              }}
            >
              Get a Quote
            </button>
          </div>
        </div>
      )}
    </>
  );
}
