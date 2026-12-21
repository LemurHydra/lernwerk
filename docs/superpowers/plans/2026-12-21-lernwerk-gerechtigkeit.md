# Lernwerk Gerechtigkeit: Umsetzungsplan

**Ziel:** Ein interaktives Lernheft zur Gerechtigkeits-Klassenarbeit, das neue Arbeiten per Datei aufnimmt.

**Architektur:** Vite + Vanilla JS. `exams/*.js` werden per `import.meta.glob` automatisch geladen. Generische Block-Renderer rendern Inhalte und Interaktionen. Fortschritt und Antworten liegen in `localStorage`.

**Stack:** Vite 8, Vanilla JS, CSS, Fontsource (Bricolage Grotesque, Source Serif 4).

## Dateien

- `index.html`, `src/main.js`: Einstieg, Fonts, App-Start.
- `src/exams.js`: automatische Heft-Erkennung und Validierung.
- `src/store.js`: localStorage für Kapitel, Aufgaben, Antworten.
- `src/app.js`: Router, Startseite, Kapitelseite, Hilfe-Dialog.
- `src/blocks.js`: Renderer für alle Blocktypen.
- `src/styles/*.css`: Tokens/Basis, Startseite, Kapitel, Simulationen.
- `exams/gerechtigkeit.js`: vollständiges Heft.
- `exams/_vorlage.js`: kopierbare Vorlage für neue Hefte.

## Aufgaben

- [x] **1. Grundgerüst:** Vite-Projekt, Fonts, Tokens, Router, Store, Heft-Erkennung.
- [x] **2. Heft Gerechtigkeit:** Drei Inhaltskapitel, Karteikarten, sieben Klausuraufgaben, exakte PDF-Bezüge und Hinweis auf fehlende Texte.
- [x] **3. Interaktionen:** Waagen-Sortierspiel, Schleier-Simulation, Mythen-Check, Karteikarten-Deck, Antwortspeicherung.
- [x] **4. Erweiterbarkeit:** Vorlage, Hilfe-Dialog, automatische Heftauswahl.
- [x] **5. Prüfung:** Build, Browsercheck bei 1440 px und 390 px, Bedienung mit Tastatur, Prüfung durch Auditor.

## Review-Fokus

- Falsche Antwort im Sortierspiel darf nicht als richtig gewertet werden; die korrekte Lösung wird immer erklärt.
- „Antwort speichern“ darf bei schnellem Kapitelwechsel keine Eingaben verlieren.
- `localStorage` kann gesperrt sein; die App muss trotzdem ohne Absturz laufen.
- Die Schleier-Simulation darf nach dem Lüften keine Regeländerung mehr erlauben und muss einen erneuten Durchlauf anbieten.
- Inhalte dürfen keine nicht belegten Details zu „Ein Ferienjob“ oder „Kurskorrektur“ erfinden.
