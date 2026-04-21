import React, { useState, useRef } from "react";
import { NAV_ITEMS, SERVICE_DROPDOWN } from "../data/siteData";

const SERVICE_IDS = SERVICE_DROPDOWN.map((s) => s.id);

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const closeTimer = useRef(null);

  const isServiceActive = SERVICE_IDS.includes(currentPage);

  const go = (page) => {
    const mapped = page === "it2" ? "it" : page;
    onNavigate(mapped);
    setMobileOpen(false);
    setDropdown(false);
    setMobileServiceOpen(false);
  };

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdown(true);
  };

  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setDropdown(false), 150);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="logo" onClick={() => go("home")} style={{ cursor: "pointer" }}>
          <img src="/assets/logo.png" alt="" className="logo-icon-img" />
          <span className="logo-text">Rising Sun</span>
        </div>

        {/* Desktop Nav */}
        <ul className="nav-links">
          <li
            className={`nav-item ${isServiceActive || dropdown ? "active" : ""}`}
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdown}
          >
            <span onClick={() => go("software")}>services</span>
            <span className="nav-arrow">▾</span>
            {dropdown && (
              <div
                className="dropdown"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                <div className="dropdown-arrow" />
                {SERVICE_DROPDOWN.map((s) => (
                  <div
                    key={s.id}
                    className={`dropdown-item ${currentPage === s.id ? "active" : ""}`}
                    onClick={() => go(s.id)}
                  >
                    {s.label}
                  </div>
                ))}
              </div>
            )}
          </li>
          <li
            className={`nav-item ${currentPage === "about" ? "active" : ""}`}
            onClick={() => go("about")}
          >
            <span>About us</span>
          </li>
          <li
            className={`nav-item ${currentPage === "portfolio" ? "active" : ""}`}
            onClick={() => go("portfolio")}
          >
            <span>Portfolios</span>
          </li>
          <li
            className={`nav-item ${currentPage === "contact" ? "active" : ""}`}
            onClick={() => go("contact")}
          >
            <span>Solutions</span>
          </li>
        </ul>

        {/* CTA */}
        <button className="btn-cta desktop-cta" onClick={() => go("contact")}>
          let's talk
        </button>

        {/* Hamburger */}
        <button
          className={`hamburger ${mobileOpen ? "open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile */}
      <div className={`mobile-overlay ${mobileOpen ? "show" : ""}`} onClick={() => setMobileOpen(false)} />
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <ul className="mobile-nav-links">
          <li className="mobile-nav-item">
            <span className={`mobile-nav-link ${currentPage === "home" ? "active" : ""}`} onClick={() => go("home")}>Home</span>
          </li>
          <li className="mobile-nav-item">
            <span className={`mobile-nav-link ${currentPage === "about" ? "active" : ""}`} onClick={() => go("about")}>About us</span>
          </li>
          <li className="mobile-nav-item">
            <span className="mobile-nav-link" onClick={() => setMobileServiceOpen(!mobileServiceOpen)}>
              services
              <span className={`mobile-arrow ${mobileServiceOpen ? "rotated" : ""}`}>▸</span>
            </span>
            {mobileServiceOpen && (
              <ul className="mobile-sub-menu">
                {SERVICE_DROPDOWN.map((s) => (
                  <li key={s.id} className={currentPage === s.id ? "active" : ""} onClick={() => go(s.id)}>{s.label}</li>
                ))}
              </ul>
            )}
          </li>
          <li className="mobile-nav-item">
            <span className={`mobile-nav-link ${currentPage === "portfolio" ? "active" : ""}`} onClick={() => go("portfolio")}>Portfolios</span>
          </li>
          <li className="mobile-nav-item">
            <span className={`mobile-nav-link ${currentPage === "contact" ? "active" : ""}`} onClick={() => go("contact")}>Contact us</span>
          </li>
        </ul>
        <button className="btn-cta mobile-cta" onClick={() => go("contact")}>let's talk</button>
      </div>
    </nav>
  );
}
