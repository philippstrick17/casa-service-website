import {
  certifications,
  audiences,
  expertise,
  processSteps,
  company,
  asset,
  sectionContent,
} from "../data/site.js";
import { IconCheck } from "./Icon.jsx";

/** Band mit den drei Zertifizierungen. */
export function Certifications() {
  const content = sectionContent.certifications;
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className="certs">
          {certifications.map((c) => (
            <article className="cert" key={c.title}>
              <p className="cert__label">
                <IconCheck size={16} />
                <span>{c.title}</span>
              </p>
              <h3>{c.subtitle}</h3>
              <p className="cert__text">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Drei Karten für die Zielgruppen. */
export function Audiences() {
  const content = sectionContent.audiences;
  return (
    <section className="section section--surface" id="leistungen">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className="cards cards--3">
          {audiences.map((a, i) => (
            <article className="card card--media" key={a.id}>
              <div className="card__media">
                <img
                  src={asset(a.image)}
                  alt={a.imageAlt}
                  width="310"
                  height="255"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="card__body">
                <p className="card__index">0{i + 1}</p>
                <h3>{a.title}</h3>
                <p className="card__text">{a.text}</p>
                <ul className="card__list">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Die fachlichen Schwerpunkte. */
export function Expertise() {
  const content = sectionContent.expertise;
  return (
    <section className="section" id="fachgebiete">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className="expertise">
          {expertise.map((e) => (
            <article className="exp" key={e.id}>
              <p className="exp__badge">{e.badge}</p>
              <h3>{e.title}</h3>
              <p className="exp__text">{e.text}</p>
              <ul className="exp__items">
                {e.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Kurzer Unternehmens-Abschnitt. */
export function About() {
  const content = sectionContent.about;
  return (
    <section className="section section--surface" id="ueber-uns">
      <div className="shell about">
        <div className="about__intro">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 className="about__title">Fachlich prüfen. Sauber umsetzen.</h2>
          <dl className="about__facts">
            <div className="fact">
              <dt>{company.since}</dt>
              <dd>{content.factLabels.founded}</dd>
            </div>
            <div className="fact">
              <dt>{company.city}</dt>
              <dd>{content.factLabels.city}</dd>
            </div>
            <div className="fact">
              <dt>{expertise.length}</dt>
              <dd>{content.factLabels.expertise}</dd>
            </div>
            <div className="fact">
              <dt>{content.countries}</dt>
              <dd>{content.factLabels.countries}</dd>
            </div>
          </dl>
        </div>
        <div className="about__text">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Der Ablauf in vier Schritten. */
export function Process() {
  const content = sectionContent.process;
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className="steps">
          {processSteps.map((s) => (
            <article className="step" key={s.step}>
              <p className="step__no">{s.step}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
