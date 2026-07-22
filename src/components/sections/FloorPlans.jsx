import React from "react";
import { Ruler } from "lucide-react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import Marquee from "../Marquee";
import { usePopup } from "../../context/PopupContext";
import { CONFIGURATIONS } from "../../data/constants";

const FloorPlans = () => {
  const openPopup = usePopup();
  return (
    <section id="plans" className="py-24 sm:py-32" style={{ background: "#ECE2D0" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <Reveal>
          <Eyebrow>Floor Plans</Eyebrow>
          <h2 className="text-center mb-4" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2A271F" }}>
            Thoughtfully Designed Layouts
          </h2>
          <p className="text-center max-w-lg mx-auto mb-16 text-sm" style={{ color: "#5C574C" }}>
            Designed to suit your lifestyle and preferences.
          </p>
        </Reveal>
      </div>

      <Reveal>
        <div className="flex flex-wrap justify-center gap-6 px-6 sm:px-10 pb-6">
          {CONFIGURATIONS.map((c, i) => (
            <Reveal key={c.type} delay={i * 100}>
              <div className="w-72 sm:w-80 flex-shrink-0 rounded-[2rem] overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group" style={{ background: "#FFFDFA" }}>
                <div
                  className="aspect-square overflow-hidden"
                  style={{ background: "#FAF7F1" }}
                >
                  <img
                    src={c.image}
                    alt={c.plan}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="text-lg mb-1" style={{ fontFamily: "Playfair Display, serif", color: "#2A271F" }}>{c.plan}</p>
                  <p className="text-sm mb-5" style={{ color: "#8C8579" }}>{c.area} Sq.Ft</p>
                  <button onClick={openPopup} className="w-full py-3 text-[11px] tracking-[0.15em] uppercase font-medium rounded-full transition-all active:scale-95 hover:bg-[#C6A15B]" style={{ background: "#2A271F", color: "#FAF7F1" }}>
                    View All Floor Plans
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
};

export default FloorPlans;
