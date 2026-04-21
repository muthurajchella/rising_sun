import React from "react";
import { LANDING } from "../data/siteData";
import ContactForm from "./ContactForm";

export default function LandingPage({ onNavigate }) {
  const d = LANDING;

  return (
    <>
      {/* ── HERO BANNER ── */}
      <section className="landing-hero">
        <div className="landing-hero-bg">
          <video
            className="landing-hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster={d.hero.bgImage}
          >
            <source src={d.hero.bgVideo} type="video/mp4" />
          </video>
          <div className="landing-hero-overlay" />
        </div>
        <div className="landing-hero-content">
          <h1 className="landing-hero-title">WE RAISE</h1>
          <div className="landing-hero-you">
            <span>Y</span>
            <svg className="landing-hero-toggle" viewBox="0 0 180 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="4" width="172" height="76" rx="38" stroke="white" strokeWidth="8"/>
              <circle cx="126" cy="42" r="28" fill="white"/>
            </svg>
            <span>U</span>
          </div>
          <p className="landing-hero-sub">{d.hero.subtitle}</p>
        </div>
        <div className="landing-hero-scroll" onClick={() => {
          const next = document.querySelector('.landing-about');
          if (next) next.scrollIntoView({ behavior: 'smooth' });
        }}>
          SCROLL
        </div>
        <div className="landing-marquee">
          <div className="landing-marquee-track">
            <span>{d.hero.marquee}</span>
            <span>{d.hero.marquee}</span>
          </div>
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section className="landing-about" style={{ backgroundImage: 'url(/assets/about-bg.png)' }}>
        <div className="landing-about-overlay" />
        <div className="landing-about-container">
          <div className="landing-about-row">
            <p className="landing-about-label">1.{d.about.label}</p>
            <h2 className="landing-about-heading">
              {d.about.heading.map((line, i) => (
                <React.Fragment key={i}>{line}<br /></React.Fragment>
              ))}
            </h2>
          </div>
          <p className="landing-about-desc">{d.about.description}</p>
          <div className="landing-about-cta">
            <button className="btn-know-more" onClick={() => onNavigate("about")}>
              Know more
            </button>
          </div>
        </div>
      </section>

      {/* ── SERVICES SECTION ── */}
      <section className="landing-services">
        <div className="landing-services-top">
          <p className="landing-services-label">2.Services</p>
          <h2 className="landing-services-title">What we do</h2>
        </div>
        <div className="landing-services-img">
          <img src="/assets/services-banner.png" alt="Services" />
        </div>
        <div className="landing-services-bottom">
          <h3 className="landing-services-btitle">
            {d.serviceFeature.title[0]}<br />{d.serviceFeature.title[1]}
          </h3>
          <p className="landing-services-bdesc">{d.serviceFeature.description}</p>
        </div>
      </section>

      {/* ── RECENT PROJECTS ── */}
      <section className="section landing-projects">
        <p className="section-label-left">{d.recentProjects.label}</p>
        <h2>{d.recentProjects.title}</h2>
        <div className="landing-projects-grid">
          {d.recentProjects.projects.map((p, i) => (
            <div key={i} className="project-card" onClick={() => onNavigate("portfolio")}>
              <div className="project-img">
                <img src={p.image} alt={p.title} />
              </div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <span className="project-tag">{p.tag}</span>
            </div>
          ))}
        </div>
        <div className="landing-projects-cta">
          <button className="btn-explore" onClick={() => onNavigate("portfolio")}>
            Explore more
          </button>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section landing-why">
        <div className="landing-why-inner">
          <div className="landing-why-left">
            <p className="section-label-left">{d.whyChoose.label}</p>
            <h2>{d.whyChoose.title}</h2>
            <h3 className="landing-why-subtitle">{d.whyChoose.subtitle}</h3>
            <div className="landing-why-points">
              {d.whyChoose.points.map((p, i) => (
                <span key={i} className="landing-why-point">{p}</span>
              ))}
            </div>
            <button className="btn-explore" onClick={() => onNavigate("about")}>
              Explore more
            </button>
          </div>
          <div className="landing-why-right">
            <p>{d.whyChoose.description}</p>
          </div>
        </div>
      </section>

      {/* ── TECH ECOSYSTEM ── */}
      <section className="section landing-tech">
        <p className="section-label-left">{d.techEcosystem.label}</p>
        <h2>{d.techEcosystem.title}</h2>
        <div className="landing-tech-icons">
          {d.techEcosystem.tools.map((t, i) => (
            <div
              key={i}
              className="landing-tech-icon"
              style={{ background: t.color }}
            >
              {t.name}
            </div>
          ))}
        </div>
        <p className="landing-tech-desc">{d.techEcosystem.description}</p>
      </section>

      {/* ── TEAM ── */}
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

      {/* ── CONTACT FORM ── */}
      <ContactForm />
    </>
  );
}
