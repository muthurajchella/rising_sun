import React from "react";
import { FOOTER_DATA } from "../data/siteData";

export default function Footer({ onNavigate }) {
  const navMap = {
    "About Us": "about",
    Services: "software",
    Portfolio: "portfolio",
    Solutions: "contact",
    "Contact Us": "contact",
    "Terms & Conditions": "home",
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">
            <img src="/assets/logo.png" alt="" className="logo-icon-img" />
            <span className="logo-text">Rising Sun</span>
          </div>
        </div>
        <div className="footer-cta">
          <h2>{FOOTER_DATA.cta}</h2>
          <a href={`mailto:${FOOTER_DATA.email}`} className="footer-email">
            {FOOTER_DATA.email}
          </a>
          <p>{FOOTER_DATA.ctaDesc}</p>
          <div className="social-icons">
            {FOOTER_DATA.socials.map((icon, i) => (
              <span key={i} className="social-icon">{icon}</span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="footer-address">
        <div className="footer-address-item">
          <h4>{FOOTER_DATA.chennaiOffice.title}:</h4>
          <p className="footer-company-name">{FOOTER_DATA.chennaiOffice.name}</p>
          <p>{FOOTER_DATA.chennaiOffice.address}</p>
          <a href={FOOTER_DATA.chennaiOffice.location} target="_blank" rel="noopener noreferrer" className="footer-location-link">
            View Location →
          </a>
        </div>
        <div className="footer-address-item">
          <h4>{FOOTER_DATA.branch.title}:</h4>
          <p>{FOOTER_DATA.branch.name}</p>
        </div>
      </div>
      
      <div className="footer-nav">
        {FOOTER_DATA.links.map((link) => (
          <span key={link} onClick={() => onNavigate(navMap[link] || "home")}>
            {link}
          </span>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 Rising Sun Globalized Firm. All rights reserved.</span>
        <div className="footer-legal">
          {FOOTER_DATA.legal.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
