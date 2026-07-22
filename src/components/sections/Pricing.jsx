import React from "react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import { usePopup } from "../../context/PopupContext";
import { CONFIGURATIONS } from "../../data/constants";

const Pricing = () => {
  const openPopup = usePopup();
  return (
    <section id="pricing" className="py-24 sm:py-32 px-6 sm:px-10" style={{ background: "#FFFDFA" }}>
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <Eyebrow>Attractive Pricing</Eyebrow>
          <h2 className="text-center mb-4" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2A271F" }}>
            Exclusive Pre-Launch Prices
          </h2>
          <p className="text-center max-w-lg mx-auto mb-16 text-sm" style={{ color: "#5C574C" }}>
            Limited time only. Enquire now to receive detailed cost sheets.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {CONFIGURATIONS.map((c, i) => (
            <Reveal key={c.type} delay={i * 100}>
              <div
                className="relative p-9 h-full flex flex-col rounded-[2rem] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{ background: c.popular ? "#2A271F" : "#FAF7F1" }}
              >
                {c.popular && (
                  <span className="absolute -top-3 left-9 px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase rounded-full" style={{ background: "#C6A15B", color: "#2A271F" }}>
                    Most Popular
                  </span>
                )}
                <p className="text-[11px] tracking-[0.25em] uppercase mb-3" style={{ color: c.popular ? "#C6A15B" : "#8C8579" }}>{c.area} Sq.Ft. Apartments</p>
                <p className="text-4xl font-semibold mb-1" style={{ color: c.popular ? "#FAF7F1" : "#2A271F" }}>
                  ₹{c.price} Cr<span className="text-lg">*</span>
                </p>
                <p className="text-xs mb-8" style={{ color: c.popular ? "#D8CFBE" : "#8C8579" }}>Onwards</p>
                <button
                  onClick={openPopup}
                  className="mt-auto w-full py-3.5 text-[12px] tracking-[0.15em] uppercase font-medium rounded-full transition-all hover:-translate-y-0.5 active:scale-95"
                  style={{ background: c.popular ? "#C6A15B" : "#2A271F", color: c.popular ? "#2A271F" : "#FAF7F1" }}
                >
                  Get Pre-Launch Pricing
                </button>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-center text-[12px] mt-10" style={{ color: "#8C8579" }}>
          *Prices are indicative and subject to change without prior notice. Additional charges apply.
        </p>
      </div>
    </section>
  );
};

export default Pricing;
