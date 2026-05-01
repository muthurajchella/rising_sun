import React, { useState } from "react";
import { FOOTER_DATA } from "../data/siteData";
import TermsDialog from "./TermsDialog";

export default function Footer({ onNavigate }) {
  const [termsOpen, setTermsOpen] = useState(false);

  const navMap = {
    "About Us": "about",
    Services: "software",
    Portfolio: "portfolio",
    Solutions: "solutions",
    "Contact Us": "contact",
  };

  const handleNavClick = (link) => {
    if (link === "Terms & Conditions") {
      setTermsOpen(true);
    } else {
      onNavigate(navMap[link] || "home");
    }
  };

  const handleLegalClick = (label) => {
    if (label === "Legal" || label === "Privacy Policy" || label === "Cookie Policy") {
      setTermsOpen(true);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-col footer-col-brand">
          <div className="footer-brand">
            <img src="/assets/logo.png" alt="" className="footer-logo-img" />
            <span className="footer-logo-text">Rising Sun</span>
          </div>
          <p className="footer-tagline">{FOOTER_DATA.cta}</p>
        </div>

        <div className="footer-col footer-col-hubs">
          <h4 className="footer-col-title">Global Hubs</h4>
          <div className="footer-hub">
            <p className="footer-hub-name">{FOOTER_DATA.hongKong.title}</p>
            <p className="footer-hub-detail">{FOOTER_DATA.hongKong.name}</p>
            <p className="footer-hub-detail">{FOOTER_DATA.hongKong.address}</p>
            <a href={FOOTER_DATA.hongKong.location} target="_blank" rel="noopener noreferrer" className="footer-location-link">
              View Location →
            </a>
          </div>
          <div className="footer-hub">
            <p className="footer-hub-name">{FOOTER_DATA.chennai.title}</p>
            <p className="footer-hub-detail">{FOOTER_DATA.chennai.name}</p>
            <p className="footer-hub-detail">{FOOTER_DATA.chennai.address}</p>
            <a href={FOOTER_DATA.chennai.location} target="_blank" rel="noopener noreferrer" className="footer-location-link">
              View Location →
            </a>
          </div>
        </div>

        <div className="footer-col footer-col-connect">
          <h4 className="footer-col-title">Connect with Us</h4>
          <a href={`mailto:${FOOTER_DATA.email}`} className="footer-email">{FOOTER_DATA.email}</a>
          {FOOTER_DATA.phones.map((phone, i) => (
            <a key={i} href={`tel:${phone.replace(/\s/g, '')}`} className="footer-phone">{phone}</a>
          ))}
          <p className="footer-social-label">Connect with Us</p>
          <div className="footer-socials">
            {FOOTER_DATA.socials.map((s, i) => (
              <span key={i} className="footer-social-icon">{s.icon}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-nav">
        {FOOTER_DATA.links.map((link) => (
          <span key={link} onClick={() => handleNavClick(link)} style={link === "Portfolio" ? { display: "none" } : {}}>
            {link}
          </span>
        ))}
      </div>

      <div className="footer-bottom">
        <span className="footer-copyright">
          © 2026 Rising Sun Globalized Firm <span className="copyright-sep"> · </span>All rights reserved.
        </span>
        <div className="footer-legal">
          {FOOTER_DATA.legal.map((l) => (
            <span key={l} onClick={() => handleLegalClick(l)}>{l}</span>
          ))}
        </div>
      </div>

      <TermsDialog open={termsOpen} onClose={() => setTermsOpen(false)} />
    </footer>
  );
}
