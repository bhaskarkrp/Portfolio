import React, { useState } from "react";
import { FaLinkedin } from "react-icons/fa";

import { testimonialsData } from "../../data/testimonialsData";
import { caseStudiesData } from "../../data/caseStudiesData";
import BlurText from "../Common/BlurText";

import "./Testimonials.css";

const INITIAL_COUNT = 4;
const LONG_QUOTE = 260; // characters before "Read more"

// Order: `featured` first, then the rest, then quotes already shown in
// case studies (to avoid repeating them up top unless featured)
const quotedInCaseStudies = new Set(
  caseStudiesData
    .filter((c) => c.quote)
    .map((c) => c.quote.author.split(",")[0].trim())
);
const rank = (t) => (t.featured ? 0 : quotedInCaseStudies.has(t.name) ? 2 : 1);
const ordered = testimonialsData
  .map((t, i) => ({ t, i }))
  .sort((a, b) => rank(a.t) - rank(b.t) || a.i - b.i)
  .map(({ t }) => t);

const initials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function Testimonial({ t }) {
  const [expanded, setExpanded] = useState(false);
  const text = t.text.trim();
  const isLong = text.length > LONG_QUOTE;
  const shown =
    isLong && !expanded ? `${text.slice(0, LONG_QUOTE).trimEnd()}…` : text;

  return (
    <figure className="testimony-card card">
      <blockquote>“{shown}”</blockquote>
      {isLong && (
        <button
          type="button"
          className="testimony-more"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
      <figcaption>
        <span className="testimony-avatar" aria-hidden="true">
          {initials(t.name)}
        </span>
        <span>
          {t.linkedin ? (
            <a
              href={t.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="testimony-name testimony-name--link"
              aria-label={`${t.name} on LinkedIn (opens in a new tab)`}
            >
              {t.name}
              <FaLinkedin aria-hidden="true" />
            </a>
          ) : (
            <span className="testimony-name">{t.name}</span>
          )}
          <span className="testimony-title">{t.title}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Testimonials() {
  const [showAll, setShowAll] = useState(false);

  if (ordered.length === 0) return null;
  const visible = showAll ? ordered : ordered.slice(0, INITIAL_COUNT);

  return (
    <section className="testimonials section" id="testimonials">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Recommendations</span>
          <BlurText
            text={"What people I've worked with say"}
            delay={90}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
        </div>

        <div className="testimonials-grid">
          {visible.map((t) => (
            <Testimonial key={`${t.id}-${t.name}`} t={t} />
          ))}
        </div>

        <div className="testimonials-actions">
          {ordered.length > INITIAL_COUNT && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowAll((s) => !s)}
            >
              {showAll ? "Show fewer" : `Show all ${ordered.length}`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
