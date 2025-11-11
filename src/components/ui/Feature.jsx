import React from "react";

const Feature = ({ image, title, para }) => {
  return (
    <div className="feature">
      <figure className="feature__img__wrapper">
        <img src={image} alt="" className="feature__img" />
      </figure>
      <h4 className="feature__title">{title}</h4>
      <p className="feature__para">{para}</p>
    </div>
  );
};

export default Feature;
