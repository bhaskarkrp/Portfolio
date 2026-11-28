import React from "react";

import "./Education.css";
import "../Experience/Experience.css";
import EducationCard from "./EducationCard";

import { educationData } from "../../data/educationData";
import BlurText from "../Common/BlurText";

function Education() {
  return (
    <section className="education section" id="education">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Background</span>
          <BlurText
            text={"Education"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
        </div>
        <ol className="timeline">
          {educationData.map((edu) => (
            <EducationCard
              key={edu.id}
              id={edu.id}
              institution={edu.institution}
              course={edu.course}
              startYear={edu.startYear}
              endYear={edu.endYear}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Education;
