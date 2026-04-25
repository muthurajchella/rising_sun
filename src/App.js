import React, { useState, useEffect, useRef } from "react";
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
import PortfolioPage from "./components/PortfolioPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [fade, setFade] = useState(true);
  const mainRef = useRef(null);

  const navigate = (page) => {
    setFade(false);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
      setFade(true);
    }, 300);
  };

  const pages = {
    home: <LandingPage onNavigate={navigate} />,
    about: <AboutPage />,
    contact: <ContactPage />,
    software: <SoftwarePage onNavigate={navigate} />,
    ai: <AIPage onNavigate={navigate} />,
    digital: <DigitalPage onNavigate={navigate} />,
    cloud: <CloudPage onNavigate={navigate} />,
    it: <ITPage onNavigate={navigate} />,
    design: <DesignPage onNavigate={navigate} />,
    portfolio: <PortfolioPage />,
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main ref={mainRef} className={`page-transition ${fade ? "page-visible" : "page-hidden"}`}>
        {pages[currentPage] || <LandingPage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
