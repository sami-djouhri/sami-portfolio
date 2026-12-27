import type { Notiz } from './typ';

export const bashSchleifeRueckgabewert: Notiz = {
  slug: 'bash-schleife-rueckgabewert',
  datum: '2026-12-16',
  art: 'falle',
  schlagworte: ['bash', 'shell'],
  titel: {
    de: 'Eine Bash-Schleife endet mit dem Rückgabewert ihres letzten Durchlaufs',
    en: 'A Bash loop ends with the exit status of its last iteration',
  },
  kurz: {
    de: 'Steht im Rumpf `[[ … ]] && printf` und trifft die Bedingung im letzten Durchlauf nicht, endet die Schleife mit 1. Ein `&& mv` dahinter läuft dann nie, ohne jede Meldung.',
    en: 'If the body holds `[[ … ]] && printf` and the condition fails in the last iteration, the loop ends with 1. An `&& mv` after it then never runs, without any message.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Der Befund', en: 'What was found' } },
    {
      typ: 'absatz',
      text: {
        de: 'Ein Wächter prüft alle zehn Minuten, ob bestimmte Containernamen in ihren Docker-Netzen noch aufgelöst werden, aber nur in Netzen, die sich geändert haben. Dafür merkt er sich je Netz einen Fingerabdruck in einer Datei. Für jedes geprüfte Netz startet er einen kurzlebigen Container.',
        en: 'Every ten minutes a watcher checks that certain container names still resolve in their Docker networks, but only in networks that have changed. To do that it keeps a fingerprint per network in a file. For every network it checks, it starts a short-lived container.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Nachdem ein Netz weggefallen war, schrieb er diese Datei drei Tage lang nicht mehr. Jedes Netz galt damit in jedem Lauf als geändert. Das ergab rund 2900 Container am Tag. Nach der Korrektur fiel die Schreiblast des Docker-Dienstes von 21 auf 2,9 GB am Tag. Das Log blieb die ganze Zeit ohne Fehler.',
        en: 'After one network had gone away, it stopped writing that file for three days. Every network then counted as changed in every run. That came to about 2900 containers a day. After the fix, the write load of the Docker service dropped from 21 to 2.9 GB a day. The log showed no error the whole time.',
      },
    },
    { typ: 'titel', text: { de: 'Was passiert', en: 'What happens' } },
    {
      typ: 'absatz',
      text: {
        de: 'Die Datei wurde so geschrieben: alte Einträge übernehmen, soweit das Netz noch existiert, dann die neue Datei an die Stelle der alten.',
        en: 'The file was written like this: keep the old entries as long as the network still exists, then move the new file into place.',
      },
    },
    {
      typ: 'code',
      code: 'for net in "${!old[@]}"; do\n  [[ -n "${now[$net]:-}" ]] && printf \'%s %s\\n\' "$net" "${old[$net]}"\ndone > state.tmp && mv state.tmp state',
    },
    {
      typ: 'absatz',
      text: {
        de: 'Eine Schleife gibt den Rückgabewert des letzten Befehls aus ihrem letzten Durchlauf weiter. Ist das letzte Netz weggefallen, ist der letzte Befehl der Test `[[ … ]]`, und der liefert 1. Damit liefert die ganze Schleife 1, und `mv` läuft nicht. Die Datei `state.tmp` liegt danach mit frischem Datum neben der alten, die unverändert bleibt.',
        en: 'A loop passes on the exit status of the last command in its last iteration. If the last network is gone, that last command is the test `[[ … ]]`, which returns 1. So the whole loop returns 1, and `mv` does not run. The file `state.tmp` is then left next to the old one with a fresh timestamp, and the old one stays unchanged.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Ob es trifft, hängt an der Reihenfolge. Bei einem assoziativen Array legt Bash sie nicht fest. Auch `set -e` hält das Skript nicht an, denn ein Befehl links von `&&` darf scheitern.',
        en: 'Whether it hits depends on the order, and for an associative array Bash does not define one. `set -e` does not stop the script either, because a command on the left of `&&` is allowed to fail.',
      },
    },
    { typ: 'titel', text: { de: 'Abhilfe', en: 'Fix' } },
    {
      typ: 'absatz',
      text: {
        de: 'Im Schleifenrumpf `if` statt `&&` schreiben. Ein `if`, dessen Bedingung nicht zutrifft, endet mit 0. Das `mv` hängt danach nicht mehr an der Schleife, und scheitert es doch, steht das im Log.',
        en: 'Use `if` instead of `&&` in the loop body. An `if` whose condition is false ends with 0. The `mv` then no longer depends on the loop, and if it does fail, the log says so.',
      },
    },
    {
      typ: 'code',
      code: 'for net in "${!old[@]}"; do\n  if [[ -n "${now[$net]:-}" ]]; then\n    printf \'%s %s\\n\' "$net" "${old[$net]}"\n  fi\ndone > state.tmp\nmv state.tmp state || echo "state not saved" >&2',
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Liegt neben einer Zustandsdatei eine `.tmp`-Datei, die neuer ist als die Zustandsdatei selbst, ist das genau diese Falle.',
          en: 'If a `.tmp` file sits next to a state file and is newer than the state file itself, this is exactly this pitfall.',
        },
        {
          de: 'Im Test einen Eintrag in die Zustandsdatei legen, den es nicht mehr gibt. Nach dem Lauf muss er fehlen und die `.tmp`-Datei darf nicht mehr da sein. Bei einem assoziativen Array mehrere solche Einträge nehmen, damit einer sicher am Ende steht.',
          en: 'In a test, put an entry into the state file that no longer exists. After the run it has to be gone, and the `.tmp` file must not be left behind. With an associative array, use several such entries so that one of them is sure to come last.',
        },
        {
          de: 'Im Code nach `done >` mit einem `&&` dahinter suchen und den Rumpf jeder dieser Schleifen lesen.',
          en: 'Search the code for `done >` followed by `&&` and read the body of each of those loops.',
        },
      ],
    },
    { typ: 'code', code: "grep -rnE 'done *>[^&]*&&' --include='*.sh' ." },
  ],
};
