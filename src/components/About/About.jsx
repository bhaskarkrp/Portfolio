import React from "react";
import Reveal from "../Common/Reveal/Reveal";
import { FaGraduationCap } from "react-icons/fa";

import "./About.css";
import { aboutData } from "../../data/aboutData";
import { skillGroups } from "../../data/skillsData";
import BlurText from "../Common/BlurText";

function About() {
  const { education } = aboutData;

  return (
    <section className="about section" id="about">
      <div className="section-container about-body">
        <div className="about-description">
          <span className="section-eyebrow">About</span>
          <BlurText
            text={aboutData.title}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
          <Reveal distance="20px">
            <div className="about-text">
              {aboutData.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="about-education">
              <span className="about-education__icon" aria-hidden="true">
                <FaGraduationCap />
              </span>
              <div>
                <strong>{education.degree}</strong>
                <span>
                  {education.school} · {education.years}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal distance="20px" delay={150}>
          <div className="about-skills card" id="skills">
            <h3>Toolbox</h3>
            {skillGroups.map((group) => (
              <div key={group.title} className="about-skills__group">
                <h4>{group.title}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
