import React, { useContext } from "react";

import "./About.css";
import { ThemeContext } from "../../contexts/ThemeContext";
import { aboutData } from "../../data/aboutData";
import BlurText from "../Common/BlurText";
import { Fade } from "react-reveal";

function About() {
  const { theme } = useContext(ThemeContext);
  return (
    <section className="about section" id="about">
      <div className="section-container about-body">
        <div className="about-description">
          <span className="section-eyebrow">About me</span>
          <BlurText
            text={aboutData.title}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
          <Fade bottom distance="20px">
            <p className="about-lead">{aboutData.description1}</p>
            <p
              className="about-text"
              dangerouslySetInnerHTML={{ __html: aboutData.description2 }}
            />
          </Fade>
        </div>
        <Fade right distance="30px">
          <div className="about-img">
            <img
              src={aboutData.image === 1 ? theme.aboutimg2 : theme.aboutimg1}
              alt=""
            />
          </div>
        </Fade>
      </div>
    </section>
  );
}

export default About;
