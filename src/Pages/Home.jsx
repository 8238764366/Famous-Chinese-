import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {

  const foods = [
    {
      id: 1,
      name: "Chicken Chilli",
      image: "/Chiken-Chilli.png",
      price: 120,
      description: "Spicy chicken with delicious Chinese flavours."
    },
    {
      id: 2,
      name: "Egg Tufani Rice",
      image: "/Egg-Tufani-Rice.png",
      price: 200,
      description: "Delicious egg rice with our special flavours."
    },
    {
      id: 3,
      name: "Kashmiri Rice",
      image: "/Kashmiri-Rice.png",
      price: 170,
      description: "A flavourful rice dish for food lovers."
    },
    {
      id: 4,
      name: "White Mari Tikka",
      image: "/White-Mari-Tikka.png",
      price: 150,
      description: "Enjoy our delicious and flavourful special tikka."
    }
  ];


  // Image Slider

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const totalSlides = foods.length;

  useEffect(() => {

    if (paused) return;

    const timer = setInterval(() => {

      setActiveSlide(
        previous => (previous + 1) % totalSlides
      );

    }, 3000);

    return () => clearInterval(timer);

  }, [totalSlides, paused]);


  // Next Image

  function nextSlide() {

    setActiveSlide(
      previous => (previous + 1) % totalSlides
    );

  }


  // Previous Image

  function previousSlide() {

    setActiveSlide(
      previous =>
        (previous - 1 + totalSlides) % totalSlides
    );

  }


  // Food Quantity

  const [quantities, setQuantities] = useState({
    1: 1,
    2: 1,
    3: 1,
    4: 1
  });


  function changeQuantity(id, value) {

    setQuantities(previous => ({
      ...previous,
      [id]: Math.max(1, previous[id] + value)
    }));

  }


  // WhatsApp Order

  function orderFood(food) {

    const quantity = quantities[food.id];
    const total = food.price * quantity;

    const message =
      "Hello Famous Chinese Corner 🍜\n\n" +
      "I want to order food.\n\n" +
      "Food: " + food.name + "\n" +
      "Price: ₹" + food.price + "\n" +
      "Quantity: " + quantity + "\n" +
      "Total: ₹" + total + "\n\n" +
      "Please confirm my order.";

    const url =
      "https://wa.me/919173917861?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");

  }


  return (

    <>

      {/* Hero Section */}

      <section className="premium-hero text-white">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <div className="hero-content">

                <div className="hero-badge">

                  <i className="bi bi-stars me-2"></i>

                  Fresh Food • Authentic Taste

                </div>

                <p className="hero-welcome">
                  WELCOME TO OUR CORNER
                </p>

                <h1 className="premium-hero-heading">

                  Famous Chinese

                  <span>Corner 🍜</span>

                </h1>

                <p className="hero-description">

                  Experience delicious Chinese food,
                  fresh ingredients and unforgettable flavours.
                  Enjoy every bite with your friends and family.

                </p>

                <div className="d-flex flex-wrap gap-3 hero-actions">

                  <a href="#menu" className="btn hero-menu-btn">

                    <i className="bi bi-card-list me-2"></i>

                    Explore Menu

                  </a>

                  <a
                    href="https://wa.me/919173917861"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn hero-order-btn"
                  >

                    <i className="bi bi-whatsapp me-2"></i>

                    Order Now

                  </a>

                </div>


                <div className="hero-features">

                  <span>
                    <i className="bi bi-check-circle-fill"></i>
                    Fresh Food
                  </span>

                  <span>
                    <i className="bi bi-check-circle-fill"></i>
                    Great Taste
                  </span>

                  <span>
                    <i className="bi bi-check-circle-fill"></i>
                    Quality Service
                  </span>

                </div>

              </div>

            </div>


            {/* Image Slider */}

            <div className="col-lg-6">

              <div className="premium-slider">

                <div className="carousel slide">

                  <div className="carousel-inner">

                    {foods.map((food, index) => (

                      <div
                        key={food.id}
                        className={
                          index === activeSlide
                            ? "carousel-item active"
                            : "carousel-item"
                        }
                      >

                        <img
                          src={food.image}
                          alt={food.name}
                          className="d-block w-100 premium-slider-image"
                        />

                        <div className="slider-caption">

                          <div>

                            <p className="text-warning mb-1">
                              Our Special Dish
                            </p>

                            <h3 className="fw-bold mb-0">
                              {food.name}
                            </h3>

                          </div>

                          <div className="slider-price">
                            ₹{food.price}
                          </div>

                        </div>

                      </div>

                    ))}

                  </div>


                  {/* Previous Slide */}

                  <button
                    className="carousel-control-prev"
                    onClick={previousSlide}
                    type="button"
                    aria-label="Previous slide"
                  >
                    <span className="carousel-control-prev-icon"></span>
                  </button>


                  {/* Next Slide */}

                  <button
                    className="carousel-control-next"
                    onClick={nextSlide}
                    type="button"
                    aria-label="Next slide"
                  >
                    <span className="carousel-control-next-icon"></span>
                  </button>

                </div>

              </div>


              {/* Slider Dots */}

              <div className="slider-dots">

                {foods.map((food, index) => (

                  <button
                    key={food.id}
                    type="button"
                    aria-label={"Show " + food.name}
                    aria-pressed={activeSlide === index}
                    className={
                      activeSlide === index
                        ? "slider-dot active"
                        : "slider-dot"
                    }
                    onClick={() => setActiveSlide(index)}
                  />

                ))}

                <button
                  className="slider-pause"
                  onClick={() => setPaused(!paused)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                >
                  <i className={paused ? "bi bi-play-fill" : "bi bi-pause-fill"}></i>
                </button>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Food Menu Section */}

      <section id="menu" className="premium-menu">

        <div className="container">

          <div className="text-center mb-5">

            <p className="section-subtitle">
              EXPLORE OUR FLAVOURS
            </p>

            <h2 className="section-heading">
              Our Special Menu 🍜
            </h2>

            <div className="heading-line"></div>

            <p className="text-muted">
              Delicious food at affordable prices.
            </p>

          </div>


          <div className="row g-4">

            {foods.map(food => (

              <div
                className="col-12 col-sm-6 col-lg-3 d-flex"
                key={food.id}
              >

                <div className="card premium-food-card w-100">

                  <div className="food-image-box">

                    <img
                      src={food.image}
                      alt={food.name}
                      className="premium-food-image"
                      loading="lazy"
                    />

                    <div className="food-price-tag">
                      ₹{food.price}
                    </div>

                  </div>

                  <div className="card-body d-flex flex-column">

                    <h4 className="food-name">
                      {food.name}
                    </h4>

                    <p className="food-description">
                      {food.description}
                    </p>


                    {/* Quantity Selection */}

                    <div className="quantity-box">

                      <button
                        type="button"
                        onClick={() => changeQuantity(food.id, -1)}
                        aria-label={"Decrease " + food.name + " quantity"}
                        disabled={quantities[food.id] === 1}
                      >
                        −
                      </button>

                      <span>
                        {quantities[food.id]}
                      </span>

                      <button
                        type="button"
                        onClick={() => changeQuantity(food.id, 1)}
                        aria-label={"Increase " + food.name + " quantity"}
                      >
                        +
                      </button>

                    </div>


                    <p className="food-total">

                      Total: ₹{food.price * quantities[food.id]}

                    </p>


                    <button
                      className="btn food-order-btn w-100 mt-auto"
                      onClick={() => orderFood(food)}
                    >

                      <i className="bi bi-whatsapp me-2"></i>

                      Order Now

                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* About Preview Section */}

      <section className="home-about-section">

        <div className="container">

          <div className="row align-items-center g-5">

            <div className="col-lg-6">

              <img
                src="/Shopp.jpeg"
                alt="Famous Chinese Corner Shop"
                className="home-shop-image"
                loading="lazy"
              />

            </div>

            <div className="col-lg-6">

              <p className="section-subtitle">
                OUR STORY
              </p>

              <h2 className="section-heading">
                Taste the Difference
              </h2>

              <p className="about-description">

                Welcome to Famous Chinese Corner.
                We serve delicious Chinese dishes
                filled with amazing flavours.

              </p>

              <p className="about-description">

                Our goal is to provide quality food
                and a wonderful experience for every customer.

              </p>

              <Link to="/about" className="btn hero-menu-btn">

                Know More About Us

                <i className="bi bi-arrow-right ms-2"></i>

              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* Why Choose Us */}

      <section className="premium-why-section">

        <div className="container">

          <div className="text-center mb-5">

            <p className="section-subtitle text-warning">
              THE FAMOUS DIFFERENCE
            </p>

            <h2 className="text-white fw-bold">
              Why Choose Us?
            </h2>

            <div className="heading-line"></div>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="premium-feature-card">

                <div className="premium-feature-icon">
                  🍜
                </div>

                <h4>Delicious Food</h4>

                <p>
                  Enjoy our special Chinese dishes.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="premium-feature-card">

                <div className="premium-feature-icon">
                  🥗
                </div>

                <h4>Fresh Ingredients</h4>

                <p>
                  Fresh ingredients and amazing flavours.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="premium-feature-card">

                <div className="premium-feature-icon">
                  ⭐
                </div>

                <h4>Quality Service</h4>

                <p>
                  Great food and service for our customers.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Order Banner */}

      <section className="order-banner text-center">

        <div className="container">

          <p className="text-warning fw-bold">
            YOUR FAVOURITE FOOD IS JUST A CALL AWAY
          </p>

          <h2 className="display-5 fw-bold text-white">
            Hungry? Order Now!
          </h2>

          <p className="text-white mb-4">
            Enjoy delicious food with your friends and family.
          </p>

          <div className="d-flex justify-content-center flex-wrap gap-3">

            <a
              href="tel:+919173917861"
              className="btn btn-light fw-bold px-4 py-3"
            >
              <i className="bi bi-telephone-fill me-2"></i>
              Call Now
            </a>

            <a
              href="https://wa.me/919173917861"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success fw-bold px-4 py-3"
            >
              <i className="bi bi-whatsapp me-2"></i>
              WhatsApp Order
            </a>

          </div>

        </div>

      </section>

    </>

  );

}

export default Home;