import { company, certifications, asset } from "../data/site.js";
import { IconArrow, IconCheck } from "./Icon.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero__grid">
        <div>
          <span className="hero__region hero__stage hero__stage--1">{company.region}</span>
          <h1 className="hero__stage hero__stage--2">
            Ihre <em>Immobilien-</em>
            <br />Spezialisten
          </h1>
          <p className="hero__lead hero__stage hero__stage--3">
            Rund um Immobilie, Wasser und Gebäude – von der Beratung bis zur
            fachgerechten Ausführung. Als zertifizierter Fachbetrieb übernehmen wir
            Aufgaben, die Sorgfalt, Nachweise und Erfahrung verlangen.
          </p>
          <div className="hero__actions hero__stage hero__stage--4">
            <a className="btn btn--primary" href="#leistungen">
              Leistungen ansehen <IconArrow />
            </a>
            <a className="btn btn--ghost" href="#kontakt">Kontakt aufnehmen</a>
          </div>

          <div className="hero__trust hero__stage hero__stage--5">
            <div>
              <b>Seit {company.since}</b>
              <span>in Siegburg zuhause</span>
            </div>
            <div>
              <b>3</b>
              <span>zertifizierte Fachgebiete</span>
            </div>
            <div>
              <b>VDI · TRGS 519</b>
              <span>geprüfte Standards</span>
            </div>
          </div>
        </div>

        <div className="hero__media">
          <img
            src={asset(company.heroImage)}
            alt="Gebäude mit gepflegter Außenanlage im Rhein-Sieg-Kreis"
            width="940"
            height="500"
            fetchPriority="high"
          />
          <ul className="hero__media-cert" aria-label="Zertifizierungen">
            {certifications.map((c) => (
              <li key={c.title}>
                <IconCheck size={16} />
                <span><strong>{c.title}</strong> {c.subtitle}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
