import React from "react";
import Fade from "react-reveal/Fade";

import "./Experience.css";

// Turn "● point<br/><br/>● point" into clean list markup
const formatDetails = (html = "") =>
  html
    .split(/<br\s*\/?>\s*<br\s*\/?>/i)
    .map((item) => item.replace(/●/g, "").trim())
    .filter(Boolean);

function ExperienceCard({ id, company, jobtitle, startYear, endYear, details }) {
  const points = formatDetails(details);
  const isCurrent = /present/i.test(endYear);

  return (
    <li key={id} className="timeline-item">
      <span
        className={`timeline-dot ${isCurrent ? "timeline-dot--active" : ""}`}
        aria-hidden="true"
      />
      <Fade bottom distance="20px">
        <article className="experience-card card">
          <header className="experience-card__header">
            <div>
              <h3 className="experience-card__title">{jobtitle}</h3>
              <p className="experience-card__company">{company}</p>
            </div>
            <span
              className={`experience-card__date ${
                isCurrent ? "experience-card__date--current" : ""
              }`}
            >
              {startYear} — {endYear}
            </span>
          </header>
          {points.length > 0 && (
            <ul className="experience-card__points">
              {points.map((point, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: point }} />
              ))}
            </ul>
          )}
        </article>
      </Fade>
    </li>
  );
}

export default ExperienceCard;
