import React from "react";
import { PHONE_DISPLAY, NAV_LINKS } from "../data/constants";

const Footer = () => (
  <footer style={{ background: "#2A271F", color: "#D8CFBE" }}>
    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 grid md:grid-cols-3 gap-10">
      <div>
        <p style={{ fontFamily: "Playfair Display, serif", fontSize: "1.5rem", color: "#FAF7F1" }}>
          ABAD <span style={{ color: "#C6A15B" }}>LUXURIA</span>
        </p>
        <p className="text-sm mt-4 max-w-xs leading-relaxed" style={{ color: "#A79E8C" }}>
          Premium residences crafted with elegance, comfort, and world-class amenities.
        </p>
      </div>

      <div>
        <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color: "#C6A15B" }}>Get in Touch</p>
        <ul className="space-y-3 text-sm" style={{ color: "#A79E8C" }}>
          <li>Thrikkakara, Kochi, Kerala</li>
          <li className="font-semibold text-[15px]">{PHONE_DISPLAY}</li>
        </ul>
      </div>

      <div>
        <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color: "#C6A15B" }}>Explore</p>
        <ul className="space-y-3 text-sm">
          {NAV_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
      <p className="text-[10px] tracking-[0.15em] uppercase mb-3" style={{ color: "#C6A15B" }}>Disclaimer</p>
      <p className="text-[11px] leading-relaxed" style={{ color: "#7D7566" }}>
        The information on this website is for general informational purposes only and does not
        constitute an offer or legal commitment of any kind. This site is run by an authorised channel
        partner for marketing purposes; for current, accurate pricing and project details, please
        contact us directly.
      </p>
     <div className="mt-5 space-y-3">
  <div
    className="inline-block px-4 py-2 rounded-lg"
    style={{
      background: "rgba(198,161,91,0.12)",
      border: "1px solid rgba(198,161,91,0.4)",
    }}
  >
    <p className="text-[11px] font-medium" style={{ color: "#FAF7F1" }}>
      <span style={{ color: "#C6A15B", fontWeight: 600 }}>
        Project RERA:
      </span>{" "}
      K-RERA/PRJ/ERN/122/2025
    </p>
  </div>

  <div
    className="inline-block px-4 py-2 rounded-lg"
    style={{
      background: "rgba(198,161,91,0.12)",
      border: "1px solid rgba(198,161,91,0.4)",
    }}
  >
    <p className="text-[11px] font-medium" style={{ color: "#FAF7F1" }}>
      <span style={{ color: "#C6A15B", fontWeight: 600 }}>
        Channel Partner RERA:
      </span>{" "}
      K-RERA/AG/0019/2025
    </p>
  </div>
</div>
      <p className="text-[11px] mt-4" style={{ color: "#7D7566" }}>© {new Date().getFullYear()} All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
