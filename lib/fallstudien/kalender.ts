import type { Fallstudie } from './typ';

const kalender: Fallstudie = {
  steckbrief: {
    beschreibung: {
      de: 'Ein eigener Kalender mit Terminen, Gewohnheiten und Tagesplanung. Er legt für jeden Tag einen Tagestyp fest, und das Haus richtet sich danach. Er gehört zu Saganta und läuft im Browser, auf Android und als Linux-Programm.',
      en: 'A calendar of my own with appointments, habits and day planning. It sets a day type for every day, and the house acts on it. It is part of Saganta and runs in the browser, on Android and as a Linux program.',
    },
    funktionen: [
      {
        de: 'Ein Tagestyp je Tag nach fester Rangfolge, abrufbar über eine Schnittstelle, deren Antwortform eingefroren ist.',
        en: 'One day type per day by a fixed order of precedence, available through an interface whose response format is frozen.',
      },
      {
        de: 'Termine mit Serien und Ausnahmen, abonnierbar als iCal-Feed.',
        en: 'Appointments with recurring series and exceptions, subscribable as an iCal feed.',
      },
      {
        de: 'Ein Planer misst die freie Zeit je Tag und verteilt Gewohnheiten und Aufgaben nach Vorrang, mit Pausen dazwischen.',
        en: 'A planner measures the free time of each day and distributes habits and tasks by priority, with breaks in between.',
      },
      {
        de: 'Die Android-App zeigt ohne Netz den letzten Stand und trägt Änderungen nach, sobald die Verbindung wieder steht.',
        en: 'The Android app shows the last known state without a network and sends changes later, once the connection is back.',
      },
    ],
    umfang: {
      de: 'Ein Dienst mit eigener Datenbank, eine Zwischenschicht für Saganta, dazu Web-App, Android-App und Linux-Programm.',
      en: 'One service with its own database, a layer in front of it for Saganta, plus a web app, an Android app and a Linux program.',
    },
    entschieden: {
      de: 'Genau eine Stelle bestimmt den Tagestyp. Kalender, Planer, Apps und Haus lesen alle dort.',
      en: 'Exactly one place determines the day type. Calendar, planner, apps and house all read it there.',
    },
    laeuft: {
      de: 'Seit 2026 im Dauerbetrieb, mit getrennten Konten.',
      en: 'In continuous operation since 2026, with separate accounts.',
    },
  },
  problem: {
    de: 'Ob ein Tag ein Arbeitstag, ein Schultag, ein Urlaubstag oder ein Feiertag ist, brauchen mehrere Systeme. Das Haus richtet sein Verhalten danach. Der Planer verteilt danach die freie Zeit. Die Apps zeigen ihn an. Rechnet jedes System den Tagestyp selbst, widersprechen sie sich an den Tagen, die vom Normalen abweichen. Ein Feiertag mitten in der Woche ist so ein Tag. Hier entscheidet deshalb eine Stelle, und alle anderen fragen sie.',
    en: 'Whether a day is a work day, a school day, a holiday or a public holiday is something several systems need. The house adjusts its behaviour to it. The planner distributes free time by it. The apps display it. If every system works out the day type itself, they contradict each other on the days that differ from the usual. A public holiday in the middle of the week is such a day. So here one place decides, and all the others ask it.',
  },
  approach: [
    {
      de: 'Eine Funktion bestimmt den Tagestyp, mit der Rangfolge Feiertag vor Urlaub vor Schule vor Arbeit vor Frei. Die Tagestypen liegen als Einträge in eigenen Systemkalendern. Damit erscheinen sie in jeder Ansicht und in jedem Abo, ohne eigene Tabelle.',
      en: 'One function determines the day type, with the order public holiday before vacation before school before work before free. The day types are stored as entries in dedicated system calendars. That way they appear in every view and every subscription, without a table of their own.',
    },
    {
      de: 'Feiertage werden berechnet, auch die beweglichen über die Osterformel. Beim Start legt der Dienst sie für das laufende und das nächste Jahr an.',
      en: 'Public holidays are calculated, including the movable ones via the Easter formula. On start-up the service creates them for the current and the next year.',
    },
    {
      de: 'Die Schnittstelle hat drei Ebenen. Die erste ist der Weg des Hauses, mit Token und eingefrorener Antwortform. Die zweite bedient Integrationen im Heimnetz mit eigenem Geheimnis. Die dritte ist der Weg der Saganta-Konten, an das Konto gebunden und nur über eine vorgeschaltete Zwischenschicht erreichbar.',
      en: 'The interface has three levels. The first is the path of the house, with a token and a frozen response format. The second serves integrations inside the home network, each with its own secret. The third is the path of the Saganta accounts, bound to the account and reachable only through a layer in front of the service.',
    },
    {
      de: 'Der Planer zieht vom Tag zuerst ab, was belegt ist. Dazu zählen Termine samt Serien, die Arbeits- und Schulblöcke nach Tagestyp und geplante Aufgaben. Mahlzeiten gehen mit der Kochzeit aus der Essensplanung ein. In die verbleibende Zeit legt er Gewohnheiten nach Vorrang. Die Pause nach einem Block richtet sich nach dessen Länge. Wer morgens eine kurze Abfrage zur eigenen Verfassung beantwortet, senkt damit den Deckel für diesen Tag.',
      en: 'The planner first subtracts what is already taken from the day. That includes appointments with their series, the work and school blocks by day type and planned tasks. Meals count with the cooking time from the meal planner. Into the time that remains it places habits by priority. The break after a block depends on its length. Answering a short morning question about how one feels lowers the cap for that day.',
    },
    {
      de: 'Aufgaben liegen in einem eigenen Dienst. Er schickt dem Kalender bei jeder Änderung die ganze Liste seiner Aufgaben mit Uhrzeit. „Tag planen“ fragt den Planer nach einem Vorschlag, der nur rechnet und nichts schreibt.',
      en: 'Tasks live in a service of their own. On every change it sends the calendar the full list of its tasks that have a time. “Plan the day” asks the planner for a proposal, which only calculates and writes nothing.',
    },
    {
      de: 'Android-App und Linux-Programm teilen denselben Kotlin-Code. Die App hält den letzten Abruf als Datei vor. Änderungen ohne Netz gehen in eine Warteschlange, sind sofort sichtbar und werden später nachgetragen. Ein Widget zeigt Tagestyp und die noch kommenden Termine.',
      en: 'The Android app and the Linux program share the same Kotlin code. The app keeps the last fetch as a file. Changes made without a network go into a queue, are visible at once and are sent later. A widget shows the day type and the appointments still to come.',
    },
  ],
  architecture: {
    summary: {
      de: 'Web-App und Apps sprechen nur mit der Zwischenschicht, die das Konto prüft und signiert weitergibt. Dahinter liegt eine Engine mit Terminen, Tagestyp und Planer. Der Tagestyp entsteht aus Systemkalendern und berechneten Feiertagen und fließt in den Planer. Das Haus fragt ihn auf der ersten Ebene direkt ab. Der Aufgaben-Dienst meldet seine Belegungen von sich aus.',
      en: 'The web app and the apps talk only to the layer in front, which checks the account and passes it on signed. Behind it sits one engine with appointments, day type and planner. The day type comes from system calendars and calculated public holidays and feeds into the planner. The house queries it directly on the first level. The task service reports its bookings on its own.',
    },
    tiers: [
      {
        label: { de: 'Oberflächen', en: 'Front ends' },
        nodes: [
          { id: 'web', label: { de: 'Web-App', en: 'Web app' }, note: { de: 'in Saganta', en: 'inside Saganta' }, kind: 'consumer' },
          { id: 'apps', label: { de: 'Android und Linux', en: 'Android and Linux' }, note: { de: 'Warteschlange ohne Netz', en: 'offline queue' }, kind: 'consumer' },
          { id: 'aufgaben', label: { de: 'Aufgaben-Dienst', en: 'Task service' }, note: { de: 'eigene Datenbank', en: 'own database' }, kind: 'core' },
        ],
      },
      {
        label: { de: 'Zugang', en: 'Access' },
        nodes: [
          { id: 'bff', label: { de: 'Zwischenschicht', en: 'Front layer' }, note: { de: 'prüft Konto, signiert', en: 'checks account, signs' }, kind: 'edge' },
        ],
      },
      {
        label: { de: 'Engine', en: 'Engine' },
        nodes: [
          { id: 'termine', label: { de: 'Termine', en: 'Appointments' }, note: { de: 'Serien, je Konto getrennt', en: 'series, separated per account' }, kind: 'data' },
          { id: 'feiertage', label: { de: 'Feiertage', en: 'Public holidays' }, note: { de: 'berechnet', en: 'calculated' }, kind: 'data' },
          { id: 'tagestyp', label: { de: 'Tagestyp', en: 'Day type' }, note: { de: 'eine Funktion, feste Rangfolge', en: 'one function, fixed order' }, kind: 'core' },
          { id: 'planer', label: { de: 'Planer', en: 'Planner' }, note: { de: 'freie Zeit, Vorrang, Pausen', en: 'free time, priority, breaks' }, kind: 'core' },
        ],
      },
      {
        label: { de: 'Abnehmer', en: 'Consumers' },
        nodes: [
          { id: 'haus', label: { de: 'Haus', en: 'House' }, note: { de: 'erste Ebene, eingefroren', en: 'first level, frozen' }, kind: 'consumer' },
          { id: 'ical', label: { de: 'Kalender-Abos', en: 'Calendar subscriptions' }, note: { de: 'iCal mit Token', en: 'iCal with token' }, kind: 'consumer' },
          { id: 'push', label: { de: 'Push-Erinnerung', en: 'Push reminder' }, note: { de: 'Rückfall, wenn das Telefon schweigt', en: 'fallback when the phone is silent' }, kind: 'consumer' },
        ],
      },
    ],
    flows: [
      { from: 'web', to: 'bff' },
      { from: 'apps', to: 'bff', label: { de: 'Abruf und Nachtrag', en: 'fetch and catch-up' } },
      { from: 'bff', to: 'termine', label: { de: 'mit Konto', en: 'with account' } },
      { from: 'bff', to: 'planer', label: { de: 'Vorschlag', en: 'proposal' } },
      { from: 'aufgaben', to: 'planer', label: { de: 'ganze Liste', en: 'full list' } },
      { from: 'termine', to: 'tagestyp', label: { de: 'Systemkalender', en: 'system calendars' } },
      { from: 'feiertage', to: 'tagestyp' },
      { from: 'tagestyp', to: 'planer', label: { de: 'Arbeits- oder freier Tag', en: 'work day or free day' } },
      { from: 'tagestyp', to: 'haus', label: { de: 'Typ des Tages', en: 'type of the day' } },
      { from: 'termine', to: 'ical' },
      { from: 'planer', to: 'push' },
    ],
  },
  result: [
    {
      de: 'Haus, Planer und Apps sehen an jedem Tag denselben Tagestyp. Auch die Jahresansicht der App holt die Tagestypen eines Zeitraums aus der Engine.',
      en: 'House, planner and apps see the same day type on every day. Even the year view of the app fetches the day types of a date range from the engine.',
    },
    {
      de: 'Eine Terminänderung verschiebt die Vorschläge, die mit dem Termin kollidieren. Nachts legt der Planer die laufende und die nächste Woche neu. Angenommene und erledigte Sitzungen bleiben dabei stehen.',
      en: 'Changing an appointment moves the proposals that collide with it. At night the planner lays out the current and the next week again. Accepted and completed sessions stay where they are.',
    },
    {
      de: 'Mehrere Saganta-Konten nutzen dieselbe Engine getrennt. Geteilt sind nur die Feiertage und die leeren Systemkalender, die jedes Konto für seinen Tagestyp braucht.',
      en: 'Several Saganta accounts use the same engine separately. Only the public holidays are shared, together with the empty system calendars that every account needs for its day type.',
    },
    {
      de: 'Eine Simulation baut über Wochen erfundenen Alltag auf einer Wegwerf-Datenbank auf und prüft das Zusammenspiel. Dazu gehören Zeitumstellung, Serienausnahmen, Mandantentrennung und die Antwortform des Hauses.',
      en: 'A simulation builds weeks of invented everyday life on a throwaway database and checks how the parts work together. That includes the clock change, series exceptions, tenant separation and the response format for the house.',
    },
  ],
  decisions: [
    {
      title: { de: 'Tagestypen sind Termine', en: 'Day types are appointments' },
      body: { de: 'Ein Arbeitstag oder ein Urlaub ist ein Eintrag in einem eigenen Systemkalender. Ich wollte keine zweite Datenhaltung neben den Terminen. So zeigt jede Kalenderansicht den Tagestyp ohne Zusatzlogik, und die Überschneidungsprüfung ist für Ganztags- und Zeiteinträge dieselbe.', en: 'A work day or a holiday is an entry in a dedicated system calendar. I did not want a second store next to the appointments. That way every calendar view shows the day type without extra logic, and the overlap check is the same for all-day and timed entries.' },
    },
    {
      title: { de: 'Die Antwort für das Haus ist eingefroren', en: 'The response for the house is frozen' },
      body: { de: 'Am Tagestyp hängt das Verhalten des Hauses. Eine umbenannte Antwort ändert dieses Verhalten, ohne dass ein Fehler erscheint. Die erste Ebene wird deshalb nur erweitert, nie umgebaut. Vor jedem Ausrollen werden die Tagestypen für heute und morgen notiert und danach verglichen.', en: 'The behaviour of the house depends on the day type. A renamed response changes that behaviour without any error showing up. The first level is therefore only ever extended, never rebuilt. Before every rollout the day types for today and tomorrow are noted and compared afterwards.' },
    },
    {
      title: { de: 'Lieber ein Fehler als ein falscher freier Tag', en: 'An error rather than a wrong free day' },
      body: { de: 'Ein Tagestyp, der verloren geht, sieht von außen wie ein freier Tag aus. Das ist eine plausible Antwort, und genau so blieb einmal ein Fehler wochenlang unbemerkt. Seitdem bekommt jeder Tagestyp ausdrücklich einen Besitzer. Fehlt der, antwortet der Dienst mit einem Fehler und legt keinen Eintrag an. Geprüft wird der Tagestyp nur über denselben Weg, den das Haus nimmt.', en: 'A day type that gets lost looks like a free day from the outside. That is a plausible answer, and that is exactly how a fault once went unnoticed for weeks. Since then every day type gets an explicit owner. If the owner is missing, the service answers with an error and creates no entry. The day type is checked only through the same path the house uses.' },
    },
    {
      title: { de: 'Eine Engine, kein zweiter Kalender', en: 'One engine, no second calendar' },
      body: { de: 'Für Saganta lag eine Abspaltung als eigener Kalender nahe. Ich wollte keine zwei Kalender pflegen. Die Engine wurde stattdessen mandantenfähig, Saganta führt sie, und das Haus hängt als Abnehmer an einem festen Vertrag.', en: 'For Saganta, splitting off a separate calendar was the obvious route. I did not want to maintain two calendars. Instead the engine became multi-tenant, Saganta owns it, and the house is attached as a consumer through a fixed contract.' },
    },
    {
      title: { de: 'Der Aufgaben-Dienst meldet die ganze Liste', en: 'The task service reports the full list' },
      body: { de: 'Bei jeder Änderung kommt die vollständige Liste der geplanten Aufgaben, und sie ersetzt den Bestand dieser Quelle. Eine Meldung, die unterwegs verloren geht, heilt mit der nächsten.', en: 'Every change brings the complete list of planned tasks, and it replaces what is stored for that source. A message lost on the way is repaired by the next one.' },
    },
    {
      title: { de: 'Erinnerungen mit Ablaufdatum', en: 'Reminders with an expiry date' },
      body: { de: 'Die App stellt Erinnerungen selbst auf dem Telefon und meldet dem Dienst, bis wann sie das tut. Solange diese Quittung gilt, schweigt die Push-Erinnerung des Servers. Ich wollte dafür keinen Schalter. Fällt das Telefon aus, läuft die Quittung ab, und der Server erinnert wieder.', en: 'The app sets reminders on the phone itself and tells the service until when it will do so. While that acknowledgement is valid, the server’s push reminder stays silent. I did not want a switch for this. If the phone drops out, the acknowledgement expires and the server reminds again.' },
    },
  ],
  metrics: [
    { label: { de: 'Rangfolge', en: 'Order of precedence' }, value: { de: 'Feiertag · Urlaub · Schule · Arbeit · Frei', en: 'public holiday · vacation · school · work · free' } },
    { label: { de: 'Schnittstelle', en: 'Interface' }, value: { de: 'drei Ebenen, die erste eingefroren', en: 'three levels, the first frozen' } },
    { label: { de: 'Oberflächen', en: 'Front ends' }, value: { de: 'Browser · Android · Linux', en: 'browser · Android · Linux' } },
    { label: { de: 'Im Betrieb', en: 'In operation' }, value: { de: 'seit März 2026', en: 'since March 2026' } },
  ],
  timeline: [
    { when: { de: 'März 2026', en: 'March 2026' }, what: { de: 'Dienst mit Tagestyp, berechneten Feiertagen und Gewohnheitsplaner', en: 'Service with day type, calculated public holidays and habit planner' } },
    { when: { de: 'Juni 2026', en: 'June 2026' }, what: { de: 'Abruf für die Android-App, Tagesziele', en: 'Fetch endpoint for the Android app, daily goals' } },
    { when: { de: 'Juli 2026', en: 'July 2026' }, what: { de: 'Trennung nach Konten, Serientermine', en: 'Separation by account, recurring appointments' } },
    { when: { de: 'August 2026', en: 'August 2026' }, what: { de: 'Eine Engine statt Abspaltung, Vertrag in drei Ebenen, Simulation', en: 'One engine instead of a split, contract in three levels, simulation' } },
    { when: { de: 'Oktober 2026', en: 'October 2026' }, what: { de: 'Tagestyp für Zeiträume, Pflicht zum Besitzer', en: 'Day type for date ranges, owner made mandatory' } },
    { when: { de: 'November 2026', en: 'November 2026' }, what: { de: 'Planer mit freier Zeit, Pausen und Vorrang, Aufgaben aus eigenem Dienst, nächtliche Neuplanung', en: 'Planner with free time, breaks and priority, tasks from their own service, nightly replanning' } },
  ],
  limits: [
    {
      de: 'Das Haus übernimmt bisher nur den Typ des Tages. Die Uhrzeiten eines Arbeits- oder Schultags liefert die Schnittstelle schon mit, das Haus kennt sie aber noch fest eingestellt.',
      en: 'So far the house only takes over the type of the day. The interface already delivers the times of a work or school day, but the house still has them set as fixed values.',
    },
    {
      de: 'Push-Erinnerungen und morgendliche Hinweise laufen nur für das Hauptkonto. Weitere Konten bekommen die Planung, aber keine Push-Nachrichten, weil es dafür je Konto ein eigenes Ziel bräuchte.',
      en: 'Push reminders and morning notices only run for the main account. Other accounts get the planning but no push messages, because that would need a separate target per account.',
    },
    {
      de: 'Die Feiertage werden für ein Bundesland berechnet. Für ein anderes müsste die Liste der festen Tage angepasst werden.',
      en: 'The public holidays are calculated for one federal state. Another state would need its list of fixed days adjusted.',
    },
  ],
};

export default kalender;
