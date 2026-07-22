import React from "react";
import { ChevronDown } from "lucide-react";
import { usePopup } from "../../context/PopupContext";
import Reveal from "../Reveal";
import Marquee from "../Marquee";
import { GALLERY_STRIP } from "../../data/constants";

const Hero = () => {
  const openPopup = usePopup();
  return (
    <section id="hero" className="relative">
      <div
        className="relative min-h-[92vh] flex items-center justify-center text-center px-6"
        style={{
          backgroundImage:
            "linear-gradient(rgba(42,39,31,0.35), rgba(42,39,31,0.55)), url(/hero.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-3xl">
          <Reveal>
            <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff", letterSpacing: "0.02em" }}>
              ABAD <span style={{ color: "#E9D9B4" }}>LUXURIA</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-white/90 mt-5 text-base sm:text-lg max-w-xl mx-auto" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 300 }}>
              A modern luxury address designed for refined urban lifestyles in Thrikkakara.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <button
              onClick={openPopup}
              className="mt-9 px-9 py-4 text-[12px] tracking-[0.2em] uppercase font-medium rounded-full transition-all hover:-translate-y-1 active:scale-95 hover:shadow-2xl"
              style={{ background: "#C6A15B", color: "#2A271F" }}
            >
              Request a Callback
            </button>
          </Reveal>

          <Reveal delay={360}>
            <div className="inline-flex items-center justify-center gap-8 sm:gap-12 mt-14 px-8 py-5 rounded-full bg-black/30 backdrop-blur-md border border-white/10 shadow-2xl">
              <div className="text-left">
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/70 mb-1">Apartment Type</p>
                <p className="text-white text-xl font-semibold " >3 BHK Apartments</p>
              </div>
              <div className="w-px h-10 rounded-full bg-white/20" />
              <div className="text-left">
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/70 mb-1">Price Starting From</p>
                <p className="text-white text-xl font-semibold">₹1.65 Cr*</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-5 h-5 text-white/70" />
        </div>
      </div>

      <div className="py-6" style={{ background: "#2A271F" }}>
        <Marquee speed={38}>
          {GALLERY_STRIP.map((src, i) => (
            <img key={i} src={src} alt="Luxury interior at ABAD Luxuria" className="h-40 sm:h-52 w-64 sm:w-80 object-cover rounded-2xl flex-shrink-0" />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Hero;
