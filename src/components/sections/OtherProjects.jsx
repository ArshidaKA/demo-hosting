import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import { OTHER_PROJECTS } from "../../data/constants";
import { usePopup } from "../../context/PopupContext";

const OtherProjects = () => {
  const openPopup = usePopup();
  const scrollRef = useRef(null);

  const scrollByCard = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const card = container.querySelector("[data-card]");
    const scrollAmount = card ? card.offsetWidth + 24 : 320; // card width + gap-6 (24px)
    container.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  };

  return (
    <section id="other-projects" className="py-24 sm:py-32 px-6 sm:px-10 text-center" style={{ background: "#ECE2D0" }}>
      <Reveal>
        <Eyebrow>Other Projects</Eyebrow>
        <h2 className="mb-6" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(1.9rem, 4vw, 2.75rem)", color: "#2A271F" }}>
          More from ABAD Builders
        </h2>

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll left"
            className="flex absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
            style={{ background: "#FFFDFA", color: "#2A271F" }}
          >
            <ChevronLeft size={18} className="sm:hidden" />
            <ChevronLeft size={20} className="hidden sm:block" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scrollByCard(1)}
            aria-label="Scroll right"
            className="flex absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
            style={{ background: "#FFFDFA", color: "#2A271F" }}
          >
            <ChevronRight size={18} className="sm:hidden" />
            <ChevronRight size={20} className="hidden sm:block" />
          </button>

          <div
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory text-left [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none" }}
          >
            {OTHER_PROJECTS.map((p, i) => (
              <Reveal key={i} delay={i * 75} data-card className="min-w-[280px] sm:min-w-[320px] snap-center">
                <div className="flex flex-col rounded-[2rem] overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group" style={{ background: "#FFFDFA" }}>
                  <div className="relative h-48 overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#C6A15B]">{p.type}</p>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xl mb-1" style={{ fontFamily: "Playfair Display, serif", color: "#2A271F" }}>{p.name}</p>
                    <p className="text-sm mb-4" style={{ color: "#5C574C" }}>{p.location}</p>
                    <div className="mt-auto">
                      <p className="text-[11px] uppercase tracking-widest text-[#8C8579] mb-1">Starting From</p>
                      <p className="text-lg mb-5" style={{ color: "#2A271F", fontWeight: 600 }}>{p.price}</p>
                      <button onClick={openPopup} className="w-full py-3 text-[11px] tracking-[0.15em] uppercase font-medium rounded-full transition-all active:scale-95 hover:bg-[#2A271F] hover:text-[#FAF7F1]" style={{ background: "#ECE2D0", color: "#2A271F" }}>
                        Enquire Now 
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default OtherProjects;