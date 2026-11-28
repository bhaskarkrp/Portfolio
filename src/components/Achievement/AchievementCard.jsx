import React from "react";
import Reveal from "../Common/Reveal/Reveal";
import { AiOutlineCalendar } from "react-icons/ai";
import { HiOutlineOfficeBuilding } from "react-icons/hi";

import "./Achievement.css";

function AchievementCard({ id, title, details, date, field, image }) {
  return (
    <Reveal distance="20px">
      <article key={id} className="achievement-card card">
        {image && (
          <div className="achievement-card__media">
            <img src={image} alt={title} loading="lazy" />
          </div>
        )}
        <div className="achievement-card__content">
          <div className="achievement-card__meta">
            {date && (
              <span>
                <AiOutlineCalendar /> {date}
              </span>
            )}
            {field && (
              <span>
                <HiOutlineOfficeBuilding /> {field}
              </span>
            )}
          </div>
          <h3 className="achievement-card__title">{title}</h3>
          <p className="achievement-card__details">{details}</p>
        </div>
      </article>
    </Reveal>
  );
}

export default AchievementCard;
