import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import { GALLERY_STRIP } from "../data/constants";

const EnquiryPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("abadLuxuriaPopupShown")) return;

    const timer = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem("abadLuxuriaPopupShown", "true");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{
        background: "rgba(42,39,31,0.55)",
        backdropFilter: "blur(6px)",
      }}
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl md:h-[500px] grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] overflow-hidden rounded-[1.5rem] shadow-2xl bg-[#FFFDFA]"
        style={{
          animation: "popupRise 0.55s cubic-bezier(.2,.8,.2,1)",
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          aria-label="Close enquiry form"
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#2A271F] transition-all duration-300 hover:rotate-90 hover:scale-110"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Side */}
        <div className="relative hidden md:block h-[500px] overflow-hidden">
          <img
            src={GALLERY_STRIP[0]}
            alt="ABAD Luxuria"
            className="w-full h-full object-cover"
            style={{
              animation:
                "kenBurns 12s ease-in-out infinite alternate",
            }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(42,39,31,.08), rgba(42,39,31,.75))",
            }}
          />

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="mb-2 text-[10px] uppercase tracking-[0.28em] text-[#E9D9B4]">
              Thrikkakara, Kochi
            </p>

            <h2
              className="text-2xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              ABAD Luxuria
            </h2>

            <p className="mt-2 text-sm opacity-90">
              Luxury Apartments
              <br />
              Starting ₹1.65 Cr* Onwards
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white px-5 py-4">
          <div className="h-full overflow-hidden">
            <EnquiryForm
              onSubmitted={() =>
                setTimeout(() => setOpen(false), 1800)
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryPopup;