/**
 * Zentrale Inhalts- und Firmendaten.
 * Alle Angaben stammen von der bisherigen Website www.casa-service.de.
 */

/**
 * Baut einen Pfad zu einer Datei in /public, der auch unter GitHub Pages
 * (Unterordner) funktioniert.
 */
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const company = {
  name: "La Casa",
  full: "La Casa Immobilienservice",
  claim: "Ihre Immobilien-Spezialisten",
  since: 2013,
  street: "Am Grafenkreuz 25 a",
  zip: "53721",
  city: "Siegburg",
  country: "Deutschland",
  phoneDisplay: "+49 (0)2241 / 120 2 668",
  phoneHref: "+4922411202668",
  email: "info@casa-service.de",
  emailObfuscated: "info(at)casa-service.de",
  website: "www.casa-service.de",
  facebook: "https://www.facebook.com/LaCasa.Immobilienservice",
  logo: "img/logo.png",
  heroImage: "img/homepage/Start_001.jpg",
  region: "Siegburg · Rhein-Sieg-Kreis",
  languages: ["Deutsch"],
  countries: ["Deutschland", "Schweiz"],
};

export const certifications = [
  {
    title: "VDI-zertifiziert",
    subtitle: "Trinkwasserhygiene",
    text: "Zertifizierter Fachbetrieb für Trinkwasserhygiene nach den Vorgaben des VDI.",
  },
  {
    title: "Zementestriche",
    subtitle: "Fachbetrieb",
    text: "Fachbetrieb für die Gestaltung und Herstellung von Zementestrichen.",
  },
  {
    title: "TRGS 519",
    subtitle: "Asbest",
    text: "Zertifizierter Fachbetrieb zur Bewertung, Sanierung und zum Umgang von Asbeststoffen gemäß TRGS 519.",
  },
];

export const audiences = [
  {
    id: "privatkunden",
    title: "Privatkunden",
    image: "img/homepage/privatkunden_startseite.jpg",
    imageAlt: "Privatkunden: Beratung rund um die eigene Immobilie",
    text: "Für Eigentümer, Vermieter und Selbstnutzer, die ihre Immobilie fachgerecht betreuen, prüfen oder sanieren lassen wollen.",
    points: [
      "Beratung rund um die eigene Immobilie",
      "Prüfung und Bewertung vor Ort",
      "Ausführung mit Nachweis und Dokumentation",
    ],
  },
  {
    id: "immobilienwirtschaft",
    title: "Immobilienwirtschaft",
    image: "img/homepage/immobilienwirtschaft_startseite.jpg",
    imageAlt: "Immobilienwirtschaft: Betreuung von Beständen und Objekten",
    text: "Für Verwalter, Investoren und Bestandshalter, die verlässliche Dienstleistungen und belastbare Unterlagen benötigen.",
    points: [
      "Betreuung von Beständen und Objekten",
      "Nachvollziehbare Nachweise",
      "Feste Ansprechpartner",
    ],
  },
  {
    id: "versicherungswirtschaft",
    title: "Versicherungswirtschaft",
    image: "img/homepage/versicherungswirtschaft_startseite.jpg",
    imageAlt: "Versicherungswirtschaft: Bewertung und Einschätzung",
    text: "Für Versicherer und Sachverständige bei der Bewertung, Dokumentation und Sanierung von Schadenfällen.",
    points: [
      "Bewertung und Einschätzung",
      "Dokumentation für die Regulierung",
      "Fachgerechte Sanierung",
    ],
  },
];

export const expertise = [
  {
    id: "trinkwasserhygiene",
    title: "Trinkwasserhygiene",
    badge: "VDI-zertifizierter Fachbetrieb",
    text: "Wir bewerten Trinkwasserinstallationen, entnehmen Proben und setzen hygienische Anforderungen fachgerecht um – vom Befund bis zur dokumentierten Sanierung.",
    items: ["Bewertung der Anlage", "Probenahme", "Sanierung", "Dokumentation"],
  },
  {
    id: "zementestriche",
    title: "Zementestriche",
    badge: "Fachbetrieb für die Gestaltung",
    text: "Als Fachbetrieb gestalten und erstellen wir Zementestriche für Neubau und Bestand – mit Blick auf Untergrund, Aufbau und spätere Nutzung.",
    items: ["Untergrundprüfung", "Aufbau und Gestaltung", "Ausführung", "Abnahme"],
  },
  {
    id: "asbest",
    title: "Asbest & TRGS 519",
    badge: "Zertifizierter Fachbetrieb",
    text: "Wir bewerten asbesthaltige Baustoffe, planen die Sanierung und übernehmen den fachgerechten Umgang – nach den Vorgaben der TRGS 519.",
    items: ["Bewertung", "Sanierungskonzept", "Sanierung", "Entsorgungsnachweis"],
  },
];

export const processSteps = [
  { step: "01", title: "Anfrage", text: "Sie schildern uns Ihr Anliegen – telefonisch oder per E-Mail." },
  { step: "02", title: "Bewertung", text: "Wir prüfen die Situation und klären, was fachlich nötig ist." },
  { step: "03", title: "Ausführung", text: "Wir erledigen die Arbeiten fachgerecht und sauber." },
  { step: "04", title: "Dokumentation", text: "Sie erhalten Unterlagen und Nachweise für Ihre Unterlagen." },
];

export const nav = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Fachgebiete", href: "#fachgebiete" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Kontakt", href: "#kontakt" },
];

export const sectionContent = {
  certifications: {
    eyebrow: "Nachgewiesene Qualifikation",
    title: "Zertifiziert, wo es darauf ankommt",
    description:
      "Unsere Fachgebiete sind geprüft und dokumentiert – damit Sie sich auf die Ausführung verlassen können.",
  },
  audiences: {
    eyebrow: "Für wen wir arbeiten",
    title: "Drei Bereiche, ein Anspruch",
    description:
      "Ob privat, verwaltend oder versichernd – wir richten uns nach dem, was Ihr Objekt und Ihre Situation verlangen.",
  },
  expertise: {
    eyebrow: "Fachgebiete",
    title: "Wo wir zu Hause sind",
    description:
      "Drei Felder, in denen wir als Fachbetrieb arbeiten – und in denen Nachweis, Sorgfalt und Erfahrung zählen.",
  },
  about: {
    eyebrow: "Über uns",
    factLabels: {
      founded: "gegründet",
      city: "Sitz des Betriebs",
      expertise: "Fachgebiete",
      countries: "im Einsatz",
    },
    countries: "DE · CH",
    paragraphs: [
      `La Casa ist ein Immobilienservice aus Siegburg. Seit ${company.since} begleiten wir Eigentümer, Verwalter und Versicherer bei Aufgaben rund um Immobilie, Trinkwasser und Gebäude.`,
      "Was uns auszeichnet, ist die Verbindung aus kaufmännischem Blick und handwerklicher Fachkunde: Wir bewerten eine Situation, sagen offen, was nötig ist – und führen die Arbeiten fachgerecht aus.",
      "Als Fachbetrieb für Trinkwasserhygiene, Zementestriche und Asbestarbeiten nach TRGS 519 stehen wir für geprüfte Standards und nachvollziehbare Dokumentation.",
    ],
  },
  process: {
    eyebrow: "Zusammenarbeit",
    title: "So läuft es ab",
    description:
      "Von der ersten Anfrage bis zur fertigen Dokumentation – klar und nachvollziehbar.",
  },
};
