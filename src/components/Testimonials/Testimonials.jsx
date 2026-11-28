import React, { useRef } from "react";

import SlickSlider from "react-slick";

// react-slick is CommonJS; under Vite the default export can arrive wrapped
const Slider = SlickSlider.default || SlickSlider;

import { FaQuoteLeft } from "react-icons/fa";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";

import { testimonialsData } from "../../data/testimonialsData";
import { socialsData } from "../../data/socialsData";
import BlurText from "../Common/BlurText";

import "./Testimonials.css";

function Testimonials() {
  const sliderRef = useRef();

  const settings = {
    dots: true,
    adaptiveHeight: true,
    infinite: true,
    speed: 600,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    pauseOnHover: true,
    draggable: true,
    swipeToSlide: true,
    swipe: true,
  };

  if (testimonialsData.length === 0) return null;

  return (
    <section className="testimonials section" id="testimonials">
      <div className="section-container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">Kind words</span>
          <BlurText
            text={"Recommendations"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
        </div>

        <div className="testimonials--slider">
          <Slider {...settings} ref={sliderRef}>
            {testimonialsData.map((test) => (
              <div className="single--testimony" key={test.id}>
                <figure className="testimony-card card">
                  <FaQuoteLeft className="testimony-quote" aria-hidden="true" />
                  <blockquote>{test.text}</blockquote>
                  <figcaption>
                    <img src={test.image} alt="" />
                    <div>
                      <a
                        href={socialsData.linkedInReccomend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="testimony-name"
                      >
                        {test.name}
                      </a>
                      <span className="testimony-title">{test.title}</span>
                    </div>
                  </figcaption>
                </figure>
              </div>
            ))}
          </Slider>

          <div className="testimonials--controls">
            <button
              onClick={() => sliderRef.current.slickPrev()}
              aria-label="Previous recommendation"
            >
              <HiArrowLeft />
            </button>
            <button
              onClick={() => sliderRef.current.slickNext()}
              aria-label="Next recommendation"
            >
              <HiArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
