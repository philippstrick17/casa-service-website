import { useEffect, useState } from "react";
import { company, nav, asset } from "../data/site.js";
import { IconArrow, IconMail, IconPhone } from "./Icon.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Menü bei Escape schließen und beim Wechsel auf Desktop ausblenden.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 860) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="header">
      <div className="shell header__inner">
        <a className="brand" href="#top" aria-label={`${company.name} – Startseite`}>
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

        <nav className="nav" aria-label="Hauptnavigation">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <a className="btn btn--primary header__cta" href="#kontakt">
          Kontakt <IconArrow />
        </a>

        <button
          type="button"
          className={`nav-toggle${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle__icon nav-toggle__icon--menu" aria-hidden="true">
            <span className="nav-toggle__bars">
              <span />
              <span />
              <span />
            </span>
          </span>
          <span className="nav-toggle__icon nav-toggle__icon--close" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-nav${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-nav__clip">
          <nav className="shell mobile-nav__inner" aria-label="Mobile Navigation">
            <ul className="mobile-nav__links">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                    <IconArrow size={18} />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-nav__footer">
              <a
                className="btn btn--primary"
                href="#kontakt"
                onClick={() => setOpen(false)}
              >
                Kontakt aufnehmen <IconArrow />
              </a>
              <div className="mobile-nav__contact">
                <a href={`tel:${company.phoneHref}`} onClick={() => setOpen(false)}>
                  <IconPhone size={16} /> {company.phoneDisplay}
                </a>
                <a href={`mailto:${company.email}`} onClick={() => setOpen(false)}>
                  <IconMail size={16} /> {company.email}
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
