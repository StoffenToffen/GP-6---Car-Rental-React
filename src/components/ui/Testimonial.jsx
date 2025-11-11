import { faQuoteRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Testimonial = ({ image, name, location, review }) => {
  return (
    <div className="testimonial">
      <p className="testimonial__review">{review}</p>
      <div className="testimonial__info">
        <figure className="testimonial__info__img__wrapper">
          <img src={image} alt="" className="testimonial__info__img" />
        </figure>
        <div className="testimonial__info__profile">
          <h4 className="testimonial__info__name">{name}</h4>
          <h5 className="testimonial__info__location">{location}</h5>
        </div>
        <FontAwesomeIcon
          icon={faQuoteRight}
          className="testimonial__info__icon"
        />
      </div>
    </div>
  );
};

export default Testimonial;
