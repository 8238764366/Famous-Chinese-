import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FoodMenu from "../Component/FoodMenu";

const slides = [
  { name: "Chicken Chilli", image: "/Chiken-Chilli.png", price: 120 },
  { name: "Egg Tufani Rice", image: "/Egg-Tufani-Rice.png", price: 200 },
  { name: "Kashmiri Rice", image: "/Kashmiri-Rice.png", price: 170 },
  { name: "White Mari Tikka", image: "/White-Mari-Tikka.png", price: 150 },
  { name: "Red Mari Tikka", image: "/Red-Mari-Tikka.png", price: 150 },
  { name: "Afghani Rice", image: "/Afghani-Rice.jpeg", price: 150 },
];

const features = [
  {
    icon: "🍜",
    title: "Delicious Food",
    description: "Enjoy our special Chinese dishes.",
  },
  {
    icon: "🥗",
    title: "Fresh Ingredients",
    description: "Fresh ingredients and amazing flavours.",
  },
  {
    icon: "⭐",
    title: "Quality Service",
    description: "Great food and service for our customers.",
  },
];

const whatsappUrl = "https://wa.me/919173917861";

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [paused]);

  function nextSlide() {
    setActiveSlide((current) => (current + 1) % slides.length);
  }

  function previousSlide() {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  }

  return (
    <>
      <section className="premium-hero text-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="hero-content">
                <div className="hero-badge">
                  <i className="bi bi-stars me-2" aria-hidden="true" />
                  Fresh Food • Authentic Taste
                </div>

                <p className="hero-welcome">WELCOME TO OUR CORNER</p>

                <h1 className="premium-hero-heading">
                  Famous Chinese <span>Corner 🍜</span>
                </h1>

                <p className="hero-description">
                  Experience delicious Chinese food, fresh ingredients and
                  unforgettable flavours. Enjoy every bite with your friends
                  and family.
                </p>

                <div className="d-flex flex-wrap gap-3 hero-actions">
                  <a href="#menu" className="btn hero-menu-btn">
                    <i className="bi bi-card-list me-2" aria-hidden="true" />
                    Explore Menu
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn hero-order-btn"
                  >
                    <i className="bi bi-whatsapp me-2" aria-hidden="true" />
                    Order Now
                  </a>
                </div>

                <div className="hero-features">
                  {["Fresh Food", "Great Taste", "Quality Service"].map(
                    (feature) => (
                      <span key={feature}>
                        <i
                          className="bi bi-check-circle-fill"
                          aria-hidden="true"
                        />
                        {feature}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="premium-slider">
                <div className="carousel slide">
                  <div className="carousel-inner">
                    {slides.map((food, index) => (
                      <div
                        key={food.name}
                        className={
                          index === activeSlide
                            ? "carousel-item active"
                            : "carousel-item"
                        }
                      >
                        <img
                          src={`${process.env.PUBLIC_URL}${food.image}`}
                          alt={food.name}
                          className="d-block w-100 premium-slider-image"
                        />

                        <div className="slider-caption">
                          <div>
                            <p className="text-warning mb-1">
                              Our Special Dish
                            </p>
                            <h3 className="fw-bold mb-0">{food.name}</h3>
                          </div>
                          <div className="slider-price">₹{food.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="carousel-control-prev"
                    onClick={previousSlide}
                    aria-label="Previous slide"
                  >
                    <span
                      className="carousel-control-prev-icon"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    className="carousel-control-next"
                    onClick={nextSlide}
                    aria-label="Next slide"
                  >
                    <span
                      className="carousel-control-next-icon"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <div className="slider-dots">
                {slides.map((food, index) => (
                  <button
                    key={food.name}
                    type="button"
                    aria-label={`Show ${food.name}`}
                    aria-pressed={activeSlide === index}
                    className={
                      activeSlide === index ? "slider-dot active" : "slider-dot"
                    }
                    onClick={() => setActiveSlide(index)}
                  />
                ))}

                <button
                  type="button"
                  className="slider-pause"
                  onClick={() => setPaused((current) => !current)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                >
                  <i
                    className={paused ? "bi bi-play-fill" : "bi bi-pause-fill"}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FoodMenu />

      <section className="home-about-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src={`${process.env.PUBLIC_URL}/Shopp.jpeg`}
                alt="Famous Chinese Corner Shop"
                className="home-shop-image"
                loading="lazy"
              />
            </div>

            <div className="col-lg-6">
              <p className="section-subtitle">OUR STORY</p>
              <h2 className="section-heading">Taste the Difference</h2>

              <p className="about-description">
                Welcome to Famous Chinese Corner. We serve delicious Chinese
                dishes filled with amazing flavours.
              </p>

              <p className="about-description">
                Our goal is to provide quality food and a wonderful experience
                for every customer.
              </p>

              <Link to="/about" className="btn hero-menu-btn">
                Know More About Us
                <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="premium-why-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="section-subtitle text-warning">
              THE FAMOUS DIFFERENCE
            </p>
            <h2 className="text-white fw-bold">Why Choose Us?</h2>
            <div className="heading-line" />
          </div>

          <div className="row g-4">
            {features.map(({ icon, title, description }) => (
              <div className="col-md-4" key={title}>
                <div className="premium-feature-card">
                  <div className="premium-feature-icon" aria-hidden="true">
                    {icon}
                  </div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="order-banner text-center">
        <div className="container">
          <p className="text-warning fw-bold">
            YOUR FAVOURITE FOOD IS JUST A CALL AWAY
          </p>
          <h2 className="display-5 fw-bold text-white">Hungry? Order Now!</h2>
          <p className="text-white mb-4">
            Enjoy delicious food with your friends and family.
          </p>

          <div className="d-flex justify-content-center flex-wrap gap-3">
            <a
              href="tel:+919173917861"
              className="btn btn-light fw-bold px-4 py-3"
            >
              <i className="bi bi-telephone-fill me-2" aria-hidden="true" />
              Call Now
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success fw-bold px-4 py-3"
            >
              <i className="bi bi-whatsapp me-2" aria-hidden="true" />
              WhatsApp Order
            </a>
          </div>
        </div>
      </section>
    </>
  );
}