import { G, MUTED, WHITE } from "../constants/theme";
import ChatLogo from '../imgs/src/imgs/Chattelsss_1705917346cssfile2.png';

export default function Logo({ size = 40, dark = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <path
          d="M24 3L5 11v13c0 12 8.5 22.5 19 25 10.5-2.5 19-13 19-25V11L24 3z"
          fill={dark ? WHITE : G}
        />
        <path
          d="M24 8L9 15v9c0 10 7 18.5 15 20.8C32 42.5 39 34 39 24V15L24 8z"
          fill={dark ? G : WHITE}
        />
        <polyline
          points="16,24 21,29 32,18"
          stroke={dark ? WHITE : G}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      <div>
        <div style={{
          fontFamily: "'Libre Baskerville', serif",
          fontSize: size * 0.38,
          fontWeight: 700,
          color: dark ? WHITE : G,
          lineHeight: 1.15,
          letterSpacing: "-0.01em",
        }}>
          Chattels
        </div>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: size * 0.22,
          color: dark ? "rgba(255,255,255,0.6)" : MUTED,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          fontWeight: 500,
        }}>
          Security &amp; Services
        </div>
      </div>
    </div>
  );
}
