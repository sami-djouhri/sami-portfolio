import type { Notiz } from './typ';

export const tunnelSchluesselRestrict: Notiz = {
  slug: 'tunnel-schluessel-restrict',
  datum: '2026-09-16',
  art: 'falle',
  schlagworte: ['openssh', 'authorized_keys', 'tunnel'],
  titel: {
    de: 'restrict schaltet auch die Weiterleitung ab',
    en: 'restrict also turns off port forwarding',
  },
  kurz: {
    de: 'Ein Tunnel-Schlüssel mit `restrict` und `permitopen` baut die Verbindung auf und leitet dann nichts weiter. Es fehlt `port-forwarding`, und die Fehlermeldung zeigt auf die falsche Seite.',
    en: 'A tunnel key with `restrict` and `permitopen` connects and then forwards nothing. `port-forwarding` is missing, and the error points to the wrong side.',
  },
  bloecke: [
    { typ: 'titel', text: { de: 'Was passiert', en: 'What happens' } },
    {
      typ: 'absatz',
      text: {
        de: 'In `authorized_keys` schaltet `restrict` die Weiterleitung von Ports, Agent und X11 ab, dazu das Terminal. Befehle laufen trotzdem, dagegen steht `command="/bin/false"`. `permitopen` hebt die Sperre der Port-Weiterleitung nicht auf. Es schränkt nur ein, wohin eine erlaubte Weiterleitung gehen darf.',
        en: 'In `authorized_keys`, `restrict` turns off port, agent and X11 forwarding as well as the terminal. Commands still run, and `command="/bin/false"` stops that. `permitopen` does not lift the block on port forwarding. It only narrows where an allowed forward may go.',
      },
    },
    {
      typ: 'code',
      code: '# forwards nothing\nrestrict,permitopen="127.0.0.1:9100",command="/bin/false" ssh-ed25519 AAAA...\n\n# forwards exactly this one port\nrestrict,port-forwarding,permitopen="127.0.0.1:9100",command="/bin/false" ssh-ed25519 AAAA...',
    },
    { typ: 'titel', text: { de: 'Woran man es merkt', en: 'What it looks like' } },
    {
      typ: 'absatz',
      text: {
        de: '`ssh -f -N -L` verbindet sich ohne Fehler und geht mit Rückgabewert 0 in den Hintergrund. Der lokale Port lauscht. Erst beim ersten Abruf durch den Tunnel schließt die Gegenseite sofort. Ein HTTP-Aufruf endet mit einem Verbindungsabbruch, ein Socket-Test bekommt ein leeres Banner.',
        en: '`ssh -f -N -L` connects without error and goes to the background with exit code 0. The local port is listening. The other side only closes the connection once the first request goes through the tunnel, and it does so right away. An HTTP call ends in a connection reset, a socket test gets an empty banner.',
      },
    },
    {
      typ: 'absatz',
      text: {
        de: 'Das sieht nach einem toten Zieldienst oder einem Netzproblem aus, und man sucht am Ziel. `ExitOnForwardFailure=yes` fängt es nicht ab. Bei `-L` prüft der Server die Weiterleitung erst bei der ersten Benutzung.',
        en: 'It looks like a dead target service or a network problem, so the search starts at the target. `ExitOnForwardFailure=yes` does not catch it. With `-L` the server checks the forward only when it is first used.',
      },
    },
    { typ: 'titel', text: { de: 'Prüfen', en: 'How to check' } },
    {
      typ: 'absatz',
      text: {
        de: 'Die Probe prüft, was der Schlüssel darf und was nicht.',
        en: 'The test checks what the key may do and what it may not do.',
      },
    },
    {
      typ: 'liste',
      punkte: [
        {
          de: 'Der erlaubte Port trägt: über den Tunnel abrufen und prüfen, dass Daten kommen.',
          en: 'The allowed port works: fetch through the tunnel and check that data comes back.',
        },
        {
          de: 'Ein anderer Port trägt nicht: einen zweiten Tunnel auf `127.0.0.1:22` aufbauen und hineinlesen. Ein leeres Banner heißt abgewiesen, `SSH-2.0` heißt offen.',
          en: 'Any other port does not: open a second tunnel to `127.0.0.1:22` and read from it. An empty banner means rejected, `SSH-2.0` means open.',
        },
        {
          de: 'Keine Shell: ssh mit dem Schlüssel und dem Befehl `id` darf keine Benutzerkennung ausgeben.',
          en: 'No shell: running ssh with the key and the command `id` must not print a user id.',
        },
      ],
    },
  ],
};
