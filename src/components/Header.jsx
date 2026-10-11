import { useState } from "react";
import { company, nav, asset } from "../data/site.js";
import { IconArrow } from "./Icon.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);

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
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Schließen" : "Menü"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="shell mobile-nav" aria-label="Mobile Navigation">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <a href="#kontakt" onClick={() => setOpen(false)}>Kontakt</a>
        </nav>
      )}
    </header>
  );
}
