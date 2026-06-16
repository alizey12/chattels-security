import { useState } from "react";
import { Section } from "../components/Section";
import { G, GL, GLL, BLACK, CHARCOAL, MUTED, WHITE, OFF } from "../constants/theme";
import { ALL_SERVICES } from "../constants/services";

const MAPS_URL = "https://www.google.com/maps/place//@51.530572,-0.093491,15z?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MDYwOS4wIKXMDSoASAFQAw%3D%3D";

const CONTACT_INFO = [
  { icon: "📞", label: "Phone",        value: "020 3375 6038" },
  { icon: "✉️", label: "Email",        value: "sales@chattelsss.co.uk" },
  { icon: "📍", label: "Coverage",     value: "London, Berkshire, Bucks & Herts", link: MAPS_URL },
  { icon: "⏰", label: "Availability", value: "24 / 7 Emergency Response" },
];

const EMPTY_FORM = { name: "", company: "", email: "", phone: "", service: "", message: "" };

export default function ContactPage() {
  const [form, setForm]     = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [done, setDone]     = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())                                       e.name    = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email   = "Valid email required";
    if (!form.message.trim())                                    e.message = "Required";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setDone(true);
  };

  const fieldStyle = (id) => ({
    width: "100%", boxSizing: "border-box",
    padding: "12px 14px",
    border: `1px solid ${errors[id] ? "#e74c3c" : "#d0ddd5"}`,
    borderRadius: 4,
    fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: BLACK,
    background: OFF,
    transition: "border-color 0.2s",
  });

  const updateField = (key, val) => setForm({ ...form, [key]: val });
  const clearError  = (key)      => setErrors({ ...errors, [key]: "" });

  const labelStyle = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 12, fontWeight: 700,
    color: CHARCOAL, letterSpacing: "0.08em",
    display: "block", marginBottom: 6,
  };

  return (
    <div style={{ paddingTop: 68 }}>
      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .form-row { grid-template-columns: 1fr !important; }
          .form-box { padding: 24px !important; }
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
            Contact
          </p>
          <h1 style={{
            fontFamily: "'Libre Baskerville', serif",
            fontSize: "clamp(28px, 4.5vw, 52px)", fontWeight: 700,
            color: WHITE, maxWidth: 520, lineHeight: 1.18,
          }}>
            Let's Talk About Your Security
          </h1>
        </div>
      </div>

      <Section> <div className="contact-grid" style={{
          display: "grid", gridTemplateColumns: "1fr 1.8fr",
          gap: 60, alignItems: "start",
        }}>

          {/* ── Contact info panel ── */}
          <div>
            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              fontSize: 24, fontWeight: 700, color: BLACK, marginBottom: 28,
            }}>
              Contact Information
            </h2>

            {CONTACT_INFO.map((c) => (
              <div key={c.label} style={{
                display: "flex", gap: 14, alignItems: "flex-start",
                padding: "18px 0", borderBottom: "1px solid #e4ede8",
              }}>
                <span style={{ fontSize: 20, marginTop: 1 }}>{c.icon}</span>
                <div>
                  <div style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700,
                    letterSpacing: "0.14em", textTransform: "uppercase", color: G, marginBottom: 3,
                  }}>
                    {c.label}
                  </div>
                  {c.link ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: CHARCOAL }}>
                        {c.value}
                      </div>
                      
                        <a href={c.link} target="_blank" rel="noopener noreferrer"
                        style={{
                          fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600,
                          color: G, textDecoration: "none",
                          display: "inline-flex", alignItems: "center", gap: 4,
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                        onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}>
                        Get Directions →
                      </a>
                    </div>
                  ) : (
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: CHARCOAL }}>
                      {c.value}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* SIA badge */}
            <div style={{
              marginTop: 28, background: GLL,
              border: `1px solid ${G}`, borderLeft: `4px solid ${G}`,
              borderRadius: 6, padding: 20,
            }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, color: G, marginBottom: 6 }}>
                SIA ACS APPROVED
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: CHARCOAL, lineHeight: 1.65 }}>
                Chattels Security &amp; Services Ltd holds SIA Approved Contractor Scheme status
                for security guarding and keyholding.
              </div>
            </div>
          </div>

          {/* ── Contact form ── */}
          <div className="form-box" style={{
            background: OFF, border: "1px solid #e4ede8",
            borderRadius: 8, padding: "36px",
          }}>
            {done ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: GLL, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28, margin: "0 auto 20px",
                }}>
                  ✅
                </div>
                <h3 style={{ fontFamily: "'Libre Baskerville', serif", fontSize: 24, color: BLACK, marginBottom: 12 }}>
                  Message Received
                </h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: MUTED,
                  lineHeight: 1.7, maxWidth: 340, margin: "0 auto 28px",
                }}>
                  Thank you for contacting Chattels Security &amp; Services. A member of our team
                  will be in touch within 24 hours.
                </p>
                <button
                  onClick={() => { setDone(false); setForm(EMPTY_FORM); }}
                  style={{
                    background: G, border: "none", cursor: "pointer",
                    padding: "11px 28px", borderRadius: 4,
                    fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: WHITE,
                  }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h2 style={{
                  fontFamily: "'Libre Baskerville', serif",
                  fontSize: 22, fontWeight: 700, color: BLACK, marginBottom: 26,
                }}>
                  Send Us a Message
                </h2>

                {/* Name + Company */}
                <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      value={form.name}
                      onChange={(e) => { updateField("name", e.target.value); clearError("name"); }}
                      style={fieldStyle("name")} placeholder="John Smith"
                    />
                    {errors.name && <div style={{ color: "#e74c3c", fontSize: 11, marginTop: 3 }}>{errors.name}</div>}
                  </div>
                  <div>
                    <label style={labelStyle}>Company</label>
                    <input
                      value={form.company}
                      onChange={(e) => updateField("company", e.target.value)}
                      style={fieldStyle("company")} placeholder="Company name"
                    />
                  </div>
                </div>

                {/* Email + Phone */}
                <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={labelStyle}>Email *</label>
                    <input
                      value={form.email}
                      onChange={(e) => { updateField("email", e.target.value); clearError("email"); }}
                      style={fieldStyle("email")} placeholder="you@company.com"
                    />
                    {errors.email && <div style={{ color: "#e74c3c", fontSize: 11, marginTop: 3 }}>{errors.email}</div>}
                  </div>
                  <div>
                    <label style={labelStyle}>Phone</label>
                    <input
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      style={fieldStyle("phone")} placeholder="020 XXXX XXXX"
                    />
                  </div>
                </div>

                {/* Service */}
                <div style={{ marginBottom: 16 }}>
                  <label style={labelStyle}>Select Service Type</label>
                  <select
                    value={form.service}
                    onChange={(e) => updateField("service", e.target.value)}
                    style={{ ...fieldStyle("service"), cursor: "pointer" }}
                  >
                    <option value="">— Select a service —</option>
                    {ALL_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Message */}
                <div style={{ marginBottom: 24 }}>
                  <label style={labelStyle}>Your Message *</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => { updateField("message", e.target.value); clearError("message"); }}
                    rows={5}
                    style={{ ...fieldStyle("message"), resize: "vertical" }}
                    placeholder="Describe your security requirements…"
                  />
                  {errors.message && <div style={{ color: "#e74c3c", fontSize: 11, marginTop: 3 }}>{errors.message}</div>}
                </div>

                <button
                  onClick={submit}
                  style={{
                    width: "100%", background: G, border: "none", cursor: "pointer",
                    padding: "14px 0", borderRadius: 4,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 15, fontWeight: 700, letterSpacing: "0.04em",
                    color: WHITE, transition: "background 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = GL)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = G)}
                >
                  Send Message →
                </button>
              </>
            )}
          </div>
        </div>
       
        </Section>
       
      
    </div>
  );
}