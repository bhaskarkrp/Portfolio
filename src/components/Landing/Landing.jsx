import React from "react";
import { NavHashLink as NavLink } from "react-router-hash-link";

import "./Landing.css";
import { headerData } from "../../data/headerData";
import { socialsData } from "../../data/socialsData";
import proPic from "./img/profile_prof.png";

import { FaInstagram, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiArrowRight, HiDownload } from "react-icons/hi";
import TypewriterText from "../Common/TypewriterText/TypewriterText";
import BlurText from "../Common/BlurText";
import { Fade } from "react-reveal";
import { RESUME_URL } from "../Navbar/Navbar";

const socials = [
  { href: socialsData.linkedIn, icon: FaLinkedin, label: "LinkedIn" },
  { href: socialsData.github, icon: FaGithub, label: "GitHub" },
  { href: socialsData.twitter, icon: FaTwitter, label: "Twitter" },
  { href: socialsData.leetcode, icon: SiLeetcode, label: "LeetCode" },
  { href: socialsData.instagram, icon: FaInstagram, label: "Instagram" },
].filter((s) => s.href);

function Landing() {
  return (
    <section className="landing" id="home">
      <div className="landing--glow" aria-hidden="true" />
      <div className="landing--grid" aria-hidden="true" />

      <div className="landing--container">
        <div className="landing--content">
          <span className="landing--badge">
            <span className="landing--dot" />
            Open to new opportunities
          </span>

          <BlurText
            as="h1"
            text={headerData.smallIntro}
            delay={150}
            animateBy="words"
            direction="top"
            className="blurry-name landing--name"
          />

          <TypewriterText texts={headerData.title} />

          <Fade bottom distance="20px">
            <p className="landing--desc">{headerData.desciption}</p>

            <div className="landing--buttons">
              <NavLink to="/#contacts" smooth className="btn btn-primary">
                Get in touch <HiArrowRight />
              </NavLink>
              {headerData.resumePdf && (
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <HiDownload /> Download CV
                </a>
              )}
            </div>

            <div className="landing--socials">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="landing--social"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </Fade>
        </div>

        <Fade right distance="30px">
          <div className="landing--visual">
            <div className="landing--ring" aria-hidden="true" />
            <img src={proPic} alt={headerData.name} className="landing--img" />
          </div>
        </Fade>
      </div>
    </section>
  );
}

export default Landing;
