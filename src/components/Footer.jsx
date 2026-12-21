import { company, nav, asset } from "../data/site.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div className="footer__brand">
            <a className="brand" href="#top" aria-label={`${company.name} – Startseite`}>
              <img
                className="brand__logo"
                src={asset(company.logo)}
                width="108"
                height="82"
                alt={`${company.full} – Logo`}
              />
            </a>
            <p className="footer__text">
              Fachbetrieb für Trinkwasserhygiene, Zementestriche und Asbestarbeiten
              nach TRGS 519 in Siegburg.
            </p>
          </div>

          <div>
            <h4 className="footer__heading">Seite</h4>
            <ul className="footer__list">
              {nav.map((item) => (
                <li key={item.href}><a href={item.href}>{item.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Kontakt</h4>
            <ul className="footer__list">
              <li><a href={`tel:${company.phoneHref}`}>{company.phoneDisplay}</a></li>
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li>
                <a className="social-link" href={company.facebook} target="_blank" rel="noreferrer">
                  <img src={asset("img/icon_facebook.gif")} width="16" height="16" alt="" /> Facebook
                </a>
              </li>
              <li><span className="footer__address">{company.street}, {company.zip} {company.city}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {company.full}</span>
          <span className="footer__legal">
            <a href={asset("impressum.html")}>Impressum</a>
            <span aria-hidden="true">·</span>
            <a href={asset("datenschutz.html")}>Datenschutz</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
