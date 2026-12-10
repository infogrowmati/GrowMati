import { SimpleForm } from "@/components/Forms";
import { Eyebrow } from "@/components/PageParts";
import { KoalendarInline } from "@/components/KoalendarInline";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/contact-links";

export default function ContactPage() {
  return (
    <>
      <section className="form-page">
        <div className="container contact-layout">
          <div>
            <Eyebrow>We’d love to hear from you</Eyebrow>
            <h1>
              Let’s talk about
              <br />
              <em>what comes next.</em>
            </h1>
            <p>
              Tell us a little about your orchard, your organisation or the
              question you’re working through. We’ll take it from there.
            </p>
            <div className="contact-options" aria-label="Other ways to contact growmati">
              <a href={`mailto:${CONTACT_EMAIL}`}>Email {CONTACT_EMAIL}</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp +91 99035 06624</a>
              <a href="#book-a-call">Book a call</a>
            </div>
          </div>
          <SimpleForm kind="contact" />
        </div>
      </section>
      <section id="book-a-call" className="koalendar-section">
        <div className="container">
          <Eyebrow>Book a meeting</Eyebrow>
          <h2>Find a time to talk.</h2>
          <KoalendarInline />
        </div>
      </section>
    </>
  );
}
