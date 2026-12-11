import { useState } from "react";
import { asset, company } from "../data/site.js";
import { IconMail, IconPhone, IconPin } from "./Icon.jsx";

export default function Contact() {
  const [emailPrepared, setEmailPrepared] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const body = [
      `Name: ${name}`,
      `E-Mail: ${email}`,
      ...(phone ? [`Telefon: ${phone}`] : []),
      "",
      "Nachricht:",
      message,
    ].join("\n");
    const subject = `Kontaktanfrage über die Website von ${company.name}`;

    window.location.href =
      `mailto:${company.email}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    setEmailPrepared(true);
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
          <button className="btn btn--primary" type="submit">E-Mail vorbereiten</button>
          {emailPrepared && (
            <p className="contact__status" role="status" aria-live="polite">
              Dein E-Mail-Programm sollte sich mit der vorbereiteten Nachricht
              öffnen. Sende sie dort selbst ab. Falls sich kein Programm öffnet,
              schreibe direkt an <a href={`mailto:${company.email}`}>{company.email}</a>.
            </p>
          )}
          <p className="contact__note">
            Beim Klick wird dein E-Mail-Programm geöffnet. Die Nachricht wird erst
            gesendet, wenn du dort auf „Senden“ klickst. Weitere Hinweise stehen in
            der <a href={asset("datenschutz.html")}>Datenschutzerklärung</a>.
          </p>
        </form>
      </div>
    </section>
  );
}
