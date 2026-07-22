import React from "react";

const Eyebrow = ({ children }) => (
  <div className="flex items-center gap-3 mb-4 justify-center">
    <span className="h-px w-8 rounded-full" style={{ background: "#C6A15B" }} />
    <span className="text-xs tracking-[0.35em] uppercase font-medium" style={{ color: "#8C8579", fontFamily: "Poppins, sans-serif" }}>
      {children}
    </span>
    <span className="h-px w-8 rounded-full" style={{ background: "#C6A15B" }} />
  </div>
);

export default Eyebrow;
