import React, { useContext, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";
import { FiSearch } from "react-icons/fi";

import "./ProjectPage.css";
import "../../components/Projects/Projects.css";
import SingleProject from "../../components/Projects/SingleProject/SingleProject";
import { ThemeContext } from "../../contexts/ThemeContext";
import { projectsData } from "../../data/projectsData";
import { headerData } from "../../data/headerData";

function ProjectPage() {
  const [search, setSearch] = useState("");
  const { theme } = useContext(ThemeContext);

  const filteredProjects = projectsData.filter((project) => {
    const content = project.projectName + project.projectDesc + project.tags;
    return content.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="projectPage">
      <Helmet>
        <title>{headerData.name} | Projects</title>
      </Helmet>

      <div className="section-container">
        <Link to="/" className="projectPage-back">
          <HiArrowLeft /> Back home
        </Link>

        <header className="projectPage-header">
          <span className="section-eyebrow">Archive</span>
          <h1 className="blurry-name">All projects</h1>
          <label className="projectPage-search">
            <FiSearch aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or technology…"
              aria-label="Search projects"
            />
          </label>
        </header>

        <div className="projects--grid">
          {filteredProjects.map((project) => (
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
        {filteredProjects.length === 0 && (
          <p className="projectPage-empty">No projects match “{search}”.</p>
        )}
      </div>
    </div>
  );
}

export default ProjectPage;
