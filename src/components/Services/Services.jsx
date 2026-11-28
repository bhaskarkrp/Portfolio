import React from "react";
import { NavHashLink as NavLink } from "react-router-hash-link";
import { HiArrowRight } from "react-icons/hi";
import Reveal from "../Common/Reveal/Reveal";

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
                Available for a few freelance projects
              </h2>
              <p>
                Fixed-price or hourly, for startups, agencies and businesses
                worldwide. Tell me what you're building and I'll reply within
                a day.
              </p>
              <NavLink to="/#contacts" smooth className="btn btn-primary">
                Start a project <HiArrowRight />
              </NavLink>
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
