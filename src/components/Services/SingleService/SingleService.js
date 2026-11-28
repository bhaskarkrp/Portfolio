import React from "react";
import Fade from "react-reveal/Fade";

import "./SingleService.css";

function SingleService({ id, index = 0, title, icon }) {
  return (
    <Fade bottom distance="20px" delay={index * 80}>
      <div key={id} className="single-service card">
        <span className="service-icon">{icon}</span>
        <h4>{title}</h4>
      </div>
    </Fade>
  );
}

export default SingleService;
