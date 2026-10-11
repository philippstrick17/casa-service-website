import {
  certifications,
  audiences,
  expertise,
  processSteps,
  company,
  asset,
} from "../data/site.js";

/** Band mit den drei Zertifizierungen. */
export function Certifications() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Nachgewiesene Qualifikation</span>
          <h2>Zertifiziert, wo es darauf ankommt</h2>
          <p>
            Unsere Fachgebiete sind geprüft und dokumentiert – damit Sie sich auf
            die Ausführung verlassen können.
          </p>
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
  return (
    <section className="section section--surface" id="leistungen">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Für wen wir arbeiten</span>
          <h2>Drei Bereiche, ein Anspruch</h2>
          <p>
            Ob privat, verwaltend oder versichernd – wir richten uns nach dem, was
            Ihr Objekt und Ihre Situation verlangen.
          </p>
        </div>
        <div className="cards cards--3">
          {audiences.map((a, i) => (
            <article className="card card--media" key={a.id}>
              <div className="card__media">
                <img
                  src={asset(a.image)}
                  alt={`${a.title}: ${a.points[0]}`}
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
  return (
    <section className="section" id="fachgebiete">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Fachgebiete</span>
          <h2>Wo wir zu Hause sind</h2>
          <p>
            Drei Felder, in denen wir als Fachbetrieb arbeiten – und in denen
            Nachweis, Sorgfalt und Erfahrung zählen.
          </p>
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
  return (
    <section className="section section--surface" id="ueber-uns">
      <div className="shell about">
        <div>
          <span className="eyebrow">Über uns</span>
          <div className="about__facts">
            <div className="fact">
              <b>{company.since}</b>
              <span>gegründet</span>
            </div>
            <div className="fact">
              <b>{company.city}</b>
              <span>Sitz des Betriebs</span>
            </div>
            <div className="fact">
              <b>3</b>
              <span>Fachgebiete</span>
            </div>
            <div className="fact">
              <b>DE · CH</b>
              <span>im Einsatz</span>
            </div>
          </div>
        </div>
        <div>
          <p>
            La Casa ist ein Immobilienservice aus Siegburg. Seit {company.since}
            begleiten wir Eigentümer, Verwalter und Versicherer bei Aufgaben rund
            um Immobilie, Trinkwasser und Gebäude.
          </p>
          <p>
            Was uns auszeichnet, ist die Verbindung aus kaufmännischem Blick und
            handwerklicher Fachkunde: Wir bewerten eine Situation, sagen offen, was
            nötig ist – und führen die Arbeiten fachgerecht aus.
          </p>
          <p>
            Als Fachbetrieb für Trinkwasserhygiene, Zementestriche und
            Asbestarbeiten nach TRGS 519 stehen wir für geprüfte Standards und
            nachvollziehbare Dokumentation.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Der Ablauf in vier Schritten. */
export function Process() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">Zusammenarbeit</span>
          <h2>So läuft es ab</h2>
          <p>Von der ersten Anfrage bis zur fertigen Dokumentation – klar und nachvollziehbar.</p>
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
