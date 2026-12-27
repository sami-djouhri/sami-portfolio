import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'ressourcen-arbiter',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Speicher planen', en: 'Planning memory' },
      punkte: [
        { de: 'Ein Regler läuft jede Minute als systemd-Timer und plant den Arbeitsspeicher eines Servers.', en: 'A controller runs every minute as a systemd timer and plans the memory of one server.' },
        { de: 'Jede Rolle steht als Eintrag in einer Registrierdatei mit Dienst, Abfrageweg, Bedarf und Leerlauf-Frist.', en: 'Every role is an entry in a registry file with service, query method, memory need and idle period.' },
        { de: 'Über jeden Start entscheidet der gemessene freie Speicher gegen die Untergrenze der Rolle.', en: 'Each start is decided by the measured free memory against the role’s floor.' },
        { de: 'Mehrere Rollen laufen gleichzeitig, solange der Speicher reicht.', en: 'Several roles run at the same time as long as there is enough memory.' },
        { de: 'Frisch gestartete Rollen zählen drei Minuten lang mit ihrem angemeldeten Bedarf mit.', en: 'Freshly started roles count with their declared need for three minutes.' },
        { de: 'Dasselbe Programm läuft an zwei Orten, ein Profil je Rechner sagt, welche Rollen es dort gibt.', en: 'The same program runs in two places, and a profile per machine says which roles exist there.' },
      ],
    },
    {
      titel: { de: 'Auslastung und Abschalten', en: 'Occupancy and shutdown' },
      punkte: [
        { de: 'Die Spielerzahl wird je Spiel auf einem von vier Wegen gemessen, etwa über die Server-Abfrage des Steam-Protokolls.', en: 'The player count is measured per game in one of four ways, for example through the Steam server query.' },
        { de: 'Eine Rolle, auf der jemand war und die seit zwanzig Minuten leer ist, geht aus.', en: 'A role that had players and has been empty for twenty minutes is shut down.' },
        { de: 'Eine geweckte Rolle, die nie jemand betreten hat, geht nach fünfzehn Minuten aus.', en: 'A woken role that nobody ever entered is shut down after fifteen minutes.' },
        { de: 'Reicht der Speicher nicht, weichen zuerst leere und ungeschützte Rollen, die am längsten ohne Spieler sind.', en: 'If memory is short, empty and unprotected roles that have been without players the longest go first.' },
        { de: 'Vor dem Stopp bekommt ein Server auf der Konsole die Befehle, mit denen er seine Welt speichert.', en: 'Before stopping, a server receives the console commands that save its world.' },
        { de: 'Rollen mit Spielern werden nie verdrängt, reicht der Speicher dann nicht, kommt eine Absage im Klartext bis in den Chat.', en: 'Roles with players are never evicted, and if memory is still short, a plain refusal is sent all the way to the chat.' },
      ],
    },
    {
      titel: { de: 'Steuern', en: 'Control' },
      punkte: [
        { de: 'Eine kleine Brücke mit Token nimmt Start, Stopp und Statusfragen entgegen.', en: 'A small bridge with a token accepts start, stop and status requests.' },
        { de: 'Von außen ist die Brücke gesperrt, aus dem Haus führt ein SSH-Tunnel mit eigenem Schlüssel hin.', en: 'The bridge is closed to the outside, and from the house an SSH tunnel with its own key leads to it.' },
        { de: 'Ein Discord-Befehl startet, stoppt oder prüft ein Spiel und wählt dabei auch die Welt.', en: 'A Discord command starts, stops or checks a game and can also pick the world.' },
        { de: 'Eine Reservierung hält eine laufende Rolle oben und schützt sie vor dem Verdrängen.', en: 'A reservation keeps a running role up and protects it from eviction.' },
        { de: 'Eine Wartungssperre hält eine schlafende Rolle unten, ein Alarm meldet sie nach sechs Stunden.', en: 'A maintenance lock keeps a sleeping role down, and an alert reports it after six hours.' },
        { de: 'Auf einem Knoten im Haus startet und stoppt derselbe Regler eine Windows-Testumgebung, bedient über Tardis.', en: 'On a node in the house the same controller starts and stops a Windows test lab, operated through Tardis.' },
      ],
    },
    {
      titel: { de: 'Updates', en: 'Updates' },
      punkte: [
        { de: 'Jede Nacht wird gemessen, welche Spielserver hinter dem aktuellen Stand liegen.', en: 'Every night it is measured which game servers are behind the current release.' },
        { de: 'Patches werden danach von selbst eingespielt, aber nie, solange jemand spielt.', en: 'Patches are then installed automatically, but never while someone is playing.' },
        { de: 'Ein Update sichert die Welt, startet probeweise und gilt erst als fertig, wenn der Server wirklich beitretbar ist.', en: 'An update backs up the world, does a test start and only counts as done once the server can really be joined.' },
        { de: 'Die letzten Programmstände bleiben liegen, ein Befehl spielt einen davon zurück.', en: 'The last program versions are kept, and one command restores one of them.' },
        { de: 'Eine Welt lässt sich auf einen älteren Programmstand festlegen.', en: 'A world can be pinned to an older program version.' },
        { de: 'Sprünge der Hauptversion bleiben eine Meldung und werden nicht selbst eingespielt.', en: 'Major version jumps stay a notice and are not installed automatically.' },
      ],
    },
    {
      titel: { de: 'Welten und Spielstände', en: 'Worlds and saves' },
      punkte: [
        { de: 'Jedes Spiel kann mehrere Welten haben, ein Skript je Spiel stellt die gewählte ein.', en: 'Every game can have several worlds, and a script per game switches to the chosen one.' },
        { de: 'Scheitert das Welt-Skript, startet der Server nicht.', en: 'If the world script fails, the server does not start.' },
        { de: 'Jede Nacht wird je Welt ein Stand gesichert, ein geprüfter Stand wird nur von einem gültigen ersetzt.', en: 'Every night one state is saved per world, and a checked state is only replaced by a valid one.' },
        { de: 'Täglich sucht eine Prüfung Dateien mit dem Weltnamen, die von keiner Sicherung erfasst werden.', en: 'Every day a check looks for files carrying the world name that no backup covers.' },
        { de: 'Bei einem Teil der Spiele entsteht nach jedem Autosave ein Stand in einem eigenen Verlauf.', en: 'For some of the games a state is saved after every autosave in a history of its own.' },
        { de: 'Spieler setzen die Welt per Chat-Befehl selbst zurück, wenn alle Verbundenen zustimmen, einmal am Tag je Spieler.', en: 'Players can roll back the world themselves with a chat command if everyone connected agrees, once a day per player.' },
        { de: 'Auf Wunsch kommen nur die Inventare der Spieler zurück, und der Fortschritt der Welt bleibt.', en: 'If needed, only the players’ inventories are restored and the world keeps its progress.' },
        { de: 'Bricht eine Rücksetzung ab, erkennt der nächste Lauf das und bringt den Server in einen sauberen Zustand.', en: 'If a rollback is interrupted, the next run detects it and brings the server back to a clean state.' },
      ],
    },
    {
      titel: { de: 'Web-Dienste auf Abruf', en: 'Web services on demand' },
      punkte: [
        { de: 'Ein Wecker mit nginx hält die Ports selten genutzter Web-Dienste, auf zwei Rechnern im Haus.', en: 'A waker based on nginx holds the ports of rarely used web services, on two machines in the house.' },
        { de: 'Der erste Aufruf startet einen schlafenden Dienst, der Besucher sieht eine Warteseite, die sich neu lädt.', en: 'The first request starts a sleeping service, and the visitor sees a waiting page that reloads itself.' },
        { de: 'Nach einer halben Stunde ohne echten Zugriff geht der Dienst wieder schlafen, abgewiesene Aufrufe zählen nicht.', en: 'After half an hour without real access the service goes back to sleep, and rejected requests do not count.' },
        { de: 'Eine Obergrenze wacher Dienste, ein Weckbudget und ein Speicherboden begrenzen das Wecken.', en: 'A limit on awake services, a wake budget and a memory floor restrict waking.' },
        { de: 'Die Überwachung prüft über einen eigenen Pfad, der antwortet und nie weckt.', en: 'Monitoring checks through a separate path that answers and never wakes anything.' },
        { de: 'Ein Wartungsmodus hält einen Dienst wach, auch ohne Zugriff.', en: 'A maintenance mode keeps a service awake even without access.' },
        { de: 'Die nginx-Konfiguration wird aus derselben Registrierdatei erzeugt, die der Wecker liest.', en: 'The nginx configuration is generated from the same registry file that the waker reads.' },
      ],
    },
  ],
};
