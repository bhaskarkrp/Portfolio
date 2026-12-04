import React from "react";
import { NavHashLink as NavLink } from "react-router-hash-link";
import { HiArrowRight } from "react-icons/hi";
import Reveal from "../Common/Reveal/Reveal";

import { RESUME_URL } from "../Navbar/Navbar";
import { servicesData } from "../../data/servicesData";
import "./Services.css";

function Services() {
  if (servicesData.length === 0) return null;

  return (
    <section className="services section" id="services">
      <div className="section-container">
        <Reveal distance="20px">
          <div className="services-panel card">
            <div className="services-intro">
              <span className="section-eyebrow">Work with me</span>
              <h2 className="services-title">
                Need someone who owns the hard parts of the engineering?
              </h2>
              <p>
                I'm always happy to talk about senior frontend and product
                engineering work where performance, scale and UX matter.
              </p>
              <div className="services-actions">
                <NavLink to="/#contacts" smooth className="btn btn-primary">
                  Get in touch <HiArrowRight />
                </NavLink>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  Resume
                </a>
              </div>
              <small className="services-note">
                I also take on the occasional freelance project.
              </small>
            </div>

            <ul className="services-list">
              {servicesData.map((s) => (
                <li key={s.id}>
                  <span className="service-icon" aria-hidden="true">
                    {s.icon}
                  </span>
                  <span>
                    <strong>{s.title}</strong>
                    <span>{s.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Services;
