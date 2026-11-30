import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Header() {

  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (

    <header className="custom-header sticky-top">

      {/* Top Contact Bar */}

      <div className="top-bar">

        <div className="container d-flex justify-content-between align-items-center">

          <a href="tel:+919173917861">
            <i className="bi bi-telephone-fill me-2"></i>
            +91 9173917861
          </a>

          <span className="d-none d-md-block">
            Fresh Food • Authentic Taste
          </span>

          <a
            href="https://wa.me/919173917861"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-whatsapp me-2"></i>
            WhatsApp
          </a>

        </div>

      </div>


      {/* Main Navbar */}

      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">

        <div className="container">

          <Link
            to="/"
            className="navbar-brand d-flex align-items-center"
            onClick={closeMenu}
          >

            <img
              src="/Famous-Chinese-Corner.ico"
              alt="Restaurant Logo"
              className="header-logo me-3"
            />

            <div>

              <div className="brand-name">
                Famous Chinese Corner 🍜
              </div>

              <div className="brand-tagline">
                Delicious Chinese Food
              </div>

            </div>

          </Link>


          {/* Mobile Menu Button */}

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            aria-controls="navbarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>


          <div
            id="navbarMenu"
            className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          >

            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

              <li className="nav-item">

                <NavLink
                  to="/"
                  className="nav-link"
                  onClick={closeMenu}
                  end
                >
                  <i className="bi bi-house-door me-1"></i>
                  Home
                </NavLink>

              </li>

              <li className="nav-item">

                <NavLink
                  to="/about"
                  className="nav-link"
                  onClick={closeMenu}
                >
                  <i className="bi bi-info-circle me-1"></i>
                  About
                </NavLink>

              </li>

              <li className="nav-item">

                <Link
                  to="/#menu"
                  className="nav-link"
                  onClick={closeMenu}
                >
                  <i className="bi bi-card-list me-1"></i>
                  Menu
                </Link>

              </li>

              <li className="nav-item">

                <NavLink
                  to="/contact"
                  className="nav-link"
                  onClick={closeMenu}
                >
                  <i className="bi bi-envelope me-1"></i>
                  Contact
                </NavLink>

              </li>

              <li className="nav-item">

                <a
                  href="https://wa.me/919173917861?text=Hello%20I%20want%20to%20order%20food"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn header-order-btn"
                >
                  <i className="bi bi-bag-check-fill me-2"></i>
                  Order Now
                </a>

              </li>

            </ul>

          </div>

        </div>

      </nav>

    </header>

  );
}

export default Header;