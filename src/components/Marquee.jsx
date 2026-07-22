import React from "react";

const Marquee = ({ children, speed = 32, reverse = false }) => (
  <div className="overflow-hidden group">
    <div
      className="flex gap-5 w-max"
      style={{
        animation: `marquee ${speed}s linear infinite ${reverse ? "reverse" : ""}`,
      }}
    >
      {children}
      {children}
    </div>
  </div>
);

export default Marquee;
