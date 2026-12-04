import React, { useRef, useState } from "react";
import Reveal from "../Common/Reveal/Reveal";
import { HiArrowRight, HiChevronDown, HiChevronUp } from "react-icons/hi";
import { GiTrophyCup } from "react-icons/gi";

import "./CaseStudies.css";
import { caseStudiesData } from "../../data/caseStudiesData";
import BlurText from "../Common/BlurText";
import VirtualGridDemo from "./VirtualGridDemo";

function Flow({ steps }) {
  return (
    <ol className="cs-flow" aria-label="Architecture overview">
      {steps.map((step, i) => (
        <li key={step}>
          <span className="cs-flow__node">{step}</span>
          {i < steps.length - 1 && (
            <HiArrowRight className="cs-flow__arrow" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}

function CaseStudy({ study, index }) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef(null);
  const detailsId = `${study.id}-details`;
  const hasDemo = study.demo === "virtual-grid";

  // Collapsing from the bottom of a long write-up: bring the card back into view
  const collapseAndScroll = () => {
    setOpen(false);
    requestAnimationFrame(() =>
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

  return (
    <article className="cs card" id={study.id} ref={cardRef}>
      <header className="cs__header">
        <div className="cs__meta">
          <span className="cs__index">0{index + 1}</span>
          <span>{study.company}</span>
          <span aria-hidden="true">·</span>
          <span>{study.year}</span>
        </div>
        <h3 className="cs__title">{study.title}</h3>
        <p className="cs__tagline">{study.tagline}</p>
      </header>

      <div className="cs__metrics">
        {study.metrics.map((m) => (
          <div key={m.label} className="cs__metric">
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="cs__toggle"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Hide case study" : "Read the case study"}
        {open ? (
          <HiChevronUp aria-hidden="true" />
        ) : (
          <HiChevronDown aria-hidden="true" />
        )}
      </button>

      {open && (
        <div id={detailsId}>
          <div className="cs__body">
            <section>
              <h4>The problem</h4>
              <p>{study.problem}</p>
            </section>
            <section>
              <h4>What I built</h4>
              <ul>
                {study.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>
          </div>

          {study.flow && <Flow steps={study.flow} />}

          {/* {hasDemo && (
            <div className="cs__demo">
              <h4>
                Live demo <span>· the technique, in your browser</span>
              </h4>
              <VirtualGridDemo />
            </div>
          )} */}

          <footer className="cs__footer">
            <ul className="cs__tags">
              {study.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {study.award && (
              <span className="cs__award">
                <GiTrophyCup aria-hidden="true" /> {study.award}
              </span>
            )}
          </footer>

          {study.quote && (
            <blockquote className="cs__quote">
              <p>“{study.quote.text}”</p>
              <cite>{study.quote.author}</cite>
            </blockquote>
          )}

          <button
            type="button"
            className="cs__toggle cs__toggle--bottom"
            aria-controls={detailsId}
            onClick={collapseAndScroll}
          >
            Hide case study <HiChevronUp aria-hidden="true" />
          </button>
        </div>
      )}
    </article>
  );
}

function CaseStudies() {
  return (
    <section className="section case-studies" id="work">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Featured work</span>
          <BlurText
            text={"Things I've built"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
          <p className="section-lead">
            A closer look at three projects: what the problem was, how I
            approached it, and what changed as a result.
          </p>
        </div>

        <div className="cs-list">
          {caseStudiesData.map((study, i) => (
            <Reveal distance="24px" key={study.id}>
              <CaseStudy study={study} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;
