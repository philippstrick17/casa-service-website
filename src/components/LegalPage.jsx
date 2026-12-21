import { asset, company } from "../data/site.js";

const pageContent = {
  impressum: {
    title: "Impressum",
    sections: [
      {
        title: "Angaben zum Anbieter",
        details: [
          "[Vollständigen rechtlichen Namen und Rechtsform ergänzen]",
          "[Inhaber/in oder vertretungsberechtigte Person ergänzen]",
          `${company.street}, ${company.zip} ${company.city}`,
        ],
      },
      {
        title: "Kontakt",
        details: [
          `Telefon: ${company.phoneDisplay}`,
          `E-Mail: ${company.email}`,
        ],
      },
      {
        title: "Register und Umsatzsteuer",
        details: [
          "[Registergericht und Registernummer ergänzen, falls vorhanden]",
          "[Umsatzsteuer-Identifikationsnummer ergänzen, falls vorhanden]",
        ],
      },
      {
        title: "Verantwortlich für den Inhalt",
        details: [
          "[Name und ladungsfähige Anschrift der verantwortlichen Person ergänzen]",
        ],
      },
      {
        title: "Weitere gesetzliche Angaben",
        details: [
          "[Berufsrechtliche Angaben und Verbraucherstreitbeilegung prüfen und ergänzen, sofern zutreffend]",
          "[Haftungs- und Urheberrechtshinweise ergänzen und prüfen]",
        ],
      },
    ],
  },
  datenschutz: {
    title: "Datenschutzerklärung",
    sections: [
      {
        title: "Verantwortliche Stelle",
        details: [
          "[Rechtlichen Namen, Rechtsform und verantwortliche Person ergänzen]",
          `${company.street}, ${company.zip} ${company.city}`,
          `E-Mail: ${company.email}`,
        ],
      },
      {
        title: "Datenschutzbeauftragte/r",
        details: [
          "[Angaben ergänzen, falls eine Datenschutzbeauftragte oder ein Datenschutzbeauftragter bestellt ist]",
        ],
      },
      {
        title: "Hosting und Server-Protokolle",
        details: [
          "[Hosting-Anbieter, Serverstandort, verarbeitete Protokolldaten, Zweck und Speicherdauer ergänzen]",
        ],
      },
      {
        title: "Kontaktaufnahme und Kontaktformular",
        details: [
          "[Verarbeitete Daten, Zweck, Rechtsgrundlage, Empfänger und Speicherdauer ergänzen]",
          "Das Formular erstellt eine vorausgefüllte E-Mail an die angegebene Kontaktadresse. Die Nachricht wird erst versendet, wenn die absendende Person sie im eigenen E-Mail-Programm bestätigt.",
        ],
      },
      {
        title: "Cookies und externe Dienste",
        details: [
          "[Eingesetzte Cookies, lokale Speicherung und optionale Dienste ergänzen]",
          "[Google Fonts werden derzeit extern geladen: Anbieter, Datenübermittlung und Rechtsgrundlage prüfen oder Schriftarten lokal einbinden]",
          "[Einbindung sozialer Netzwerke oder externer Inhalte prüfen]",
        ],
      },
      {
        title: "Rechte betroffener Personen",
        details: [
          "[Informationen zu Betroffenenrechten, Widerruf und Beschwerderecht ergänzen]",
        ],
      },
    ],
  },
};

export default function LegalPage({ type }) {
  const content = pageContent[type];
  const otherType = type === "impressum" ? "datenschutz" : "impressum";
  const otherPage = pageContent[otherType];
  const homeUrl = asset("");

  return (
    <>
      <header className="header">
        <div className="shell header__inner">
          <a className="brand" href={homeUrl} aria-label={`${company.name} – Startseite`}>
            <img
              className="brand__logo"
              src={asset(company.logo)}
              width="108"
              height="82"
              alt={`${company.full} – Logo`}
            />
            <span className="brand__text">
              <span className="brand__name">La Casa</span>
              <span className="brand__sub">Immobilienservice</span>
            </span>
          </a>
          <a className="btn btn--ghost" href={homeUrl}>Zur Startseite</a>
        </div>
      </header>

      <main className="section legal-page">
        <div className="shell">
          <article className="legal-page__content">
            <span className="eyebrow">Rechtliches</span>
            <h1>{content.title}</h1>
            <p className="legal-page__notice">
              Grundgerüst mit offenen Platzhaltern. Vor Veröffentlichung müssen
              die Angaben ergänzt und fachlich geprüft werden.
            </p>
            {content.sections.map((section) => (
              <section className="legal-page__section" key={section.title}>
                <h2>{section.title}</h2>
                <div className="legal-page__details">
                  {section.details.map((detail) => (
                    <p className="legal-page__placeholder" key={detail}>{detail}</p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>

      <footer className="legal-page__footer">
        <div className="shell legal-page__footer-inner">
          <a href={homeUrl}>Startseite</a>
          <a href={asset(`${otherType}.html`)}>{otherPage.title}</a>
        </div>
      </footer>
    </>
  );
}
