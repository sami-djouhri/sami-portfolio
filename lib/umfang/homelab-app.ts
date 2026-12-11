import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'homelab-app',
  stand: '2026-12-09',
  bereiche: [
    {
      titel: { de: 'Übersicht', en: 'Overview' },
      punkte: [
        { de: 'Oben steht, was gerade Aufmerksamkeit braucht.', en: 'The top shows what needs attention right now.' },
        { de: 'Darunter steht, was als Nächstes auf der Arbeitsliste des Hauses dran ist.', en: 'Below that is the next item on the house work list.' },
        { de: 'Jeder Rechner hat eine Zeile mit CPU-Verlauf der letzten Stunde, Arbeitsspeicher, Platte und Last.', en: 'Each machine has a row with the CPU history of the last hour, memory, disk and load.' },
        { de: 'Die App frischt die Übersicht alle 30 Sekunden auf und nennt den Stand als Uhrzeit.', en: 'The app refreshes the overview every 30 seconds and shows the time of the data.' },
        { de: 'Fehlende Messwerte erscheinen grau als „nicht gemessen“ und nie grün.', en: 'Missing values appear grey as “not measured” and never green.' },
      ],
    },
    {
      titel: { de: 'Dienste und Container', en: 'Services and containers' },
      punkte: [
        { de: 'Container lassen sich je Rechner starten, stoppen und neu starten, jeweils nach einer Bestätigung.', en: 'Containers can be started, stopped and restarted per machine, each after a confirmation.' },
        { de: 'Logs lassen sich lesen und kopieren, ein Knopf springt ans Ende.', en: 'Logs can be read and copied, and a button jumps to the end.' },
        { de: 'Jeder Dienst hat einen von fünf Zuständen, dazu gehören „bewusst aus“ und „unbewertet“.', en: 'Every service has one of five states, including “deliberately off” and “unassessed”.' },
        { de: 'Suche und Filter finden Dienste nach Name, Image oder Zustand.', en: 'Search and filters find services by name, image or state.' },
        { de: 'Je Dienst stehen Verfügbarkeit und vergangene Ausfälle in einer Liste.', en: 'Availability and past outages are listed for each service.' },
        { de: 'Dienste auf Abruf lassen sich wecken oder im Wartungsmodus wach halten.', en: 'On-demand services can be woken or kept awake in maintenance mode.' },
        { de: 'Container-Exec ist im Socket-Proxy abgeschaltet, eine Shell im Container gibt es über Tardis nicht.', en: 'Container exec is disabled in the socket proxy, so Tardis offers no shell inside a container.' },
      ],
    },
    {
      titel: { de: 'Topologie', en: 'Topology' },
      punkte: [
        { de: 'Ein Graph zeigt Rechner, Dienste und ihre Abhängigkeiten über das ganze Haus.', en: 'A graph shows machines, services and their dependencies across the whole house.' },
        { de: 'Die Karte zeigt, was mit ausfällt, wenn ein Dienst steht.', en: 'The map shows what else goes down when a service stops.' },
        { de: 'Jede Kante nennt ihren Beleg, etwa eine Abhängigkeit im Compose oder eine Umgebungsvariable.', en: 'Every edge names its evidence, such as a dependency in the compose file or an environment variable.' },
        { de: 'Rechner ohne Messung erscheinen getrennt als geplant.', en: 'Machines without measurements are listed separately as planned.' },
      ],
    },
    {
      titel: { de: 'Alarme und Meldungen', en: 'Alerts and messages' },
      punkte: [
        { de: 'Aktive Prometheus-Alarme erscheinen nach Schwere und Alter sortiert, gleichnamige zusammengefasst.', en: 'Active Prometheus alerts are sorted by severity and age, with alerts of the same name grouped.' },
        { de: 'Ist die Alarmquelle nicht erreichbar, steht dort „nicht gemessen“ statt „keine Alarme“.', en: 'If the alert source cannot be reached, the app shows “not measured” instead of “no alerts”.' },
        { de: 'Eine Meldungszentrale sammelt auch die Meldungen, die nicht als Push kommen.', en: 'A message centre also collects the messages that do not arrive as a push.' },
        { de: 'Einzelne Meldungen lassen sich für einige Stunden stumm schalten.', en: 'Single messages can be muted for a few hours.' },
        { de: 'Eigene Seiten zeigen Sicherheitsbefunde, Selbstheilung, Sicherungen und Ereignisse.', en: 'Separate pages show security findings, self-healing, backups and events.' },
      ],
    },
    {
      titel: { de: 'Freigaben', en: 'Approvals' },
      satz: { de: 'Schritte mit root-Rechten laufen nur nach einer Unterschrift am Telefon.', en: 'Steps that need root only run after a signature on the phone.' },
      punkte: [
        { de: 'Ein Befehl ist ein festes Skript mit Kopfzeilen für Zweck und Rückweg.', en: 'A command is a fixed script with header lines for purpose and rollback.' },
        { de: 'Die App zeigt den ganzen Text, freigeben lässt er sich erst nach dem Aufklappen.', en: 'The app shows the full text, and it can only be approved after it has been expanded.' },
        { de: 'Ein Schlüssel im Android-KeyStore unterschreibt nur nach Fingerabdruck oder Geräte-PIN.', en: 'A key in the Android KeyStore signs only after a fingerprint or the device PIN.' },
        { de: 'Auf dem Zielrechner prüft ein Läufer Unterschrift und Prüfsumme, jede Unterschrift gilt einmal und höchstens einen Tag.', en: 'On the target machine a runner checks signature and checksum, and each signature is valid once and for at most one day.' },
        { de: 'Probelauf, laufende Ausgabe, Abbruch und ein Verlauf der Entscheidungen sind eingebaut.', en: 'Dry run, live output, cancelling and a history of decisions are built in.' },
        { de: 'Deploys und Neustarts, die der Hausbus vorschlägt, stehen in derselben Liste.', en: 'Deploys and restarts proposed by the house bus sit in the same list.' },
        { de: 'Ein Deploy rollt auf den letzten guten Stand zurück, wenn der Dienst danach nicht gesund ist.', en: 'A deploy rolls back to the last good state if the service is not healthy afterwards.' },
      ],
    },
    {
      titel: { de: 'Offene Schritte', en: 'Open steps' },
      punkte: [
        { de: 'Die Fläche „Deine Schritte“ listet, was auf eine Handlung des Betreibers wartet.', en: 'The “Your steps” area lists what is waiting for an action by the operator.' },
        { de: 'Verpasstes steht zuerst, danach Heutiges, Geplantes und Gemeldetes.', en: 'Missed items come first, followed by today, planned and reported items.' },
        { de: 'Gibt es für einen Schritt ein fertiges Skript, führt ein Tipp direkt zu dessen Freigabe.', en: 'If a finished script exists for a step, one tap leads straight to its approval.' },
        { de: 'Ein erledigter Schritt wird in der App als gemacht gemeldet.', en: 'A completed step is reported as done in the app.' },
      ],
    },
    {
      titel: { de: 'Anmeldung und Geräte', en: 'Sign-in and devices' },
      punkte: [
        { de: 'Die Web-Oberfläche meldet sich über SSO mit Authelia an.', en: 'The web interface signs in through single sign-on with Authelia.' },
        { de: 'Die App koppelt sich per QR-Code aus dem VPN, der Geräteschlüssel verlässt das Telefon nie.', en: 'The app pairs through a QR code from inside the VPN, and the device key never leaves the phone.' },
        { de: 'Tokens liegen verschlüsselt auf dem Gerät und sind von der Datensicherung ausgenommen.', en: 'Tokens are stored encrypted on the device and are excluded from backups.' },
        { de: 'Jedes gekoppelte Gerät lässt sich einzeln aussperren, auch von einem anderen Gerät aus.', en: 'Every paired device can be locked out individually, even from another device.' },
        { de: 'Beim Start und nach fünf Minuten im Hintergrund verlangt die App Fingerabdruck oder Geräte-PIN.', en: 'The app asks for a fingerprint or the device PIN at start and after five minutes in the background.' },
        { de: 'Updates lädt die App selbst und vergleicht die Prüfsumme, bevor sie installiert.', en: 'The app downloads updates itself and compares the checksum before installing.' },
      ],
    },
  ],
};
