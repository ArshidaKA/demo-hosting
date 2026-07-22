import React, { useEffect, useRef, useState } from "react";

const Reveal = ({ children, delay = 0, className = "", y = 28 }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShown(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? `translateY(0)` : `translateY(${y}px)`,
        transition: `opacity 0.85s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform 0.85s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default Reveal;
