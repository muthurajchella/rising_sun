import React from "react";
import { AI } from "../data/siteData";
import ServicePage from "./ServicePage";

export default function AIPage({ onNavigate }) {
  return (
    <ServicePage hero={AI.hero} onNavigate={onNavigate}>
      <section className="section">
        <div className="capability-grid">
          {AI.capabilities.map((c, i) => (
            <div key={i} className="capability-card">
              <span className="capability-icon">{c.icon}</span>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </ServicePage>
  );
}
