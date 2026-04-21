import React from "react";
import { ABOUT, TESTIMONIALS } from "../data/siteData";
import ContactForm from "./ContactForm";

export default function AboutPage() {
  const d = ABOUT;

  return (
    <>
      {/* Hero */}
      <section className="hero-home">
        <div className="hero-home-inner">
          <div className="hero-home-left">
            <p className="hero-label">{d.hero.label}</p>
            <h1>
              {d.hero.heading[0]}
              <br />
              {d.hero.heading[1]}
            </h1>
          </div>
          <div className="hero-home-right">
            <p>{d.hero.description}</p>
          </div>
        </div>
        <div className="hero-glow" />
      </section>

      {/* Vision */}
      <section className="section vision-section">
        <h2>Our Vision</h2>
        <p className="vision-text">{d.vision.text}</p>
        <div className="vision-card">
          <div className="vision-card-icon">{d.visionCard.icon}</div>
          <h3>{d.visionCard.title}</h3>
          <p>{d.visionCard.text}</p>
        </div>
      </section>

      {/* Approach */}
      <section className="section approach-section">
        <h2>{d.approach.title}</h2>
        <p className="section-subtitle">{d.approach.subtitle}</p>
        <div className="approach-grid">
          {d.approach.steps.map((step, i) => (
            <div key={i} className={`approach-card ${i % 2 !== 0 ? "offset" : ""}`}>
              <span className="approach-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <span className="approach-icon">{step.icon}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="section team-section">
        <p className="section-label">{d.team.label}</p>
        <h2>{d.team.title}</h2>
        <div className="team-grid">
          {d.team.members.map((m, i) => (
            <div key={i} className="team-card">
              <div className="team-img-wrap">
                <img src={m.image} alt={m.name} />
              </div>
              <h4>{m.name}</h4>
              <span className="team-role">{m.role}</span>
            </div>
          ))}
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
