import React from "react";
import { MapPin } from "lucide-react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import { LOCATION_TIME } from "../../data/constants";

const Location = () => (
  <section id="location" className="py-24 sm:py-32 px-6 sm:px-10" style={{ background: "#FFFDFA" }}>
    <div className="max-w-7xl mx-auto">
      <Reveal>
        <Eyebrow>Strategic Location Advantages</Eyebrow>
        <h2 className="text-center mb-4" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2A271F" }}>
          Seamless Connectivity
        </h2>
        <p className="text-center max-w-lg mx-auto mb-16 text-sm" style={{ color: "#5C574C" }}>
          To key destinations that matter most to your lifestyle.
        </p>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {LOCATION_TIME.map((l, i) => (
          <Reveal key={l.label} delay={i * 70}>
            <div className="flex items-center gap-4 p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" style={{ background: "#ECE2D0" }}>
              <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#FFFDFA" }}>
                <MapPin className="w-4.5 h-4.5" style={{ color: "#C6A15B" }} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm" style={{ color: "#2A271F", fontFamily: "Poppins, sans-serif", fontWeight: 500 }}>{l.label}</p>
                <p className="text-xs mt-0.5" style={{ color: "#8C8579" }}>{l.value}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={150}>
        <div>
          <h2 className="text-center mb-4" style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#2A271F" }}>
            Project Location
          </h2>
          <p className="text-center text-sm mb-6" style={{ color: "#5C574C" }}>
            Strategically located with excellent connectivity to major landmarks.
          </p>
          <div className="rounded-[2rem] overflow-hidden" style={{ height: "420px" }}>
            <iframe
              title="ABAD Luxuria Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.8252258366297!2d76.3300867!3d10.031277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d57445a5373%3A0x278e688346c5b85f!2sABAD%20Luxuria%20-%20ABAD%20Builders!5e0!3m2!1sen!2sin!4v1768236123620!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border: 0 }} loading="lazy"
            />
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Location;
