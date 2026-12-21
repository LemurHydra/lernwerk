// Kopiere diese Datei, zum Beispiel zu "freiheit.js", und entferne "draft: true".
// Die Seite erkennt jede Datei in exams/ automatisch (Dateien mit "_" am Anfang nicht).
//
// Erlaubte Blocktypen: prose, callout, steps, duo, sorter, veil, quiz, flashcards, exam.
// Vollständige Beispiele aller Blocktypen stehen in exams/gerechtigkeit.js.
// Farben: 'cobalt', 'signal', 'gold', 'teal', 'plum'.

export default {
  draft: true,
  id: 'neues-thema',
  subject: 'Ethik',
  title: 'Neues Thema',
  subtitle: 'Kurze Beschreibung des Themas',
  description: 'Ein Satz für die Heftauswahl: Was lernst du in diesem Heft?',
  color: 'teal',
  order: 2,

  landing: {
    kicker: 'Ethik · Klasse 10 · Neues Thema',
    claim: ['Deine Überschrift', 'in zwei Zeilen'],
    lead: 'Ein Satz, der neugierig macht.',
    text: 'Kurze Beschreibung, was dich in diesem Lernheft erwartet.',
    primaryCta: 'Lernen starten',
    sourceHint: 'Basis: dein Material',
    // Optional: eine interaktive Waage wie im Gerechtigkeits-Heft.
    // scale: { caption: '...', hint: '...', prompt: '...', items: [ ... ] }
  },

  source: {
    label: 'Quellen',
    title: 'Woher die Inhalte kommen.',
    intro: 'Kurzer Hinweis auf dein Material.',
    items: [{ page: 'S. 1', title: 'Thema', text: 'Was auf dieser Seite steht.' }],
    note: { title: 'Gut zu wissen', html: '<p>Ein wichtiger Hinweis.</p>' },
  },

  modules: [
    {
      id: 'kapitel-eins',
      title: 'Deine Kapitelüberschrift',
      shortTitle: 'Kapitel 1',
      summary: 'Ein Satz für den Lernpfad.',
      lead: 'Einleitungstext, der das Kapitel erklärt.',
      accent: 'teal',
      tags: ['Erklären'],
      takeaways: ['Erster Merksatz.', 'Zweiter Merksatz.'],
      blocks: [
        {
          type: 'prose',
          title: 'Abschnitt mit Lesetext',
          html: '<p>Schreibe hier deinen Erklärtext. Du kannst <strong>fett</strong> setzen und Listen nutzen.</p>',
        },
        {
          type: 'quiz',
          kicker: 'Wissenscheck',
          title: 'Kurze Frage',
          intro: 'Wähle die richtige Antwort.',
          options: ['Antwort A', 'Antwort B', 'Antwort C'],
          questions: [
            {
              question: 'Wie lautet die Frage?',
              correct: 1,
              explain: 'Kurze Erklärung, warum Antwort B richtig ist.',
            },
          ],
        },
        {
          type: 'flashcards',
          kicker: 'Karteikarten',
          title: 'Deck: Neues Thema',
          intro: 'Erst überlegen, dann umdrehen.',
          cards: [{ front: 'Begriff', back: 'Erklärung des Begriffs.' }],
        },
        {
          type: 'exam',
          kicker: 'Klausurtraining',
          title: 'Aufgaben',
          intro: 'Erst selbst schreiben, dann den Lösungshorizont öffnen.',
          tasks: [
            {
              id: 'aufgabe-1',
              tag: 'Thema',
              prompt: 'Schreibe hier die Aufgabenstellung.',
              solution: ['Erster Lösungspunkt.', 'Zweiter Lösungspunkt.'],
              tip: 'Optionaler Tipp.',
            },
          ],
        },
      ],
    },
  ],
};
