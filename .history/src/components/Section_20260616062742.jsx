import { G, WHITE } from "../constants/theme";

export function Section({ children, bg = WHITE, style: extraStyle = {} }) {
  return (
    <section style={{ background: bg, ...extraStyle }}>
      <div style={{
        maxWidth: 1180, margin: "0 auto",
        padding: "60px 24px",
      }}>
        {children}
      </div>
    </section>
  );
}

export function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
      <span style={{ display: "block", width: 28, height: 2, background: G, borderRadius: 2 }} />
      <span style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 11, fontWeight: 700,
        letterSpacing: "0.2em", textTransform: "uppercase",
        color: G,
      }}>
        {children}
      </span>
    </div>
  );
}