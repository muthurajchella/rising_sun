import React from "react";
import { CONTACT } from "../data/siteData";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <section className="contact-hero">
      <p className="hero-label" style={{ textAlign: "center" }}>{CONTACT.label}</p>
      <h1 style={{ textAlign: "center", marginBottom: 60 }}>
        {CONTACT.heading[0]}
        <br />
        {CONTACT.heading[1]}
      </h1>
      <ContactForm />
    </section>
  );
}
