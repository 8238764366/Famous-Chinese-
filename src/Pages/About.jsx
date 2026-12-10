import React from 'react';
import { Link } from 'react-router-dom';

function About() {

  return (

    <>

      {/* About Banner */}

      <section className="page-banner text-center">

        <div className="container">

          <p className="section-subtitle text-warning">
            DISCOVER OUR STORY
          </p>

          <h1 className="display-4 text-white fw-bold">
            About Us
          </h1>

          <div className="page-breadcrumb">

            <Link to="/">Home</Link>

            <span className="mx-2">/</span>

            About Us

          </div>

        </div>

      </section>


      {/* About Main Section */}

      <section className="about-section">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="about-image-box">

                <img
                  src="/Shopp.jpeg"
                  alt="Famous Chinese Corner"
                  className="about-image"
                />

                <div className="about-image-label">

                  <i className="bi bi-stars me-2"></i>

                  Taste the Difference

                </div>

              </div>

            </div>


            <div className="col-lg-6">

              <p className="section-subtitle">
                WELCOME TO OUR CORNER
              </p>

              <h2 className="section-heading">

                Famous Chinese Corner 🍜

              </h2>

              <div className="about-line"></div>

              <p className="about-description">

                Welcome to Famous Chinese Corner,
                where delicious food meets authentic taste.

              </p>

              <p className="about-description">

                We serve special Chinese dishes including
                Chicken Chilli, Egg Tufani Rice,
                Kashmiri Rice and White Mari Tikka.

              </p>

              <p className="about-description">

                Our goal is to provide quality food,
                affordable prices and a wonderful
                experience for every customer.

              </p>


              <div className="about-checklist">

                <p>
                  <i className="bi bi-check-circle-fill"></i>
                  Fresh Ingredients
                </p>

                <p>
                  <i className="bi bi-check-circle-fill"></i>
                  Delicious Chinese Food
                </p>

                <p>
                  <i className="bi bi-check-circle-fill"></i>
                  Affordable Prices
                </p>

                <p>
                  <i className="bi bi-check-circle-fill"></i>
                  Quality Food and Service
                </p>

              </div>


              <div className="d-flex flex-wrap gap-3 mt-4">

                <Link
                  to="/#menu"
                  className="btn hero-menu-btn"
                >
                  Explore Menu
                </Link>

                <a
                  href="https://wa.me/919173917861"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn food-order-btn"
                >

                  <i className="bi bi-whatsapp me-2"></i>

                  Order Now

                </a>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Feature Section */}

      <section className="premium-why-section">

        <div className="container">

          <h2 className="text-white text-center fw-bold mb-5">
            What Makes Us Special?
          </h2>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="premium-feature-card">

                <div className="premium-feature-icon">
                  🥗
                </div>

                <h4>Fresh Ingredients</h4>

                <p>
                  Fresh ingredients for delicious food.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="premium-feature-card">

                <div className="premium-feature-icon">
                  🍜
                </div>

                <h4>Delicious Taste</h4>

                <p>
                  Enjoy our flavourful Chinese dishes.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="premium-feature-card">

                <div className="premium-feature-icon">
                  ❤️
                </div>

                <h4>Customer Satisfaction</h4>

                <p>
                  We aim to serve every customer with care.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      <section className="order-banner text-center text-white">

        <div className="container">

          <h2 className="fw-bold">
            Ready to Enjoy Delicious Food?
          </h2>

          <p>
            Contact us and enjoy your favourite dishes.
          </p>

          <Link
            to="/contact"
            className="btn btn-light px-4 py-3 fw-bold"
          >
            Contact Us
          </Link>

        </div>

      </section>

    </>

  );

}

export default About;