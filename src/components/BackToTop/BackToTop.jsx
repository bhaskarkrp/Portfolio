import React, { useEffect, useState } from "react";
import { HiArrowUp } from "react-icons/hi";

import "./BackToTop.css";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", toggleVisible, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  return (
    <button
      className={`backToTop ${visible ? "backToTop--visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <HiArrowUp />
    </button>
  );
}

export default BackToTop;
