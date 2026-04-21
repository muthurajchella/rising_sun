import React from "react";
import { LANDING, TESTIMONIALS } from "../data/siteData";
import ContactForm from "./ContactForm";

export default function ServicePage({ hero, children, onNavigate }) {
  return (
    <>
      {/* Service Hero */}
      <section className="hero-service">
        <div className="hero-service-inner">
          <div className="hero-service-left">
            <p className="hero-label">{hero.category}</p>
            <h1>{hero.title}</h1>
          </div>
          <div className="hero-service-right">
            <p>{hero.description}</p>
          </div>
        </div>
        <div className="service-hero-img">
          <img src={hero.image} alt={hero.title} />
        </div>
      </section>

      {/* Page-specific content */}
      {children}

      {/* Custom Solutions */}
      <section className="section solutions-list-section">
        <div className="solutions-list-header">
          <div>
            <h2>
              {LANDING.customSolutions.heading[0]}
              <br />
              {LANDING.customSolutions.heading[1]}
            </h2>
          </div>
          <button className="btn-cta small" onClick={() => onNavigate("contact")}>
            let's talk
          </button>
        </div>
        <div className="solutions-list-body">
          <div className="solutions-items">
            {LANDING.customSolutions.items.map((s, i) => (
              <div key={i} className={`solution-item ${s.active ? "active" : ""}`}>
                <span className="sol-num">{s.num}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="solutions-preview">
            <img src={LANDING.customSolutions.preview.image} alt={LANDING.customSolutions.preview.title} />
            <h4>{LANDING.customSolutions.preview.title}</h4>
            <p>{LANDING.customSolutions.preview.desc}</p>
          </div>
        </div>
      </section>

      {/* Service Banner */}
      <section className="section our-service-banner">
        <h2>Our service</h2>
        <div className="service-banner-img">
          <img src={LANDING.serviceBanner.image} alt={LANDING.serviceBanner.title} />
          <div className="service-banner-overlay">
            <h3>{LANDING.serviceBanner.title}</h3>
            <p>{LANDING.serviceBanner.desc}</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <h2>Trusted to Deliver</h2>
        <div className="testimonials-row">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar" />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
              <span className="quote-open">❝</span>
              <p>{t.text}</p>
              <span className="quote-close">❞</span>
            </div>
          ))}
        </div>
      </section>

      <ContactForm />
    </>
  );
}
