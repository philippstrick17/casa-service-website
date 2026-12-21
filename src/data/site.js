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
    text: "Zertifizierter Fachbetrieb für die Bewertung, Sanierung und den Umgang mit Asbest gemäß TRGS 519.",
  },
];

export const audiences = [
  {
    id: "privatkunden",
    title: "Privatkunden",
    image: "img/homepage/privatkunden_startseite.jpg",
    imageAlt: "Beratung für Eigentümer und Privatkunden",
    text: "Für Eigentümer, Vermieter und Selbstnutzer, die ihre Immobilie fachgerecht prüfen, betreuen oder sanieren lassen wollen.",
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
    imageAlt: "Betreuung von Beständen und Objekten für die Immobilienwirtschaft",
    text: "Für Verwalter, Investoren und Bestandshalter, die verlässliche Leistungen und nachvollziehbare Unterlagen benötigen.",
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
    imageAlt: "Bewertung und Dokumentation für die Versicherungswirtschaft",
    text: "Für Versicherer und Sachverständige bei der Bewertung, Dokumentation und Sanierung von Schadensfällen.",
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
    badge: "Fachbetrieb für Estricharbeiten",
    text: "Wir planen und erstellen Zementestriche für Neubau und Bestand – passend zum Untergrund, Aufbau und zur späteren Nutzung.",
    items: ["Untergrundprüfung", "Aufbau und Gestaltung", "Ausführung", "Abnahme"],
  },
  {
    id: "asbest",
    title: "Asbest nach TRGS 519",
    badge: "Zertifizierter Fachbetrieb",
    text: "Wir bewerten asbesthaltige Baustoffe, planen die Sanierung und übernehmen den fachgerechten Umgang nach den Vorgaben der TRGS 519.",
    items: ["Bewertung", "Sanierungskonzept", "Sanierung", "Entsorgungsnachweis"],
  },
];

export const processSteps = [
  { step: "01", title: "Anfrage", text: "Sie schildern uns Ihr Anliegen – telefonisch oder per E-Mail." },
  { step: "02", title: "Bewertung", text: "Wir prüfen die Situation vor Ort und klären den fachlichen Bedarf." },
  { step: "03", title: "Ausführung", text: "Wir führen die Arbeiten fachgerecht und sauber aus." },
  { step: "04", title: "Dokumentation", text: "Sie erhalten die Unterlagen und Nachweise für Ihre Akten." },
];

export const nav = [
  { label: "Leistungen", href: "#leistungen" },
  { label: "Fachgebiete", href: "#fachgebiete" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Kontakt", href: "#kontakt" },
];

export const sectionContent = {
  certifications: {
    eyebrow: "Nachweise",
    title: "Zertifizierte Fachbetriebe",
    description:
      "Unsere Fachgebiete sind geprüft und dokumentiert. Das gibt Ihnen klare Nachweise für Betrieb, Verwaltung und Regulierung.",
  },
  audiences: {
    eyebrow: "Auftraggeber",
    title: "Für Eigentümer, Verwaltungen und Versicherer",
    description:
      "Die Aufgaben unterscheiden sich – der Anspruch bleibt gleich: klare Bewertung, saubere Ausführung, nachvollziehbare Unterlagen.",
  },
  expertise: {
    eyebrow: "Fachgebiete",
    title: "Drei Leistungen mit klarer Dokumentation",
    description:
      "In diesen Bereichen arbeiten wir als Fachbetrieb. Jeder Einsatz wird fachlich geprüft, ausgeführt und dokumentiert.",
  },
  about: {
    eyebrow: "Über uns",
    factLabels: {
      founded: "gegründet",
      city: "Sitz des Betriebs",
      expertise: "Fachgebiete",
      countries: "im Einsatz",
    },
    countries: "DE / CH",
    paragraphs: [
      `La Casa ist ein Immobilienservice aus Siegburg. Seit ${company.since} begleiten wir Eigentümer, Verwalter und Versicherer bei Aufgaben rund um Immobilie, Trinkwasser und Gebäude.`,
      "Wir verbinden kaufmännische Bewertung mit handwerklicher Ausführung: erst die Situation prüfen, dann klar sagen, was nötig ist, und die Arbeiten fachgerecht umsetzen.",
      "Als Fachbetrieb für Trinkwasserhygiene, Zementestriche und Asbestarbeiten nach TRGS 519 arbeiten wir nach geprüften Standards und mit nachvollziehbarer Dokumentation.",
    ],
  },
  process: {
    eyebrow: "Ablauf",
    title: "Von der Anfrage bis zum Nachweis",
    description:
      "Ein klarer Ablauf, damit Sie wissen, was passiert und welche Unterlagen Sie am Ende erhalten.",
  },
};
