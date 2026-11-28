import React from "react";

import "./Experience.css";

import { experienceData } from "../../data/experienceData";
import ExperienceCard from "./ExperienceCard";
import BlurText from "../Common/BlurText";

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Career</span>
          <BlurText
            text={"Experience"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
        </div>
        <ol className="timeline">
          {experienceData.map((exp) => (
            <ExperienceCard
              key={exp.id}
              id={exp.id}
              jobtitle={exp.jobtitle}
              summary={exp.summary}
              company={exp.company}
              startYear={exp.startYear}
              endYear={exp.endYear}
              details={exp.details}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
