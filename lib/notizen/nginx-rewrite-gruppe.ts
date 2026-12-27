import type { Notiz } from './typ';

export const nginxRewriteGruppe: Notiz = {
  slug: 'nginx-rewrite-gruppe',
  datum: '2026-12-15',
  art: 'falle',
  schlagworte: ['nginx', 'regex'],
  titel: {
    de: 'In nginx meint $1 im rewrite die Gruppe des rewrite, nicht die der location',
    en: 'In nginx, $1 in a rewrite refers to the rewrite’s own group, not the location’s',
  },
  kurz: {
    de: 'Eine location fängt einen Teil der Adresse in `(…)`, darunter steht `rewrite ^ /files/$1`. Das rewrite wertet seine eigene Regex aus, und die hat keine Gruppe. `$1` ist dann leer, und die Anfrage geht an `/files/`.',
    en: 'A location captures part of the path in `(…)`, and below it sits `rewrite ^ /files/$1`. The rewrite evaluates its own regex, which has no group. `$1` is then empty, and the request goes to `/files/`.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Der Befund', en: 'What was found' } },
    {
      typ: 'absatz',
      text: {
        de: 'Eine neue Route sollte für jede Web-App eine kleine JSON-Datei mit Update-Hinweisen aus einer Ablage holen. Die Ablage bekam stattdessen eine Anfrage auf ihr Verzeichnis und antwortete mit einer Umleitung zur Anmeldung. Die Hinweise kamen drei Tage lang in keiner App an. `nginx -t` war grün, und auch die Prüfung aller Routen fand nichts, denn die Route existierte und antwortete.',
        en: 'A new route was meant to fetch a small JSON file with update notes for each web app from a file store. Instead, the store got a request for its directory and replied with a redirect to the login page. For three days the notes reached no app. `nginx -t` passed, and the check over all routes found nothing either, because the route existed and answered.',
      },
    },
    {
      typ: 'code',
      code: 'location ~ ^/notes/([a-z][a-z0-9-]*\\.json)$ {\n    # $1 is empty here: the regex "^" has no group\n    rewrite ^ /files/$1 break;\n    proxy_pass http://127.0.0.1:8080;\n}',
    },
    { typ: 'titel', text: { de: 'Was passiert', en: 'What happens' } },
    {
      typ: 'absatz',
      text: {
        de: 'nginx füllt `$1` bis `$9` bei jedem Regex-Vergleich neu, und zwar mit den Gruppen der zuletzt ausgewerteten Regex. Das rewrite vergleicht die Adresse mit `^`. Das trifft immer, hat aber keine Gruppe. Die Gruppe der location ist damit überschrieben, bevor das Ziel zusammengesetzt wird.',
        en: 'nginx refills `$1` to `$9` on every regex match, with the groups of the regex evaluated last. The rewrite matches the path against `^`. That always matches, but has no group. So the location’s group has been overwritten before the target is built.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Ohne Fehler bleibt das, weil das Ergebnis eine gültige Adresse ist. Ob sie auffällt, hängt allein davon ab, was der Upstream mit `/files/` macht.',
        en: 'It stays silent because the result is a valid path. Whether anyone notices depends only on what the upstream does with `/files/`.',
      },
    },
    { typ: 'titel', text: { de: 'Abhilfe', en: 'Fix' } },
    {
      typ: 'absatz',
      text: {
        de: 'In der location eine benannte Gruppe nehmen. Sie wird zu einer eigenen Variable, und die überschreibt kein späterer Regex-Vergleich.',
        en: 'Use a named group in the location. It becomes a variable of its own, which no later regex match overwrites.',
      },
    },
    {
      typ: 'code',
      code: 'location ~ ^/notes/(?<note>[a-z][a-z0-9-]*\\.json)$ {\n    rewrite ^ /files/$note break;\n    proxy_pass http://127.0.0.1:8080;\n}',
    },
    {
      typ: 'absatz',
      text: {
        de: 'Ebenso geht es, die Gruppe in die Regex des rewrite selbst zu schreiben, also `rewrite ^/notes/(.+)$ /files/$1 break;`. Dann steht dieselbe Regex aber zweimal da.',
        en: 'Putting the group into the rewrite’s own regex works as well, as in `rewrite ^/notes/(.+)$ /files/$1 break;`. The same regex then appears twice, though.',
      },
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Eine echte Datei über die Route abrufen und prüfen, dass ihr Inhalt ankommt. Eine Umleitung oder ein Verzeichnis-Index ist hier schon der Fehler.',
          en: 'Fetch a real file through the route and check that its content arrives. A redirect or a directory index already means it is broken.',
        },
        {
          de: 'Im Log des Upstreams nachsehen, welche Adresse dort ankommt.',
          en: 'Look in the upstream’s log to see which path actually arrives there.',
        },
        {
          de: 'In der Konfiguration nach `rewrite ^ ` mit `$1` bis `$9` suchen. Jeder Treffer ist dieser Fehler.',
          en: 'Search the configuration for `rewrite ^ ` combined with `$1` to `$9`. Every hit is this bug.',
        },
      ],
    },
    { typ: 'code', code: "grep -rnE '^[^#]*rewrite +\\^ +[^;]*\\$[1-9]' /etc/nginx" },
  ],
};
