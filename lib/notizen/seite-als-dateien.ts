import type { Notiz } from './typ';

export const seiteAlsDateien: Notiz = {
  slug: 'seite-als-dateien',
  datum: '2026-10-30',
  art: 'entscheidung',
  schlagworte: ['next.js', 'caddy', 'docker'],
  titel: {
    de: 'Diese Seite als fertige Dateien, ohne Quelltext auf dem Server',
    en: 'This site as finished files, with no source code on the server',
  },
  kurz: {
    de: 'Bis Ende Oktober wurde djouhri.de auf dem öffentlichen Server gebaut. Seitdem entsteht sie im Haus, und auf dem Server liegen nur noch Dateien und ein kleiner Dienst für das Kontaktformular.',
    en: 'Until the end of October, djouhri.de was built on the public server. Since then it has been built at home, and the server only holds files and a small service for the contact form.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Vorher', en: 'Before' } },
    {
      typ: 'absatz',
      text: {
        de: 'Ein Skript kopierte den Quelltext per `rsync` auf einen gemieteten vServer und baute dort mit Next.js. Der Container lieferte jede Seite aus. Damit lagen Quelltext, Abhängigkeiten und die ganze Bau-Werkzeugkette auf dem Rechner, der am offensten im Netz steht.',
        en: 'A script copied the source with `rsync` to a rented VPS and ran the Next.js build there. The container served every page. Source code, dependencies and the whole build toolchain sat on the machine that is most exposed to the internet.',
      },
    },
    { typ: 'titel', text: { de: 'Jetzt', en: 'Now' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Next.js baut im Haus mit `output: export`. Heraus kommen HTML, CSS, Bilder und Skripte als Dateien.',
          en: 'Next.js builds at home with `output: export`. The result is HTML, CSS, images and scripts as plain files.',
        },
        {
          de: 'Caddy liefert diese Dateien aus. Sicherheitsköpfe, Weiterleitungen und die Wahl der Sprache, die vorher Next.js erledigte, stehen jetzt im Caddy-Block. Ein Skript erzeugt den Block aus derselben Konfiguration.',
          en: 'Caddy serves those files. Security headers, redirects and language detection, previously handled by Next.js, now live in the Caddy block. A script generates the block from the same configuration.',
        },
        {
          de: 'Nur Kontaktformular und Captcha brauchen noch einen laufenden Dienst. Das Image dafür baut ein x86-Gast im Haus, es geht per `docker save` und `docker load` auf den Server.',
          en: 'Only the contact form and the captcha still need a running service. Its image is built by an x86 guest at home and moved to the server with `docker save` and `docker load`.',
        },
        {
          de: 'Jede Auslieferung legt ein eigenes Verzeichnis an. Ein Zeiger wechselt atomar, die letzten fünf bleiben für den Rückweg liegen.',
          en: 'Every release gets its own directory. A pointer switches atomically, and the last five stay around for rollback.',
        },
      ],
    },
    { typ: 'titel', text: { de: 'Warum', en: 'Why' } },
    {
      typ: 'absatz',
      text: {
        de: 'Ich wollte auf dem öffentlichen Rechner nur haben, was er zum Ausliefern braucht. Eine Lücke im Bau-Werkzeug oder in einer Entwicklungsabhängigkeit soll dort nicht ausnutzbar sein, und ein Angreifer soll keinen Quelltext vorfinden, den er durchsuchen kann.',
        en: 'I wanted the public machine to hold only what it needs to serve the site. A hole in a build tool or a development dependency should not be exploitable there, and an attacker should not find source code to search through.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Der zweite Grund war Verlässlichkeit. Der Bau lud die Schriften bei jedem Lauf von Google. Zweimal brach eine Auslieferung deshalb ab, mit einer Fehlermeldung, die auf eine unbeteiligte Datei zeigte. Die Schriften liegen jetzt im Repository.',
        en: 'The second reason was reliability. The build fetched the fonts from Google on every run. Twice a release failed because of that, with an error message pointing at an unrelated file. The fonts now live in the repository.',
      },
    },
    { typ: 'titel', text: { de: 'Was dabei auffiel', en: 'What turned up' } },
    {
      typ: 'absatz',
      text: {
        de: 'Ein dynamischer Dateipfad im Code brachte Turbopack dazu, den ganzen Projektbaum in das Standalone-Image zu legen. Jedes Image auf dem Server trug also schon vorher den kompletten Quelltext. Behoben ist das mit `turbopackIgnore`-Kommentaren an diesen Dateipfaden.',
        en: 'A dynamic file path in the code made Turbopack put the entire project tree into the standalone image. Every image on the server already carried the full source code. `turbopackIgnore` comments on those file paths fixed it.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Damit das nicht wiederkommt, prüft die Auslieferung das fertige Ergebnis und nicht den Quelltext. Unter `/app` im Image darf kein `app/`, `lib/` oder `scripts/` liegen, im Export keine Source-Map und kein internes Muster. Schlägt eine Prüfung an, bricht die Auslieferung vor dem Server ab.',
        en: 'To keep it from coming back, the release checks the finished artefact rather than the source. The image must not contain `app/`, `lib/` or `scripts/` under `/app`, and the export must contain no source map and no internal pattern. If a check fails, the release stops before it reaches the server.',
      },
    },
    { typ: 'titel', text: { de: 'Was es kostet', en: 'What it costs' } },
    {
      typ: 'absatz',
      text: {
        de: 'Seiten mit Laufzeitdaten gehen nicht mehr ohne Weiteres. Jede Textänderung braucht einen Bau und eine Auslieferung. Die Wahl der Sprache gibt es jetzt zweimal: im Next.js-Proxy für den Rückweg und im Caddy-Block. Eine Probe mit über 50 Abrufen gegen einen Wegwerf-Caddy hält die beiden gleich.',
        en: 'Pages with runtime data are no longer straightforward. Every text change needs a build and a release. Language detection now exists twice, in the Next.js proxy for the rollback path and in the Caddy block. A test of more than 50 requests against a throwaway Caddy keeps the two in line.',
      },
    },
  ],
};
