import { company, certifications, asset } from "../data/site.js";
import { IconArrow, IconCheck } from "./Icon.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="hero__region">{company.region}</p>
          <h1>
            Immobilienservice
            <span className="hero__title-line">für Gebäude, Wasser und Bestand</span>
          </h1>
          <p className="hero__lead">
            La Casa betreut Immobilien in Siegburg und im Rhein-Sieg-Kreis. Wir prüfen
            Trinkwasseranlagen, erstellen Zementestriche und übernehmen Asbestarbeiten
            nach TRGS 519 – mit klarer Bewertung und nachvollziehbarer Dokumentation.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#leistungen">
              Leistungen ansehen <IconArrow />
            </a>
            <a className="btn btn--ghost" href="#kontakt">Kontakt aufnehmen</a>
          </div>

          <dl className="hero__facts">
            <div className="hero__fact">
              <dt>Seit {company.since}</dt>
              <dd>in Siegburg tätig</dd>
            </div>
            <div className="hero__fact">
              <dt>3 Fachgebiete</dt>
              <dd>zertifiziert dokumentiert</dd>
            </div>
            <div className="hero__fact">
              <dt>VDI · TRGS 519</dt>
              <dd>geprüfte Standards</dd>
            </div>
          </dl>
        </div>

        <div className="hero__media">
          <figure className="hero__figure">
            <img
              src={asset(company.heroImage)}
              alt="Wohngebäude mit gepflegter Außenanlage im Rhein-Sieg-Kreis"
              width="940"
              height="500"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
          <div className="hero__proof" aria-label="Zertifizierungen">
            <p className="hero__proof-label">Nachweise</p>
            <ul className="hero__proof-list">
              {certifications.map((c) => (
                <li key={c.title}>
                  <IconCheck size={16} />
                  <span><strong>{c.title}</strong> <span className="hero__proof-sub">{c.subtitle}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
