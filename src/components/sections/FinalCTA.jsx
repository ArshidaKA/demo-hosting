import React from "react";
import Reveal from "../Reveal";
import { usePopup } from "../../context/PopupContext";

const FinalCTA = () => {
  const openPopup = usePopup();
  return (
    <section
      className="relative py-28 sm:py-36 px-6 sm:px-10 text-center"
      style={{
        backgroundImage: "linear-gradient(rgba(42,39,31,0.78), rgba(42,39,31,0.78)), url(/2.jpg.jpeg)",
        backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed",
      }}
    >
      <Reveal>
        <h2 className="text-white max-w-2xl mx-auto mb-4" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4.5vw, 3.25rem)" }}>
          Your Dream Home Is Just One Step Away
        </h2>
        <p className="text-white/80 max-w-lg mx-auto mb-10 text-sm">
          Limited flats available at exclusive pre-launch prices. Enquire now to receive floor plans,
          pricing details, and offers.
        </p>
        <button
          onClick={openPopup}
          className="px-10 py-4 text-[12px] tracking-[0.2em] uppercase font-medium rounded-full transition-all hover:-translate-y-1 active:scale-95 hover:shadow-2xl"
          style={{ background: "#C6A15B", color: "#2A271F" }}
        >
          Request a Callback
        </button>
        <p className="text-white/50 text-xs mt-5">Our sales team will contact you shortly.</p>
      </Reveal>
    </section>
  );
};

export default FinalCTA;
