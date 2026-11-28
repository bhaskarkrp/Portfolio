import React from "react";

import "./Achievement.css";
import { achievementData } from "../../data/achievementData";
import AchievementCard from "./AchievementCard";
import BlurText from "../Common/BlurText";

function Achievement() {
  if (achievementData.achievements.length === 0) return null;

  return (
    <section className="achievement section" id="achievement">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Recognition</span>
          <BlurText
            text={"Achievements"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
          <p className="section-lead">{achievementData.bio}</p>
        </div>
        <div className="achievement-cards">
          {achievementData.achievements.map((achieve) => (
            <AchievementCard
              key={achieve.id}
              id={achieve.id}
              title={achieve.title}
              details={achieve.details}
              date={achieve.date}
              field={achieve.field}
              image={achieve.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievement;
