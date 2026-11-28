import React from "react";
import "./Footer.css";
import { headerData } from "../../data/headerData";

function Footer() {
  return (
    <footer className="footer">
      <div className="section-container footer--inner">
        <p>
          © {new Date().getFullYear()} {headerData.name}
        </p>
        <p>
          Designed &amp; built with <span className="footer--heart">♥</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
