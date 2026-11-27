import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about Blitz, partnerships or press? Send us a note and a founder will reply.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="kv-section kv-center ct-hero">
        <h1>Contact us.</h1>
        <p className="kv-lead">Questions about Blitz, partnerships or press. A founder reads every message.</p>
      </section>

      <section className="kv-section kv-section-last kv-narrow">
        <ContactForm />
      </section>
    </main>
  );
}
