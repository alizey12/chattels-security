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

      <Section></Section>
       
      </Section>
    </div>
  );
}