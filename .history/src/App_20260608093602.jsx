import { useState, useEffect } from "react";
import Navbar from "./src/components/Navbar";
import Footer from "./src/components/Footer";
import HomePage from "./src/pages/HomePage";
import AboutPage from "./src/pages/AboutPage";
import ServicesPage from "./src/pages/ServicesPage";
import ContactPage from "./src/pages/ContactPage";
import globalCss from "./src/styles/globalCss";

const PAGES = {
  Home:     HomePage,
  About:    AboutPage,
  Services: ServicesPage,
  Contact:  ContactPage,
};

export default function App() {
  const [active, setActive] = useState("Home");

  // Inject global CSS once
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = globalCss;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [active]);

  const Page = PAGES[active];

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar active={active} setActive={setActive} />
      <Page setActive={setActive} />
      <Footer setActive={setActive} />
    </div>
  );
}
