import React, { useState, useEffect, useRef } from "react";
import { LANDING } from "../data/siteData";
import ContactForm from "./ContactForm";

function WhyCarousel({ items }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % items.length), 2500);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="why-carousel">
      {items.map((item, i) => {
        let cls = "why-carousel-item";
        if (i === active) cls += " current";
        else if (i === (active - 1 + items.length) % items.length) cls += " prev";
        else if (i === (active + 1) % items.length) cls += " next";
        else cls += " hidden";
        return <div key={i} className={cls}>{item}</div>;
      })}
    </div>
  );
}

function TechCarousel({ tools }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % tools.length), 2000);
    return () => clearInterval(timer);
  }, [tools.length]);

  return (
    <div className="tech-carousel">
      {tools.map((t, i) => {
        const diff = ((i - active + tools.length) % tools.length);
        let cls = "tech-carousel-item";
        if (diff === 0) cls += " tc-center";
        else if (diff === 1) cls += " tc-right";
        else if (diff === tools.length - 1) cls += " tc-left";
        else cls += " tc-hidden";
        return (
          <div key={i} className={cls}>
            <img src={t.image} alt={t.name} />
            <span>{t.name}</span>
          </div>
        );
      })}
    </div>
  );
}

function ScrollReveal({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease'
      }}
    >
      {children}
    </div>
  );
}

