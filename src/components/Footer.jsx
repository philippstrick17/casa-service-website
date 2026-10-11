import { company, nav } from "../data/site.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div>
            <a className="brand" href="#top">
              <span className="brand__mark" aria-hidden="true">LC</span>
              <span className="brand__text">
                <span className="brand__name">{company.name}</span>
                <span className="brand__sub">Immobilienservice</span>
              </span>
            </a>
            <p style={{ color: "var(--ink-soft)", fontSize: "15px", marginTop: "18px", maxWidth: "320px" }}>
              Zertifizierter Fachbetrieb für Trinkwasserhygiene, Zementestriche und
              Asbestarbeiten nach TRGS 519.
            </p>
          </div>

          <div>
            <h4>Seite</h4>
            <ul>
              {nav.map((item) => (
                <li key={item.href}><a href={item.href}>{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Kontakt</h4>
            <ul>
              <li><a href={`tel:${company.phoneHref}`}>{company.phoneDisplay}</a></li>
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><a href={company.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
              <li><span style={{ color: "var(--ink-soft)", fontSize: "15px" }}>{company.street}, {company.zip} {company.city}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {company.full} · Alle Rechte vorbehalten.</span>
          <span>
            <a href="#impressum">Impressum</a> · <a href="#datenschutz">Datenschutz</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
