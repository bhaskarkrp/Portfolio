import React, { useContext } from "react";
import { Link } from "react-router-dom";

import { ThemeContext } from "../../contexts/ThemeContext";
import { projectsData } from "../../data/projectsData";
import { HiArrowRight } from "react-icons/hi";

import "./Projects.css";
import SingleProject from "./SingleProject/SingleProject";
import BlurText from "../Common/BlurText";

function Projects() {
  const { theme } = useContext(ThemeContext);

  if (projectsData.length === 0) return null;

  return (
    <section className="projects section" id="projects">
      <div className="section-container">
        <div className="section-header projects--header">
          <div>
            <span className="section-eyebrow">Selected work</span>
            <BlurText
              text={"Projects"}
              delay={120}
              animateBy="words"
              direction="top"
              className="blurry-name"
            />
          </div>
          {projectsData.length > 6 && (
            <Link to="/projects" className="btn btn-ghost">
              View all <HiArrowRight />
            </Link>
          )}
        </div>
        <div className="projects--grid">
          {projectsData.slice(0, 6).map((project) => (
            <SingleProject
              theme={theme}
              key={project.id}
              id={project.id}
              name={project.projectName}
              desc={project.projectDesc}
              tags={project.tags}
              code={project.code}
              demo={project.demo}
              image={project.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
