import React from "react";
import { ABOUT, LANDING, TESTIMONIALS } from "../data/siteData";
import ContactForm from "./ContactForm";

export default function AboutPage() {
  const d = ABOUT;

  return (
    <>
      {/* Hero — dark bg with glow, label left, heading left, desc right */}
      <section className="about-hero-section" style={{ backgroundImage: 'url(/assets/about-bg.png)' }}>
        <div className="about-hero-overlay" />
        <div className="about-hero-container">
          <div className="about-hero-row">
            <p className="about-hero-label">{d.hero.label}</p>
            <div className="about-hero-right-desc">
              <p>{d.hero.description}</p>
            </div>
          </div>
          <h1 className="about-hero-heading">
            {d.hero.heading[0]}<br />{d.hero.heading[1]}
          </h1>
        </div>
      </section>

      {/* Vision — centered title + single card with glow */}
      <section className="section about-vision-section">
        <h2>Our Vision</h2>
        <p className="section-subtitle">{d.vision.text}</p>
        <div className="about-vision-wrap">
          <div className="about-vision-glow" />
          <div className="about-vision-single-card">
            <span className="about-vision-icon">{d.visionCard.icon}</span>
            <h3>{d.visionCard.title}</h3>
            <p>{d.visionCard.text}</p>
          </div>
        </div>
      </section>

      {/* Approach — staggered 2-col */}
      <section className="section">
        <h2>{d.approach.title}</h2>
        <p className="section-subtitle">{d.approach.subtitle}</p>
        <div className="approach-grid">
          {d.approach.steps.map((step, i) => (
            <div key={i} className={`approach-card${i % 2 !== 0 ? " offset" : ""}`}>
              <span className="approach-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <span className="approach-icon">{step.icon}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Team — use landing page team images */}
      <section className="landing-team">
        <div className="landing-team-container">
          <div className="landing-team-header">
            <p className="landing-team-label">{d.team.label}</p>
            <h2 className="landing-team-title">{d.team.title}</h2>
          </div>
          <div className="landing-team-grid">
            {LANDING.team.members.map((m, i) => (
              <div key={i} className="landing-team-card">
                <div className="landing-team-card-info">
                  <h4>{m.name}</h4>
                  <span className="landing-team-role">{m.role}</span>
                </div>
                <div className="landing-team-card-desc">
                  <p>{m.desc}</p>
                </div>
                <div className="landing-team-card-img">
                  <img src={m.image} alt={m.name} />
                </div>
              </div>
            ))}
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
