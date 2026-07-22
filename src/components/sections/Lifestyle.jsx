import React from "react";
import { Download } from "lucide-react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import { usePopup } from "../../context/PopupContext";

const Lifestyle = () => {
  const openPopup = usePopup();
  return (
  <section className="py-24 sm:py-32 px-6 sm:px-10 text-center" style={{ background: "#FAF7F1" }}>
    <div className="max-w-2xl mx-auto">
      <Reveal>
        <Eyebrow>Kochi's Signature of Luxury Living</Eyebrow>
        <h2 className="mb-6" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(1.9rem, 4vw, 3rem)", color: "#2A271F" }}>
          Experience Unparalleled Luxury &amp; Comfort
        </h2>
        <p className="text-[15px] leading-relaxed mb-10" style={{ color: "#5C574C" }}>
          Experience unparalleled luxury and comfort in the heart of Kochi with ABAD Luxuria — a rare
          boutique address where design, privacy and lifestyle meet.
        </p>
        <button onClick={openPopup} className="inline-flex items-center gap-2 px-8 py-4 text-[12px] tracking-[0.2em] uppercase font-medium rounded-full transition-all hover:-translate-y-0.5 active:scale-95 hover:shadow-lg" style={{ background: "#2A271F", color: "#FAF7F1" }}>
          <Download className="w-4 h-4" /> Download Project Brochure
        </button>
      </Reveal>
    </div>
  </section>
  );
};

export default Lifestyle;
