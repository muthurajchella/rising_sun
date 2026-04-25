import React from "react";
import { CONTACT } from "../data/siteData";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero-bg" />
        <div className="contact-hero-content">
          <p className="contact-hero-label">{CONTACT.label}</p>
          <h1 className="contact-hero-title">
            {CONTACT.heading[0]}<br />{CONTACT.heading[1]}
          </h1>
        </div>
      </section>
      <ContactForm />
    </>
  );
}
