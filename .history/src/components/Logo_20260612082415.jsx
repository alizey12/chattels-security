import { G, MUTED, WHITE } from "../constants/theme";
import ChatLogo from "../imgs/Chattelsss_1705917346cssfile2.png";

export default function Logo({ size = 40, dark = false }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        cursor: "pointer",
      }}
    >
      {/* Scale logo with size prop */}
      <img
        src={ChatLogo}
        alt="Chattels Logo"
        style={{ width: "100%", height: "auto" }}
      />

      <div>
        <div
          style={{
            fontFamily: "'Libre Baskerville', serif",
            fontSize: size * 0.38,
            fontWeight: 700,
            color: dark ? WHITE : G,
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
          }}
        >
          Chattels
        </div>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: size * 0.22,
            color: dark ? "rgba(255,255,255,0.6)" : MUTED,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          Security &amp; Services
        </div>
      </div>
    </div>
  );
}
