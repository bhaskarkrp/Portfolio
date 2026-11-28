import React from "react";
import Fade from "react-reveal/Fade";
import { FaGraduationCap } from "react-icons/fa";

import "./Education.css";

function EducationCard({ id, institution, course, startYear, endYear }) {
  return (
    <li key={id} className="timeline-item">
      <span className="timeline-dot" aria-hidden="true" />
      <Fade bottom distance="20px">
        <article className="education-card card">
          <span className="education-card__icon" aria-hidden="true">
            <FaGraduationCap />
          </span>
          <div className="education-card__body">
            <h3 className="education-card__title">{course}</h3>
            <p className="education-card__school">{institution}</p>
          </div>
          <span className="experience-card__date">
            {startYear} — {endYear}
          </span>
        </article>
      </Fade>
    </li>
  );
}

export default EducationCard;
