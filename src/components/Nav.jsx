import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import NavLogo from "../assets/logo.png";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav>
        <div className="nav__container">
          <Link to="/" className="nav__img__wrapper">
            <img src={NavLogo} alt="" className="nav__img" />
          </Link>
          <div className="nav__links">
            <Link to="/" className="nav__link">
              Home
            </Link>
            <Link to="/models" className="nav__link">
              Vehicle Models
            </Link>
            <a href="#" className="nav__link disabled">
              Testimonials
            </a>
            <a href="#" className="nav__link disabled">
              Our Team
            </a>
            <a href="#" className="nav__link disabled">
              Contact
            </a>
          </div>
          <div className="nav__btns">
            <a href="#" className="nav__link disabled">
              Sign In
            </a>
            <button className="nav__btns__register disabled">Register</button>
          </div>
          <button onClick={() => setMenuOpen(true)} className="nav__menu">
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </nav>

      <nav className={`menu ${!!menuOpen && "menu-open"}`}>
        <button onClick={() => setMenuOpen(false)} className="menu__close">
          <FontAwesomeIcon icon={faTimes} />
        </button>
        <div className="menu__links">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="menu__link"
          >
            Home
          </Link>
          <Link
            to="/models"
            onClick={() => setMenuOpen(false)}
            className="menu__link"
          >
            Vehicle Models
          </Link>
          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="menu__link disabled"
          >
            Testimonials
          </a>
          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="menu__link disabled"
          >
            Our Team
          </a>
          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="menu__link disabled"
          >
            Contact
          </a>
        </div>
      </nav>
    </>
  );
};

export default Nav;
