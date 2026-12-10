import React from 'react';
import { Link } from 'react-router-dom';

function Contact() {

  function handleSubmit(e) {

    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const mobile = form.get("mobile");
    const subject = form.get("subject");
    const message = form.get("message");

    const whatsappMessage =
      "Hello Famous Chinese Corner 🍜\n\n" +
      "Name: " + name + "\n" +
      "Mobile: " + mobile + "\n" +
      "Subject: " + subject + "\n" +
      "Message: " + message;

    const url =
      "https://wa.me/919173917861?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(url, "_blank", "noopener,noreferrer");

  }

  return (

    <>

      {/* Contact Banner */}

      <section className="page-banner text-center">

        <div className="container">

          <p className="section-subtitle text-warning">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className="display-4 text-white fw-bold">
            Contact Us
          </h1>

          <div className="page-breadcrumb">

            <Link to="/">Home</Link>

            <span className="mx-2">/</span>

            Contact Us

          </div>

        </div>

      </section>


      {/* Contact Section */}

      <section className="contact-section">

        <div className="container">

          <div className="row g-4">


            {/* Contact Information */}

            <div className="col-lg-5">

              <div className="contact-info-card">

                <img
                  src="/Famous-Chinese-Corner.ico"
                  alt="Restaurant Logo"
                  className="contact-logo"
                />

                <h2 className="text-warning fw-bold">
                  Get In Touch
                </h2>

                <p className="contact-description">

                  Famous Chinese Corner 🍜

                  <br />

                  Delicious Food and Authentic Taste.

                </p>

                <hr />


                {/* Call Information */}

                <div className="contact-info-item">

                  <div className="contact-icon">

                    <i className="bi bi-telephone-fill"></i>

                  </div>

                  <div>

                    <h5>Call Us</h5>

                    <a href="tel:+919173917861">
                      +91 9173917861
                    </a>

                  </div>

                </div>


                {/* WhatsApp Information */}

                <div className="contact-info-item">

                  <div className="contact-icon whatsapp-icon">

                    <i className="bi bi-whatsapp"></i>

                  </div>

                  <div>

                    <h5>WhatsApp</h5>

                    <a
                      href="https://wa.me/919173917861"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat for Orders and Enquiries
                    </a>

                  </div>

                </div>

                <hr />


                {/* Special Dishes */}

                <h5 className="text-warning fw-bold mb-4">

                  <i className="bi bi-stars me-2"></i>

                  Our Special Dishes

                </h5>

                <div className="contact-food-list">

                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    Chicken Chilli
                  </p>

                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    Egg Tufani Rice
                  </p>

                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    Kashmiri Rice
                  </p>

                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    Afghani Rice
                  </p
                  >
                  <p>
                    <i className="bi bi-check-circle-fill"></i>
                    White Mari Tikka
                  </p>


                </div>

                <div className="d-grid gap-3 mt-4">

                  <a
                    href="tel:+919173917861"
                    className="btn btn-outline-warning py-3 fw-bold"
                  >
                    <i className="bi bi-telephone-fill me-2"></i>
                    Call Now
                  </a>

                  <a
                    href="https://wa.me/919173917861"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success py-3 fw-bold"
                  >
                    <i className="bi bi-whatsapp me-2"></i>
                    Chat on WhatsApp
                  </a>

                </div>

              </div>

            </div>


            {/* Contact Form */}

            <div className="col-lg-7">

              <div className="contact-form-card">

                <h2 className="fw-bold">
                  Send a Message
                </h2>

                <div className="about-line"></div>

                <p className="text-muted mb-4">
                  Have a question or want to order food?
                  Fill in your details below.
                </p>

                <form onSubmit={handleSubmit}>


                  {/* Full Name */}

                  <div className="mb-4">

                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>

                    <div className="input-group">

                      <span className="input-group-text">

                        <i className="bi bi-person-fill"></i>

                      </span>

                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        placeholder="Enter your full name"
                        required
                      />

                    </div>

                  </div>


                  {/* Mobile Number */}

                  <div className="mb-4">

                    <label htmlFor="mobile" className="form-label">
                      Mobile Number
                    </label>

                    <div className="input-group">

                      <span className="input-group-text">

                        <i className="bi bi-telephone-fill"></i>

                      </span>

                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        className="form-control"
                        placeholder="Enter 10 digit mobile number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        inputMode="numeric"
                        required
                      />

                    </div>

                  </div>


                  {/* Subject */}

                  <div className="mb-4">

                    <label htmlFor="subject" className="form-label">
                      Subject
                    </label>

                    <select
                      id="subject"
                      name="subject"
                      className="form-select"
                      defaultValue=""
                      required
                    >

                      <option value="" disabled>
                        Select your subject
                      </option>

                      <option value="Food Order">
                        Food Order
                      </option>

                      <option value="General Enquiry">
                        General Enquiry
                      </option>

                      <option value="Feedback">
                        Feedback
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  </div>


                  {/* Message */}

                  <div className="mb-4">

                    <label htmlFor="message" className="form-label">
                      Your Message
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      className="form-control"
                      rows="5"
                      placeholder="Write your message here..."
                      required
                    ></textarea>

                  </div>


                  <button
                    type="submit"
                    className="btn contact-submit-btn w-100"
                  >

                    <i className="bi bi-whatsapp me-2"></i>

                    Send via WhatsApp

                  </button>

                  <p className="text-muted text-center small mt-3 mb-0">

                    Review your message in WhatsApp before sending.

                  </p>

                </form>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>

  );

}

export default Contact;