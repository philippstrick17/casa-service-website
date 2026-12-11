import {
  certifications,
  audiences,
  expertise,
  processSteps,
  company,
  asset,
  sectionContent,
} from "../data/site.js";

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
            <div className="cert" key={c.title}>
              <span className="cert__badge">{c.title}</span>
              <h3>{c.subtitle}</h3>
              <p>{c.text}</p>
            </div>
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
                />
                <span className="card__index">0{i + 1}</span>
              </div>
              <div className="card__body">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <ul>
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
              <span className="exp__badge">{e.badge}</span>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              <div className="exp__items">
                {e.items.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </div>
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
        <div>
          <span className="eyebrow">{content.eyebrow}</span>
          <div className="about__facts">
            <div className="fact">
              <b>{company.since}</b>
              <span>{content.factLabels.founded}</span>
            </div>
            <div className="fact">
              <b>{company.city}</b>
              <span>{content.factLabels.city}</span>
            </div>
            <div className="fact">
              <b>{expertise.length}</b>
              <span>{content.factLabels.expertise}</span>
            </div>
            <div className="fact">
              <b>{content.countries}</b>
              <span>{content.factLabels.countries}</span>
            </div>
          </div>
        </div>
        <div>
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
            <div className="step" key={s.step}>
              <span className="step__no">{s.step}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
