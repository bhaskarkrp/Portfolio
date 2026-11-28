import React from "react";
import { NavHashLink as NavLink } from "react-router-hash-link";
import { HiArrowRight } from "react-icons/hi";

import { servicesData } from "../../data/servicesData";

import "./Services.css";
import SingleService from "./SingleService/SingleService";
import BlurText from "../Common/BlurText";

function Services() {
  if (servicesData.length === 0) return null;

  return (
    <section className="services section" id="services">
      <div className="section-container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">What I offer</span>
          <BlurText
            text={"Services"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
          <p className="section-lead">
            From launching your first website to scaling a complex product,
            here's how I can help as a freelancer, consultant or extra pair
            of hands on your team.
          </p>
        </div>
        <div className="services-bodycontainer">
          {servicesData.map((service, index) => (
            <SingleService
              key={service.id}
              id={service.id}
              index={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>

        <div className="services-cta card">
          <div>
            <h3>Available for freelance projects</h3>
            <p>
              Fixed-price or hourly, I work with startups, agencies and
              businesses worldwide. Tell me what you're building and I'll get
              back to you within a day.
            </p>
          </div>
          <NavLink to="/#contacts" smooth className="btn btn-primary">
            Start a project <HiArrowRight />
          </NavLink>
        </div>
      </div>
    </section>
  );
}

export default Services;
