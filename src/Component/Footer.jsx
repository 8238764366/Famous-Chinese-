import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {

  return (

    <footer className="custom-footer text-white">

      <div className="container">

        <div className="row g-5">


          {/* Restaurant Information */}

          <div className="col-lg-4 col-md-6">

            <div className="d-flex align-items-center mb-4">

              <img
                src="/Famous-Chinese-Corner.ico"
                alt="Restaurant Logo"
                className="footer-logo me-3"
              />

              <h4 className="text-warning fw-bold mb-0">
                Famous Chinese Corner 🍜
              </h4>

            </div>

            <p className="footer-description">

              Delicious food, authentic taste and
              unforgettable flavours. Enjoy our special
              Chinese dishes with your friends and family.

            </p>


            <div className="d-flex gap-3 mt-4">

              <a
                href="tel:+919173917861"
                className="footer-social"
                aria-label="Call us"
              >

                <i className="bi bi-telephone-fill"></i>

              </a>

              <a
                href="https://wa.me/919173917861"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                aria-label="WhatsApp"
              >

                <i className="bi bi-whatsapp"></i>

              </a>

            </div>

          </div>


          {/* Quick Links */}

          <div className="col-lg-4 col-md-6">

            <h5 className="footer-heading">
              Quick Links
            </h5>

            <div className="footer-links">

              <Link to="/">
                <i className="bi bi-chevron-right"></i>
                Home
              </Link>

              <Link to="/about">
                <i className="bi bi-chevron-right"></i>
                About Us
              </Link>

              <Link to="/#menu">
                <i className="bi bi-chevron-right"></i>
                Our Menu
              </Link>

              <Link to="/contact">
                <i className="bi bi-chevron-right"></i>
                Contact Us
              </Link>

            </div>

          </div>


          {/* Contact Information */}

          <div className="col-lg-4 col-md-6">

            <h5 className="footer-heading">
              Contact Us
            </h5>

            <p className="footer-description">

              <i className="bi bi-telephone-fill text-warning me-2"></i>

              <a href="tel:+919173917861">
                +91 9173917861
              </a>

            </p>

            <p className="footer-description">

              <i className="bi bi-whatsapp text-success me-2"></i>

              <a
                href="https://wa.me/919173917861"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Order
              </a>

            </p>

            <p className="footer-description">
              Famous Chinese Corner 🍜
            </p>


            <a
              href="https://wa.me/919173917861?text=Hello%20I%20want%20to%20order%20food"
              target="_blank"
              rel="noopener noreferrer"
              className="btn footer-order-btn"
            >

              <i className="bi bi-bag-check-fill me-2"></i>

              Order Your Food

            </a>

          </div>

        </div>


        <hr className="mt-5" />


        {/* Copyright */}

        <div className="footer-bottom text-center">

          <p className="mb-2">

            © {new Date().getFullYear()} Famous Chinese Corner.
            All Rights Reserved.

          </p>

          <p className="text-warning mb-0">
            Made with ❤️ for Food Lovers
          </p>

        </div>

      </div>

    </footer>

  );

}

export default Footer;