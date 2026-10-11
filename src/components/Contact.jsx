import { useState } from "react";
import { company } from "../data/site.js";
import { IconMail, IconPhone, IconPin } from "./Icon.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Aktuell ohne Backend: Der Versand wird später an einen Dienst angebunden.
  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="section section--surface" id="kontakt">
      <div className="shell contact">
        <div>
          <span className="eyebrow">Kontakt</span>
          <h2>Sprechen wir über Ihr Anliegen</h2>
          <p style={{ color: "var(--ink-soft)", fontSize: "16px", marginTop: "16px", maxWidth: "460px" }}>
            Rufen Sie an oder schreiben Sie uns kurz, worum es geht. Wir melden uns
            zeitnah mit einer Einschätzung zurück.
          </p>

          <ul className="contact__list">
            <li>
              <IconPin />
              <div>
                <b>Adresse</b>
                <span>
                  {company.name} · {company.street}, {company.zip} {company.city}
                </span>
              </div>
            </li>
            <li>
              <IconPhone />
              <div>
                <b>Telefon</b>
                <a href={`tel:${company.phoneHref}`}>{company.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <IconMail />
              <div>
                <b>E-Mail</b>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit} aria-label="Kontaktformular">
          {sent ? (
            <p className="form__ok">
              Vielen Dank für Ihre Nachricht. Wir melden uns in Kürze bei Ihnen.
            </p>
          ) : (
            <>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="email">E-Mail</label>
                <input id="email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="phone">Telefon (optional)</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="message">Ihre Nachricht</label>
                <textarea id="message" name="message" rows={4} required />
              </div>
              <button className="btn btn--primary" type="submit">Nachricht senden</button>
              <p className="contact__note">
                Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Angaben zur
                Beantwortung der Anfrage zu. Details folgen mit der Datenschutzerklärung.
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
