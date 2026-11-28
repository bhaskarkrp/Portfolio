import React from "react";
import Fade from "react-reveal/Fade";

import "./SingleService.css";

function SingleService({ id, index = 0, title, description, icon }) {
  return (
    <Fade bottom distance="20px" delay={index * 80}>
      <div key={id} className="single-service card">
        <span className="service-icon">{icon}</span>
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>
    </Fade>
  );
}

export default SingleService;
