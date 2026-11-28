import React, { useEffect, useRef, useState } from "react";

import "./Reveal.css";

/**
 * Fades and slides its children in the first time they scroll into view.
 * Lightweight replacement for react-reveal's <Fade bottom>.
 *
 * @param {number} delay     ms before the animation starts
 * @param {string} distance  how far it slides up from, e.g. "20px"
 */
function Reveal({ children, delay = 0, distance = "20px", className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={{
        "--reveal-distance": distance,
        transitionDelay: visible && delay ? `${delay}ms` : undefined,
      }}
    >
      {children}
    </div>
  );
}

export default Reveal;
