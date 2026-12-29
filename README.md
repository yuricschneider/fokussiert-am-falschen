# Fokussiert am Falschen – Wo bleiben wir hängen?

Digitaler Ausstellungsbegleiter und Werkdokumentation zur Berufsmaturitätsarbeit (BMA) von **Yuri Schneider** an der Berufsmaturitätsschule Zürich (BMZ, Gestaltung und Kunst, Klasse EVK26c).

**Live-Ansicht:** [https://yuricschneider.github.io/fokussiert-am-falschen/](https://yuricschneider.github.io/fokussiert-am-falschen/)

## Über das Projekt
Die Website präsentiert die dreiteilige A2-Plakatserie *«Fokussiert am Falschen»* zu den Themen **Konsum**, **Zeitdruck** und **Ablenkung im Strassenverkehr**. Mit Schwarz-Weiss-Fotografie und der Color-Key-Technik untersucht die Arbeit, wodurch unser visueller und mentaler Fokus im öffentlichen Raum primär getriggert wird.

## Tech-Stack & Merkmale
* Reines **HTML5, CSS3** (Custom Properties, Grid, View Transitions) und **Vanilla JavaScript** — ohne Frameworks und ohne Build-Prozess.
* **Datenschutzfreundlich:** Keine Cookies, kein Tracking, lokal gehostete Open-Source-Schriften (`Barlow Condensed` & `Inter` als WOFF2).
* **Optimierte Medien:** Responsive Bilder (WebP + JPG-Fallback) und Inline-SVGs.
* **Barrierefreiheit:** Semantisches HTML, Tastaturnavigation, hohe Kontraste (WCAG 2.1 AA) sowie Unterstützung für `prefers-reduced-motion`.

## Lokal testen
Da das Projekt ohne Build-Tool auskommt, lässt es sich direkt lokal starten:

1. Repository klonen:
   ```bash
   git clone https://github.com/yuricschneider/fokussiert-am-falschen.git
   cd fokussiert-am-falschen
   ```
2. Lokalen Entwicklungsserver starten (z. B. VS Code Extension *Live Server* oder per Python):
   ```bash
   python3 -m http.server 8000
   ```
3. Im Browser öffnen: `http://localhost:8000`

## Deployment über GitHub Pages
Die Website wird direkt aus dem Branch `main` bereitgestellt:

1. Auf GitHub im Repository `fokussiert-am-falschen` zu **Settings → Pages** wechseln.
2. Unter **Build and deployment → Source** die Option **Deploy from a branch** wählen.
3. Branch **`main`** und Ordner **`/ (root)`** auswählen und speichern.
4. Die leere Datei `.nojekyll` im Hauptverzeichnis sorgt für eine schnelle Auslieferung ohne Jekyll-Build.

## Urheberrecht & Lizenzen
* Alle Fotografien, Plakate und Texte: © 2026 Yuri Schneider. Alle Rechte vorbehalten.
* Verwendete Schriftarten (`Inter`, `Barlow Condensed`): SIL Open Font License 1.1 (siehe `assets/fonts/OFL.txt`).
