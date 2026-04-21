import React from "react";
import { PORTFOLIO } from "../data/siteData";
import ContactForm from "./ContactForm";

export default function PortfolioPage() {
  const d = PORTFOLIO;

  return (
    <>
      {/* Hero */}
      <section className="hero-service">
        <div className="hero-service-inner">
          <div className="hero-service-left">
            <p className="hero-label">{d.hero.category}</p>
            <h1>{d.hero.title}</h1>
          </div>
        </div>
        <div className="service-hero-img">
          <img src={d.hero.image} alt={d.hero.title} />
        </div>
      </section>

      {/* Summary */}
      <section className="section">
        <h2>Project summary</h2>
        <p className="portfolio-summary">{d.hero.summary}</p>
      </section>

      {/* Projects Grid */}
      <section className="section">
        <h2>Our projects</h2>
        <div className="projects-grid">
          {d.projects.map((p, i) => (
            <div key={i} className="project-card">
              <div className="project-img">
                <img src={p.image} alt={p.title} />
              </div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <span className="project-tag">{p.tag}</span>
            </div>
          ))}
        </div>
      </section>

      <ContactForm />
    </>
  );
}
