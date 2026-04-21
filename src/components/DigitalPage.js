import React from "react";
import { DIGITAL } from "../data/siteData";
import ServicePage from "./ServicePage";

export default function DigitalPage({ onNavigate }) {
  return (
    <ServicePage hero={DIGITAL.hero} onNavigate={onNavigate}>
      <section className="section">
        <div className="approach-grid">
          {DIGITAL.steps.map((step, i) => (
            <div key={i} className={`approach-card ${i % 2 !== 0 ? "offset" : ""}`}>
              <span className="approach-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <span className="approach-icon">{step.icon}</span>
            </div>
          ))}
        </div>
      </section>
    </ServicePage>
  );
}
