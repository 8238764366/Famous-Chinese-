import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const whatsappUrl = "https://wa.me/919173917861";

const navItems = [
  { to: "/", label: "Home", icon: "bi-house-door" },
  { to: "/about", label: "About", icon: "bi-info-circle" },
  { to: "/menu", label: "Menu", icon: "bi-card-list" },
  { to: "/contact", label: "Contact", icon: "bi-envelope" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky-top text-white">
      <div className="bg-dark border-bottom border-secondary">
        <div className="container d-flex align-items-center justify-content-between gap-3 py-2">
          <a
            href="tel:+919173917861"
            className="text-warning text-decoration-none"
          >
            <i className="bi bi-telephone-fill me-2" aria-hidden="true" />
            +91 9173917861
          </a>

          <small className="d-none d-md-block">
            Fresh Food • Authentic Taste
          </small>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-warning text-decoration-none"
          >
            <i className="bi bi-whatsapp me-2" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>

      <nav
        className="navbar navbar-expand-lg navbar-dark border-bottom border-danger"
        style={{ backgroundColor: "#121212" }}
        aria-label="Main navigation"
      >
        <div className="container py-2">
          <Link
            to="/"
            onClick={closeMenu}
            className="navbar-brand d-flex align-items-center gap-2 text-warning fw-bold"
            style={{ whiteSpace: "normal" }}
          >
            <img
              src={`${process.env.PUBLIC_URL}/Icon.png`}
              alt=""
              width={44}
              height={44}
              className="rounded-circle"
              style={{ objectFit: "contain" }}
            />
            Famous Chinese Corner 🍜
          </Link>

          <button
            type="button"
            className="navbar-toggler"
            aria-controls="restaurant-navbar"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div
            id="restaurant-navbar"
            className={`collapse navbar-collapse${menuOpen ? " show" : ""}`}
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              {navItems.map(({ to, label, icon }) => (
                <li className="nav-item" key={to}>
                  <NavLink
                    to={to}
                    end={to === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active text-warning" : "text-white"}`
                    }
                  >
                    <i className={`bi ${icon} me-2`} aria-hidden="true" />
                    {label}
                  </NavLink>
                </li>
              ))}

              <li className="nav-item mt-2 mt-lg-0">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-danger fw-semibold"
                  onClick={closeMenu}
                >
                  <i className="bi bi-bag-check me-2" aria-hidden="true" />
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