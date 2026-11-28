import React from "react";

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
            These are some of the services I offer. Reach out to me if I can
            help you with any!
          </p>
        </div>
        <div className="services-bodycontainer">
          {servicesData.map((service, index) => (
            <SingleService
              key={service.id}
              id={service.id}
              index={index}
              title={service.title}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
