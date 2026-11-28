import React, { useState } from "react";
import { HiChevronDown } from "react-icons/hi";
import Reveal from "../Common/Reveal/Reveal";

import "./Experience.css";

// Turn "● point<br/><br/>● point" into clean list markup
const formatDetails = (html = "") =>
  html
    .split(/<br\s*\/?>\s*<br\s*\/?>/i)
    .map((item) => item.replace(/●/g, "").trim())
    .filter(Boolean);

function ExperienceCard({ id, company, jobtitle, summary, startYear, endYear, details }) {
  const points = formatDetails(details);
  const [open, setOpen] = useState(false);
  const detailsId = `exp-details-${id}`;
  const isCurrent = /present/i.test(endYear);

  return (
    <li key={id} className="timeline-item">
      <span
        className={`timeline-dot ${isCurrent ? "timeline-dot--active" : ""}`}
        aria-hidden="true"
      />
      <Reveal distance="20px">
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
          {summary && <p className="experience-card__summary">{summary}</p>}
          {points.length > 0 && (
            <>
              <button
                type="button"
                className="experience-card__toggle"
                aria-expanded={open}
                aria-controls={detailsId}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? "Hide details" : `Show ${points.length} highlights`}
                <HiChevronDown className={open ? "is-open" : ""} aria-hidden="true" />
              </button>
              {open && (
                <ul id={detailsId} className="experience-card__points">
                  {points.map((point, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: point }} />
                  ))}
                </ul>
              )}
            </>
          )}
        </article>
      </Reveal>
    </li>
  );
}

export default ExperienceCard;
