# La Casa Immobilienservice — Website

Moderne Neuauflage der Website von **La Casa Immobilienservice** (Siegburg).
Gebaut mit **React + Vite**, schlichtes, modernes Design, markenechte Farbwelt
(#970052 aus dem bestehenden Logo).

## Inhalt der Seite

- **Hero** — Claim „Ihre Immobilien-Spezialisten“, Zertifikate-Überblick
- **Zertifizierungen** — VDI Trinkwasserhygiene · Zementestriche · TRGS 519 (Asbest)
- **Leistungen** — Zielgruppen: Privatkunden, Immobilienwirtschaft, Versicherungswirtschaft
- **Fachgebiete** — Trinkwasserhygiene, Zementestriche, Asbest & TRGS 519
- **Über uns** — Betrieb aus Siegburg, seit 2013
- **Ablauf** — Anfrage → Bewertung → Ausführung → Dokumentation
- **Kontakt** — Adresse, Telefon, E-Mail + Kontaktformular (noch ohne Backend)
- **Footer** — Navigation, Kontakt, Impressum/Datenschutz (Platzhalter)

> Es werden bewusst **keine Preise** auf der Website angezeigt.

## Entwicklung

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # Produktion nach dist/
npm run preview   # Build lokal ansehen (http://localhost:4173)
```

## Projektstruktur

```
src/
├─ main.jsx              Einstiegspunkt
├─ App.jsx               Seitenaufbau
├─ styles.css            komplettes Design-System (Tokens + Layout)
├─ data/site.js          alle Firmen- und Inhaltsdaten (zentral)
└─ components/
   ├─ Header.jsx         Sticky-Navigation
   ├─ Hero.jsx           Startbereich
   ├─ Sections.jsx       Zertifikate, Leistungen, Fachgebiete, Über uns, Ablauf
   ├─ Contact.jsx        Kontakt + Formular
   ├─ Footer.jsx         Fußbereich
   └─ Icon.jsx           Inline-SVG-Icons
```

Alle Texte und Firmendaten stehen zentral in `src/data/site.js` und lassen sich
dort einfach anpassen.

## Qualitätssicherung

- Anti-KI-Look-Review-Agent: `.opencode/agent/design-reviewer.md`
  (Ergebnis des Reviews: **GRÜN** — ruhiger, schlichter Look ohne Glow/Verläufe,
  markenechte Farbe statt AI-Lila, echte Inhalte statt Floskeln.)

## Deployment auf GitHub Pages

Vorbereitet in `.github/workflows/deploy.yml`: Bei jedem Push auf `main` wird
automatisch gebaut und über GitHub Pages veröffentlicht (BASE_PATH wird
automatisch auf `/<repo-name>/` gesetzt).

**Einmalig nötig:**
1. Repository auf GitHub anlegen und `git remote add origin …` setzen.
2. Im Repo unter **Settings → Pages → Build and deployment → Source** die Option
   **GitHub Actions** wählen.
3. Auf `main` pushen. Die URL erscheint anschließend unter Settings → Pages.
