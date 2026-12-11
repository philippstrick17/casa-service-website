import { company, nav, asset } from "../data/site.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div>
            <a className="brand" href="#top">
              <img
                className="brand__logo"
                src={asset(company.logo)}
                width="108"
                height="82"
                alt={`${company.full} – Logo`}
              />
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
              <li>
                <a className="social-link" href={company.facebook} target="_blank" rel="noreferrer">
                  <img src={asset("img/icon_facebook.gif")} width="16" height="16" alt="" /> Facebook
                </a>
              </li>
              <li><span style={{ color: "var(--ink-soft)", fontSize: "15px" }}>{company.street}, {company.zip} {company.city}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {company.full} · Alle Rechte vorbehalten.</span>
          <span>
            <a href={asset("impressum.html")}>Impressum</a> ·{" "}
            <a href={asset("datenschutz.html")}>Datenschutz</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
