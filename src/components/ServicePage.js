import React, { useState, useEffect } from "react";
import { LANDING, TESTIMONIALS } from "../data/siteData";
import ContactForm from "./ContactForm";

function TestimonialCarousel({ items }) {
  const [active, setActive] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="testimonial-carousel">
      {items.map((item, i) => {
        const diff = ((i - active + items.length) % items.length);
        let cls = "testimonial-carousel-item";
        if (diff === 0) cls += " tc-center";
        else if (diff === 1) cls += " tc-right";
        else if (diff === items.length - 1) cls += " tc-left";
        else cls += " tc-hidden";
        
        return (
          <div key={i} className={cls}>
            <div className="testimonial-header">
              <div className="testimonial-avatar" />
              <div>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </div>
            <span className="quote-open">❝</span>
            <p>{item.text}</p>
            <span className="quote-close">❞</span>
          </div>
        );
      })}
    </div>
  );
}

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
            Let's Talk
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
        <h2>Our Service</h2>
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
        <div className="section-label">Client Success</div>
        <h2>Trusted to Deliver</h2>
        <div className="testimonial-carousel-wrap">
          <TestimonialCarousel items={TESTIMONIALS} />
        </div>
      </section>

      <ContactForm />
    </>
  );
}
