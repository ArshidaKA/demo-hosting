import React from "react";
import { X } from "lucide-react";
import Eyebrow from "../components/Eyebrow";
import EnquiryForm from "../components/EnquiryForm";

const ManualPopup = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4"
      style={{ background: "rgba(42,39,31,0.55)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg p-8 sm:p-10 rounded-[2rem]"
        style={{ background: "#FFFDFA", animation: "popupRise 0.45s cubic-bezier(.2,.8,.2,1)" }}
      >
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-110 hover:rotate-90 duration-300" style={{ background: "#ECE2D0", color: "#2A271F" }}>
          <X className="w-4 h-4" />
        </button>
        <EnquiryForm onSubmitted={() => setTimeout(onClose, 1800)} />
      </div>
    </div>
  );
};

export default ManualPopup;
