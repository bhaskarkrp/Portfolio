import React, { useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NavHashLink as NavLink } from "react-router-hash-link";
import { IoMenuSharp, IoHomeSharp, IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { HiDocumentText } from "react-icons/hi";
import { GiAchievement } from "react-icons/gi";
import { BsFillGearFill } from "react-icons/bs";
import { MdWork, MdPhone } from "react-icons/md";
import {
  FaTools,
  FaUser,
  FaHandsHelping,
  FaQuoteLeft,
} from "react-icons/fa";
import { IoClose as CloseIcon } from "react-icons/io5";

import "./Navbar.css";
import { headerData } from "../../data/headerData";
import { ThemeContext } from "../../contexts/ThemeContext";

export const RESUME_URL =
  "https://drive.google.com/file/d/1fFcWFe2GWWzNBL-EQdzvCd-8EuJ1IdHM/view?usp=sharing";

// Shown inline on desktop
const primaryLinks = [
  { to: "/#work", label: "Work" },
  { to: "/#experience", label: "Experience" },
  { to: "/#testimonials", label: "Recommendations" },
  { to: "/#about", label: "About" },
];

// Shown in the mobile drawer
const drawerLinks = [
  { to: "/", label: "Home", icon: IoHomeSharp },
  { to: "/#work", label: "Work", icon: BsFillGearFill },
  { to: "/#experience", label: "Experience", icon: MdWork },
  { to: "/#testimonials", label: "Recommendations", icon: FaQuoteLeft },
  { to: "/#achievement", label: "Awards", icon: GiAchievement },
  { to: "/#about", label: "About", icon: FaUser },
  { to: "/#projects", label: "Side projects", icon: FaTools },
  { to: "/#services", label: "Work with me", icon: FaHandsHelping },
  { to: "/#contacts", label: "Contact", icon: MdPhone },
];

function Navbar() {
  const { mode, toggleTheme } = useContext(ThemeContext);

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  // Escape closes the menu; focus moves into it on open and back on close
  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
      const onKey = (e) => e.key === "Escape" && setOpen(false);
      document.addEventListener("keydown", onKey);
      wasOpen.current = true;
      return () => document.removeEventListener("keydown", onKey);
    }
    if (wasOpen.current) {
      menuButtonRef.current?.focus();
      wasOpen.current = false;
    }
    return undefined;
  }, [open]);

  const shortname = (name) =>
    name.length > 12 ? name.split(" ")[0] : name;

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar--container">
        <NavLink to="/" smooth className="navbar--logo">
          {shortname(headerData.name)}
        </NavLink>

        <nav className="navbar--links" aria-label="Primary">
          {primaryLinks.map((link) => (
            <NavLink key={link.to} to={link.to} smooth>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar--actions">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="navbar--resume"
          >
            Resume
          </a>
          <button
            className="navbar--icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
          >
            {mode === "dark" ? <IoSunnyOutline /> : <IoMoonOutline />}
          </button>
          <NavLink to="/#contacts" smooth className="btn btn-primary navbar--cta">
            Let's talk
          </NavLink>
          <button
            ref={menuButtonRef}
            className="navbar--menu"
            onClick={handleDrawerOpen}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <IoMenuSharp />
          </button>
        </div>
      </div>

      {createPortal(
        <div
          className={`drawer${open ? " drawer--open" : ""}`}
          aria-hidden={!open}
        >
          <div className="drawer--backdrop" onClick={handleDrawerClose} />
          <div
            id="mobile-menu"
            className="navbar--drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="drawer--header">
              <span className="navbar--logo">{shortname(headerData.name)}</span>
              <button
                ref={closeButtonRef}
                className="drawer--close"
                onClick={handleDrawerClose}
                aria-label="Close menu"
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="drawer--links" onClick={handleDrawerClose}>
              {drawerLinks.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} smooth className="drawer--item">
                  <Icon className="drawer--icon" />
                  <span>{label}</span>
                </NavLink>
              ))}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="drawer--item"
              >
                <HiDocumentText className="drawer--icon" />
                <span>Resume</span>
              </a>
            </nav>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}

export default Navbar;
