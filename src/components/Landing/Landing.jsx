import React from "react";
import { NavHashLink as NavLink } from "react-router-hash-link";

import "./Landing.css";
import { headerData } from "../../data/headerData";
import { socialsData } from "../../data/socialsData";
import proPic from "./img/avatar.webp";

import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { HiArrowRight, HiDownload } from "react-icons/hi";
import BlurText from "../Common/BlurText";
import Reveal from "../Common/Reveal/Reveal";
import { RESUME_URL } from "../Navbar/Navbar";

const socials = [
  { href: socialsData.linkedIn, icon: FaLinkedin, label: "LinkedIn" },
  { href: socialsData.github, icon: FaGithub, label: "GitHub" },
  { href: socialsData.twitter, icon: FaTwitter, label: "Twitter" },
  { href: socialsData.leetcode, icon: SiLeetcode, label: "LeetCode" },
].filter((s) => s.href);

function Landing() {
  return (
    <section className="landing" id="home">
      <div className="landing--glow" aria-hidden="true" />
      <div className="landing--grid" aria-hidden="true" />

      <div className="landing--container">
        <div className="landing--content">
          <p className="landing--eyebrow">
            <img src={proPic} alt="" className="landing--avatar" />
            <span>
              <strong>{headerData.name}</strong> · {headerData.role}
            </span>
          </p>

          <BlurText
            as="h1"
            text={headerData.headline}
            delay={90}
            animateBy="words"
            direction="top"
            className="blurry-name landing--headline"
          />

          <Reveal distance="20px">
            <p className="landing--desc">{headerData.desciption}</p>

            <div className="landing--buttons">
              <NavLink to="/#work" smooth className="btn btn-primary">
                See my work <HiArrowRight />
              </NavLink>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <HiDownload /> Resume
              </a>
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
            </div>
          </Reveal>
        </div>

        <Reveal distance="20px" delay={200}>
          <div className="landing--proof">
            <dl className="landing--stats">
              {headerData.stats.map((s) => (
                <div key={s.label} className="landing--stat">
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="landing--companies">
              <span className="landing--companies-label">
                Companies I've worked with
              </span>
              <ul>
                {headerData.companies.map((name) => (
                  <li key={name} className="landing--company">
                    <span className="landing--company-mark" aria-hidden="true">
                      {name.charAt(0)}
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Landing;
