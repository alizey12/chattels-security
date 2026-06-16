import { GL, BLACK, WHITE } from "../src/constants/theme";

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=DM+Sans:wght@300;400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; background: #fff; color: ${BLACK}; }
  button, input, textarea, select { font-family: 'DM Sans', sans-serif; }
  input::placeholder, textarea::placeholder { color: #a0b0a8; }

  input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: ${GL} !important;
    box-shadow: 0 0 0 3px rgba(42,157,92,0.12);
  }
  select option { background: #fff; color: ${BLACK}; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; } to { opacity: 1; }
  }
  @keyframes slideRight {
    from { transform: scaleX(0); } to { transform: scaleX(1); }
  }

  .fade-up   { animation: fadeUp 0.6s ease both; }
  .fade-up-2 { animation: fadeUp 0.6s 0.15s ease both; }
  .fade-up-3 { animation: fadeUp 0.6s 0.28s ease both; }
  .fade-up-4 { animation: fadeUp 0.6s 0.40s ease both; }

  /* Hamburger icon animation */
  .ham span {
    display: block; width: 22px; height: 2px;
    background: ${WHITE}; border-radius: 2px;
    transition: all 0.3s ease;
    transform-origin: center;
  }
  .ham.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
  .ham.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .ham.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

  @media (max-width: 768px) { .desk-only { display: none !important; } }
  @media (min-width: 769px) { .mob-only  { display: none !important; } }
`;

export default globalCss;
