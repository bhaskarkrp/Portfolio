import React from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import Reveal from "../../Common/Reveal/Reveal";

import placeholder from "../../../assets/png/placeholder.webp";
import "./SingleProject.css";

function SingleProject({ id, name, desc, tags, code, demo, image }) {
  const slug = name.replace(/\s+/g, "-").toLowerCase();

  return (
    <Reveal distance="20px">
      <article key={id} className="singleProject card">
        <a
          className="project--media"
          href={demo || code}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img src={image ? image : placeholder} alt="" loading="lazy" />
        </a>

        <div className="project--body">
          <h3 id={slug} className="project--title">
            {name}
          </h3>
          <p className="project--desc">{desc}</p>

          <ul className="project--tags">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="project--actions">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="project--link project--link-primary"
                aria-label={`${name} live demo`}
              >
                <FiExternalLink /> Live demo
              </a>
            )}
            {code && (
              <a
                href={code}
                target="_blank"
                rel="noreferrer"
                className="project--link"
                aria-label={`${name} source code`}
              >
                <FiGithub /> Code
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default SingleProject;
