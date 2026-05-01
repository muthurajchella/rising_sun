import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import SoftwarePage from "./components/SoftwarePage";
import AIPage from "./components/AIPage";
import DigitalPage from "./components/DigitalPage";
import CloudPage from "./components/CloudPage";
import ITPage from "./components/ITPage";
import DesignPage from "./components/DesignPage";
import TransformationPage from "./components/TransformationPage";
import PortfolioPage from "./components/PortfolioPage";
import ContactUsPage from "./components/ContactUsPage";

const ROUTE_MAP = {
  home: "/",
  about: "/about",
  solutions: "/solutions",
  contact: "/contact",
  software: "/services/software",
  ai: "/services/ai",
  digital: "/services/digital",
  cloud: "/services/cloud",
  it: "/services/it",
  design: "/services/design",
  transformation: "/services/transformation",
  portfolio: "/portfolio",
};

function getPageFromPath(pathname) {
  for (const [page, path] of Object.entries(ROUTE_MAP)) {
    if (path === pathname) return page;
  }
  return "home";
}

export default function App() {
  const nav = useNavigate();
  const location = useLocation();
  const [fade, setFade] = useState(true);

  const currentPage = getPageFromPath(location.pathname);

  const navigate = (page) => {
    const path = ROUTE_MAP[page] || "/";
    setFade(false);
    setTimeout(() => {
      nav(path);
      window.scrollTo({ top: 0, behavior: "smooth" });
      setFade(true);
    }, 300);
  };

  useEffect(() => {
    setFade(true);
  }, [location.pathname]);

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className={`page-transition ${fade ? "page-visible" : "page-hidden"}`}>
        <Routes>
          <Route path="/" element={<LandingPage onNavigate={navigate} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/solutions" element={<ContactPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/services/software" element={<SoftwarePage onNavigate={navigate} />} />
          <Route path="/services/ai" element={<AIPage onNavigate={navigate} />} />
          <Route path="/services/digital" element={<DigitalPage onNavigate={navigate} />} />
          <Route path="/services/cloud" element={<CloudPage onNavigate={navigate} />} />
          <Route path="/services/it" element={<ITPage onNavigate={navigate} />} />
          <Route path="/services/design" element={<DesignPage onNavigate={navigate} />} />
          <Route path="/services/transformation" element={<TransformationPage onNavigate={navigate} />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="*" element={<LandingPage onNavigate={navigate} />} />
        </Routes>
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
