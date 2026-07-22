import React from "react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import { AMENITIES } from "../../data/constants";

const Amenities = () => (
  <section id="amenities" className="py-24 sm:py-32 px-6 sm:px-10" style={{ background: "#ECE2D0" }}>
    <div className="max-w-7xl mx-auto">
      <Reveal>
        <Eyebrow>World-Class Amenities</Eyebrow>
        <h2 className="text-center mb-4" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2A271F" }}>
          Thoughtfully Curated, Every Day
        </h2>
        <p className="text-center max-w-lg mx-auto mb-16 text-sm" style={{ color: "#5C574C" }}>
          Amenities designed to elevate your lifestyle every day.
        </p>
      </Reveal>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {AMENITIES.map((a, i) => (
          <Reveal key={a.label} delay={(i % 4) * 90}>
            <div className="group flex flex-col items-center text-center gap-4 py-10 px-4 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl" style={{ background: "#FFFDFA" }}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110" style={{ background: "#ECE2D0" }}>
                <a.icon className="w-5 h-5" style={{ color: "#C6A15B" }} strokeWidth={1.4} />
              </div>
              <p className="text-[13px]" style={{ color: "#2A271F", fontFamily: "Poppins, sans-serif" }}>{a.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Amenities;
