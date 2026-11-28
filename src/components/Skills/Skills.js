import React from "react";

import "./Skills.css";

import { skillsData } from "../../data/skillsData";
import { skillsImage } from "../../utils/skillsImage";
import BlurText from "../Common/BlurText";
import { Fade } from "react-reveal";

// Logos that are black and disappear on a dark background
const darkLogos = ["Next JS"];

function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="section-container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Toolbox</span>
          <BlurText
            text={"Skills"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
          <p className="section-lead">
            Technologies and tools I use to design, build and ship products.
          </p>
        </div>

        <Fade bottom distance="20px" cascade duration={600}>
          <div className="skills-grid">
            {skillsData.map((skill) => {
              const icon = skillsImage(skill);
              return (
                <div className="skill--box" key={skill}>
                  {icon ? (
                    <img
                      src={icon}
                      alt=""
                      loading="lazy"
                      className={darkLogos.includes(skill) ? "skill--invert" : ""}
                    />
                  ) : (
                    <span className="skill--fallback" aria-hidden="true">
                      {skill.charAt(0)}
                    </span>
                  )}
                  <span>{skill}</span>
                </div>
              );
            })}
          </div>
        </Fade>
      </div>
    </section>
  );
}

export default Skills;