export default function LandingPage({ onNavigate }) {
  const d = LANDING;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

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
          <div 
            className="landing-hero-glow-cursor"
            style={{
              left: `${mousePos.x}px`,
              top: `${mousePos.y}px`
            }}
          />
        </div>
        <div className="landing-hero-content">
          <div className="landing-hero-badge">
            <span className="badge-dot"></span>
            <span>Digital Transformation Agency</span>
          </div>
          <h1 className="landing-hero-title" data-text="WE RAISE">WE RAISE</h1>
          <div className="landing-hero-you">
            <span>Y</span>
            <svg className="landing-hero-toggle" viewBox="0 0 180 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="4" width="172" height="76" rx="38" stroke="#c9d1d9" strokeWidth="8"/>
              <circle cx="126" cy="42" r="28" fill="#c9d1d9"/>
            </svg>
            <span>U</span>
          </div>
          <p className="landing-hero-sub">{d.hero.subtitle}</p>
          <div className="landing-hero-cta-group">
            <button className="btn-hero-primary" onClick={() => onNavigate("contact")}>
              <span>Start Your Project</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn-hero-secondary" onClick={() => onNavigate("portfolio")}>
              <span>View Our Work</span>
            </button>
          </div>
        </div>
        <div className="landing-hero-scroll" onClick={() => {
          const next = document.querySelector('.landing-about');
          if (next) next.scrollIntoView({ behavior: 'smooth' });
        }}>
          <span>SCROLL</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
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
          <ScrollReveal>
            <div className="landing-about-label">About Us</div>
            <h2 className="landing-about-heading">
              {d.about.heading.map((line, i) => (
                <React.Fragment key={i}>{line}<br /></React.Fragment>
              ))}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="landing-about-desc">{d.about.description}</p>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <div className="landing-about-stats">
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">30+</div>
                <div className="stat-label">Countries Served</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Projects Delivered</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={600}>
            <div className="landing-about-cta">
              <button className="btn-know-more" onClick={() => onNavigate("about")}>
                <span className="btn-text-default">Know More</span>
                <span className="btn-text-hover">Let's Talk</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SERVICES SECTION ── */}
      <section className="landing-services">
        <ScrollReveal>
          <div className="landing-services-top">
            <div className="section-label">Our Services</div>
            <h2 className="landing-services-title">What We Do</h2>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <div className="landing-services-img">
            <img src="/assets/services-banner.png" alt="Services" />
            <div className="services-img-overlay">
              <div className="services-img-badge">Enterprise Solutions</div>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={400}>
          <div className="landing-services-bottom">
            <h3 className="landing-services-btitle">
              {d.serviceFeature.title[0]}<br />{d.serviceFeature.title[1]}
            </h3>
            <div className="landing-services-bdesc-wrap">
              <p className="landing-services-bdesc">{d.serviceFeature.description}</p>
              <button className="btn-services-explore" onClick={() => onNavigate("services")}>
                Explore Services
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── RECENT PROJECTS ── */}
      <section className="landing-projects" style={{ backgroundImage: 'url(/assets/about-bg.png)' }}>
        <div className="landing-projects-overlay" />
        <ScrollReveal>
          <div className="landing-projects-header">
            <div className="section-label">Portfolio</div>
            <h2 className="landing-projects-title">Recent Projects</h2>
            <p className="landing-projects-subtitle">Transforming ideas into digital excellence</p>
          </div>
        </ScrollReveal>
        <div className="landing-projects-grid">
          {d.recentProjects.projects.map((p, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="lp-card" onClick={() => onNavigate("portfolio")}>
                <div className="lp-card-img">
                  <img src={p.image} alt={p.title} />
                  <div className="lp-card-overlay">
                    <span className="lp-card-view">View Project</span>
                  </div>
                </div>
                <div className="lp-card-info">
                  <div className="lp-card-text">
                    <h4>{p.title}</h4>
                    <p>{p.desc}</p>
                  </div>
                  <div className="lp-card-arrow">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c9d1d9" strokeWidth="1.5">
                      <path d="M7 17L17 7M17 7H9M17 7V15" />
                    </svg>
                  </div>
                </div>
                <span className="lp-card-tag">{p.tag}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={400}>
          <div className="landing-projects-cta text-center">
            <button className="btn-know-more" onClick={() => onNavigate("portfolio")}>
              <span className="btn-text-default">Explore More</span>
              <span className="btn-text-hover">Let's Talk</span>
            </button>
          </div>
        </ScrollReveal>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="landing-why">
        <div className="landing-why-overlay" />
        <div className="landing-why-container">
          <ScrollReveal>
            <div className="landing-why-header">
              <div className="section-label">Why Choose Us</div>
              <h2 className="landing-why-title">{d.whyChoose.title}</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <WhyCarousel items={d.whyChoose.rotatingItems} />
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <p className="landing-why-desc">{d.whyChoose.description}</p>
            <div className="landing-why-features">
              <div className="why-feature-item">
                <div className="why-feature-icon">🌍</div>
                <div className="why-feature-text">
                  <h4>Global Reach</h4>
                  <p>Operating in 30+ countries worldwide</p>
                </div>
              </div>
              <div className="why-feature-item">
                <div className="why-feature-icon">🚀</div>
                <div className="why-feature-text">
                  <h4>Fast Delivery</h4>
                  <p>Agile methodology for rapid deployment</p>
                </div>
              </div>
              <div className="why-feature-item">
                <div className="why-feature-icon">🔒</div>
                <div className="why-feature-text">
                  <h4>Secure Solutions</h4>
                  <p>Enterprise-grade security standards</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={600}>
            <div className="landing-why-cta">
              <button className="btn-know-more" onClick={() => onNavigate("about")}>
                <span className="btn-text-default">Explore More</span>
                <span className="btn-text-hover">Let's Talk</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
      {/* ── TECH ECOSYSTEM ── */}
      <section className="landing-tech">
        <div className="landing-tech-overlay" />
        <div className="landing-tech-container">
          <ScrollReveal>
            <div className="landing-tech-header">
              <div className="section-label">Technology Stack</div>
              <h2 className="landing-tech-title">{d.techEcosystem.title}</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="landing-tech-icons-wrap">
              <img src="/assets/tech-glow.png" alt="" className="landing-tech-glow" />
              <TechCarousel tools={d.techEcosystem.tools} />
              <img src="/assets/tech-line.png" alt="" className="landing-tech-line" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <p className="landing-tech-desc">{d.techEcosystem.description}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="landing-team">
        <div className="landing-team-container">
          <ScrollReveal>
            <div className="landing-team-header">
              <div className="section-label">Our Team</div>
              <h2 className="landing-team-title">{d.team.title}</h2>
              <p className="landing-team-subtitle">Meet the experts driving innovation</p>
            </div>
          </ScrollReveal>
          <div className="landing-team-grid">
            {d.team.members.map((m, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="landing-team-card">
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
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <ContactForm />
    </>
  );
}
