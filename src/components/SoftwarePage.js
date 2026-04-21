import React from "react";
import { SOFTWARE } from "../data/siteData";
import ServicePage from "./ServicePage";

export default function SoftwarePage({ onNavigate }) {
  return (
    <ServicePage hero={SOFTWARE.hero} onNavigate={onNavigate}>
      {/* No extra unique content — uses shared solutions/banner/testimonials */}
    </ServicePage>
  );
}
