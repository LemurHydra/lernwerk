# Lernwerk – Lernheft Gerechtigkeit: Design

## Ziel

Eine interaktive Lernwebsite für die Ethik-Klassenarbeit zum Thema Gerechtigkeit. Alle Inhalte stammen aus dem angehängten PDF-Auszug (S. 97–99): aristotelische Gerechtigkeit, Rawls'/Prechts Gedankenexperiment und Menschenrechte. Die Website muss ohne Anmeldung funktionieren und später um weitere Arbeiten erweiterbar sein.

## Nicht-Ziele

- Keine Inhalte aus den Freiheits-Kapiteln des PDFs (nicht Teil der Gerechtigkeitsarbeit).
- Keine erfundenen Inhalte zu den im PDF nur genannten Texten „Ein Ferienjob“ und „Kurskorrektur“.
- Kein Backend, kein Login, keine Datenbank.

## Ansätze

1. **Fertige Single-Page-App mit fest eingebautem Inhalt** – schnell, aber neue Arbeiten erfordern Codeänderungen an mehreren Stellen. Verworfen.
2. **Redaktionssystem im Browser** – bequem, aber ohne Backend nicht dauerhaft speicherbar und zu groß für den Zweck. Verworfen.
3. **Dateibasierte Lernhefte mit automatischer Erkennung (gewählt)** – jede Arbeit ist eine JS-Datei in `exams/`. Vite erkennt neue Dateien automatisch. Interaktive Bausteine sind generisch und werden über den Dateiinhalt gesteuert.

## Gestaltung

- **Leitidee:** Digitales Lernheft mit der Klarheit eines modernen Ethik-Arbeitsblatts und der Energie eines Bürgerbildungs-Plakats. Die Waage ist kein Dekor, sondern das erste Bedienelement.
- **Farben:** kühles Kreidepapier `#EEF0EA`, Tinte `#16243A`, Kobalt `#2149D8`, Signalrot `#CF3A1C`, Gold `#F0B429`, Salbeigrün `#0F766E`, Pflaume `#6D3BB5`. Jedes Kapitel hat eine feste Akzentfarbe.
- **Typografie:** Bricolage Grotesque Variable für Überschriften und Bedienelemente, Source Serif 4 Variable für Lesetexte. Große, enge Displayzeilen; ruhige Serifenspalten mit maximal 68 Zeichen Breite.
- **Layout:** Asymmetrisches 12-Spalten-Raster im Hero, redaktioneller Lernpfad als Zeilenliste statt Kartenraster, Kapitelseiten mit Hauptspalte und klebender Merk-Spalte. Harte Konturen und Offset-Schatten statt weicher SaaS-Karten.
- **Einzigartigkeit:** Kühles Papier statt Creme, Kobalt/Rot/Gold statt Creme/Terrakotta, interaktive Waage statt Deko-Illustration, Schleier-Simulation als zentrales Erlebnis.

## Bausteine

| Bereich | Interaktion | Lernziel |
|---|---|---|
| Aristoteles | Fälle an der Waage sortieren, sofortige Begründung | austeilende und ausgleichende Gerechtigkeit unterscheiden |
| Rawls / Precht | Gesellschaftsregeln wählen, Schleier lüften, zufällige Lebensrolle erhalten | Unparteilichkeit des Schleiers der Unwissenheit erfahren |
| Menschenrechte | Wirkungskette, Mythen-Check | Würde, natürliche/vorstaatliche und unveräußerliche Rechte verstehen |
| Begriffe | Karteikarten-Deck | Fachbegriffe abrufen |
| Klausurtraining | PDF-Aufgaben beantworten, Lösungshorizont einblenden, als geübt markieren | Prüfungsantworten strukturieren |
| Fortschritt | localStorage | Kapitelstatus, Aufgabenstatus, Antworten bleiben auf dem Gerät |

## Erweiterbarkeit

`src/exams.js` lädt alle `exams/*.js` (außer Dateien mit `_`-Präfix und `draft: true`). Jede Datei exportiert ein Objekt mit `id`, `subject`, `title`, `color`, `order` und `modules`. Jedes Modul hat `id`, `title`, `summary`, `lead`, `accent`, `takeaways` und `blocks`. Blöcke nutzen die Typen `prose`, `callout`, `steps`, `duo`, `sorter`, `veil`, `quiz`, `flashcards` und `exam`. Ungültige Dateien, Module oder doppelte IDs werden mit einer Konsolenwarnung übersprungen, ohne die übrigen Hefte zu blockieren.

`exams/_vorlage.js` ist eine kopierbare Vorlage mit Beispielen für `prose`, `quiz`, `flashcards` und `exam`; für die übrigen Blocktypen stehen vollständige Beispiele in `exams/gerechtigkeit.js`. Nach dem Kopieren `id` ändern und `draft: true` entfernen. Ein neues Heft erscheint automatisch: Bei genau einem Heft öffnet `#/` direkt das Heft, bei mehreren Heften zeigt `#/` die Heftauswahl. `#/heft/<examId>` öffnet ein Heft, `#/heft/<examId>/<modulId>` ein Kapitel.
