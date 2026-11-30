import React, { useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom';

import Header from './Component/Header';
import Footer from './Component/Footer';

import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';

import './App.css';


// Scroll Management

function ScrollToTop() {

  const { pathname, hash } = useLocation();

  useEffect(() => {

    if (hash) {

      const element =
        document.getElementById(hash.substring(1));

      if (element) {
        element.scrollIntoView();
      }

    } else {

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

    }

  }, [pathname, hash]);

  return null;

}


// Main Application

function App() {

  return (

    <BrowserRouter>

      <ScrollToTop />

      <div className="d-flex flex-column min-vh-100">

        <Header />


        <main className="flex-grow-1">

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />

          </Routes>

        </main>


        <Footer />


        {/* Floating Buttons */}

        <div className="floating-buttons">

          <a
            href="tel:+919173917861"
            className="floating-call"
            aria-label="Call Famous Chinese Corner"
            title="Call Now"
          >

            <i className="bi bi-telephone-fill"></i>

          </a>


          <a
            href="https://wa.me/919173917861?text=Hello%20Famous%20Chinese%20Corner"
            target="_blank"
            rel="noopener noreferrer"
            className="floating-whatsapp"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
          >

            <i className="bi bi-whatsapp"></i>

          </a>

        </div>

      </div>

    </BrowserRouter>

  );

}

export default App;