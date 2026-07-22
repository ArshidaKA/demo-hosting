import React from "react";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { usePopup } from "../context/PopupContext";
import { PHONE_TEL, WHATSAPP_NUMBER, WHATSAPP_TEXT } from "../data/constants";

const StickyDesktopRail = () => {
  const openPopup = usePopup();
  return (
    <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
      <a href={`tel:${PHONE_TEL}`} className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110" style={{ background: "#2A271F" }} title="Call Now">
        <Phone className="w-5 h-5" />
      </a>
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110" style={{ background: "#25A455", color: "#fff" }} title="WhatsApp">
        <MessageCircle className="w-5 h-5" />
      </a>
      <button onClick={openPopup} className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110" style={{ background: "#C6A15B", color: "#2A271F" }} title="Enquire Now">
        <CalendarCheck className="w-5 h-5" />
      </button>
    </div>
  );
};

export default StickyDesktopRail;
