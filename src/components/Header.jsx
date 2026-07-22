import React, { useEffect, useState } from "react";
import { usePopup } from "../context/PopupContext";
import { NAV_LINKS } from "../data/constants";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openPopup = usePopup();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-3">
      <div
        className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 transition-all duration-500 bg-[#FFFDFA] rounded-full shadow-[0_8px_30px_rgba(42,39,31,0.08)]"
        style={{
          height: scrolled ? "56px" : "64px",
        }}
      >
       <a href="#hero" className="flex items-center h-full">
  <img
    src="/logo.png"
    alt="ABAD Luxuria"
    className="h-30 sm:h-40 w-auto mt-3 object-contain transition-all duration-300"
  />
</a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[13px] tracking-wide uppercase transition-colors hover:opacity-70" style={{ color: "#2A271F", fontFamily: "Poppins, sans-serif", fontWeight: 500 }}>
              {l.label}
            </a>
          ))}
          <button
            onClick={openPopup}
            className="px-6 py-2.5 text-[12px] tracking-[0.15em] uppercase font-medium rounded-full transition-all hover:-translate-y-0.5 active:scale-95 hover:shadow-lg"
            style={{ background: "#2A271F", color: "#FAF7F1" }}
          >
            Enquire Now
          </button>
        </nav>

        <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          <div className="w-6 h-px mb-1.5 rounded-full" style={{ background: "#2A271F" }} />
          <div className="w-6 h-px mb-1.5 rounded-full" style={{ background: "#2A271F" }} />
          <div className="w-4 h-px rounded-full" style={{ background: "#2A271F" }} />
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mx-4 mt-2 px-6 py-6 flex flex-col gap-4 rounded-3xl" style={{ background: "#FFFDFA", boxShadow: "0 8px 30px rgba(42,39,31,0.1)" }}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-sm uppercase tracking-wide" style={{ color: "#2A271F" }}>
              {l.label}
            </a>
          ))}
          <button onClick={() => { setMobileOpen(false); openPopup(); }} className="w-full py-3 text-[12px] tracking-[0.15em] uppercase font-medium rounded-full" style={{ background: "#2A271F", color: "#FAF7F1" }}>
            Enquire Now
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
