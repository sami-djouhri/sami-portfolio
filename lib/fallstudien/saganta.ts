import type { Fallstudie } from './typ';

const saganta: Fallstudie = {
  steckbrief: {
    beschreibung: {
      de: 'Saganta ist meine private Suite für den Alltag, mit Kalender, Aufgaben, Notizen, Projekten, Kontakten und dem Haushalt. Die Apps teilen ein Konto und reichen sich Daten weiter. Eine Notiz hängt am Termin, der Kalender plant die Aufgaben, und die Einkaufsliste entsteht aus Essensplan und Vorrat.',
      en: 'Saganta is my private suite for everyday life, with calendar, tasks, notes, projects, contacts and the household. The apps share one account and pass data on to each other. A note is attached to the appointment, the calendar schedules the tasks, and the shopping list comes out of the meal plan and the pantry.',
    },
    funktionen: [
      {
        de: '„Notiz dazu“ am Termin, an der Aufgabe, am Projekt und am Kontakt. Die Notiz erscheint danach an beiden Stellen.',
        en: '"Add a note" on an appointment, a task, a project and a contact. The note then shows up in both places.',
      },
      {
        de: '„Tag planen“ legt offene Aufgaben in freie Zeit. Der Kalender rechnet dafür mit Tagestyp, Schlafplan und Pausen.',
        en: '"Plan my day" puts open tasks into free time. The calendar works this out from the day type, the sleep plan and breaks.',
      },
      {
        de: 'Die Essensplanung schlägt nur Gerichte vor, deren Zutaten im Lager sind. Was für die gewählten Gerichte fehlt, steht von selbst auf der Einkaufsliste.',
        en: 'Meal planning only suggests dishes whose ingredients are in stock. Whatever the chosen dishes are missing goes onto the shopping list by itself.',
      },
      {
        de: 'Das Lager kennt den Marktwert von Geräten und übergibt, was verkauft werden soll, an Marktwatch.',
        en: 'The inventory knows the market value of devices and hands whatever is to be sold over to Marktwatch.',
      },
      {
        de: 'Ein Konto lässt sich mit allen Daten in allen Diensten löschen, mit Vorschau vorher.',
        en: 'An account can be deleted with all its data across all services, with a preview first.',
      },
    ],
    umfang: {
      de: 'Eine Startfläche, je Bereich ein eigener Dienst mit eigener Datenbank, dazu Apps für Android und Linux. Alle melden sich mit demselben Konto an.',
      en: 'One start page, a service with its own database for each area, plus apps for Android and Linux. All of them sign in with the same account.',
    },
    entschieden: {
      de: 'Jede Verbindung beginnt dort, wo man gerade arbeitet. Ich habe das gelernt, als eine fertige Verknüpfungsfunktion nie benutzt wurde, weil sie in der falschen App saß.',
      en: 'Every connection starts where you are working. I learned that when a finished linking feature was used zero times, because it sat in the wrong app.',
    },
    laeuft: {
      de: 'Seit Juni 2026 im täglichen Betrieb. Privat und nur im eigenen Netz erreichbar, gebaut für mehrere Konten, genutzt von einer Person.',
      en: 'In daily use since June 2026. Private and only reachable inside my own network, built for several accounts, used by one person.',
    },
  },
  problem: {
    de: 'Getrennte Apps für Termine, Aufgaben und Vorrat wissen nichts voneinander. Die Notiz zum Termin liegt in einer anderen App als der Termin. Die Aufgabenliste kennt den Tag nicht, in den die Aufgaben passen sollen. Saganta verbindet diese Bereiche, damit eine Angabe nur einmal eingetragen wird und dort wirkt, wo sie gebraucht wird.',
    en: 'Separate apps for appointments, tasks and the pantry know nothing about each other. The note about an appointment lives in a different app from the appointment. The task list does not know the day the tasks are supposed to fit into. Saganta connects these areas, so that a piece of information is entered once and takes effect where it is needed.',
  },
  approach: [
    {
      de: 'Der Knopf „Notiz dazu“ liegt als ein gemeinsamer Baustein in jeder App, im Browser und in den nativen Apps. Notiz und Verknüpfung entstehen in einem einzigen Aufruf, damit jede Notiz ihren Bezug behält, auch wenn die Verbindung abbricht.',
      en: 'The "add a note" button is one shared building block in every app, in the browser and in the native apps. Note and link are created in a single call, so that every note keeps its context, even if the connection drops.',
    },
    {
      de: 'Ein Projekt bekommt mit seiner ersten Notiz ein eigenes Notizbuch. Eine Notiz zeigt, ob die mit ihr verknüpften Aufgaben offen oder erledigt sind.',
      en: 'A project gets a notebook of its own with its first note. A note shows whether the tasks linked to it are open or done.',
    },
    {
      de: 'Beim „Tag planen“ schickt der Aufgaben-Dienst die offenen Aufgaben an den Kalender. Der Kalender kennt den Tagestyp, die freie Zeit und die Pausenregeln. Die Bettzeit rechnet er vom nächsten Morgen zurück. Er schlägt Zeiten vor und schreibt selbst nichts.',
      en: 'For "plan my day" the task service sends the open tasks to the calendar. The calendar knows the day type, the free time and the break rules. It works the bedtime back from the next morning. It proposes times and writes nothing itself.',
    },
    {
      de: 'Jeden Morgen belegt der Aufgaben-Dienst den Tag auf demselben Weg. Danach meldet er alle geplanten Zeiten an den Kalender zurück, damit dessen Gewohnheitsplanung nichts darauf legt.',
      en: 'Every morning the task service fills the day the same way. Afterwards it reports all scheduled times back to the calendar, so that its habit planning puts nothing on top of them.',
    },
    {
      de: 'Die Essensplanung liest den Vorrat aus dem Lager und bucht beim Kochen ab. Die Kochzeit eines Gerichts geht als Mahlzeit in die Tagesplanung des Kalenders.',
      en: 'Meal planning reads the stock from the inventory and books it out when cooking. The cooking time of a dish goes into the calendar’s day planning as a meal.',
    },
    {
      de: 'Die Einkaufsliste rechnet mit zwei Zulieferern. Die Essensplanung meldet fehlende Zutaten der gewählten Gerichte, das Lager meldet Waren unter Mindestbestand. Treffen beide dieselbe Ware, gilt die größere Menge. Jeder Eintrag nennt seinen Grund.',
      en: 'The shopping list works with two suppliers. Meal planning reports missing ingredients for the chosen dishes, the inventory reports goods below their minimum stock. If both hit the same item, the larger amount counts. Every entry states its reason.',
    },
    {
      de: 'Für Geräte fragt das Lager bei Marktwatch einen Marktwert aus aktuellen Festpreisen ab, erst ab drei Angeboten. Ein Gerät mit der Entscheidung „verkaufen“ geht an Marktwatch. Ist es dort verkauft, bucht das Lager den Abgang.',
      en: 'For devices, the inventory asks Marktwatch for a market value from current fixed prices, only from three offers upward. A device marked "sell" is handed to Marktwatch. Once it is sold there, the inventory books it out.',
    },
    {
      de: 'Zwischen den Diensten reist das Konto des Aufrufers mit, als kurzlebiges Token oder als signierter Kopf. Jede Datenroute ist daran gebunden. Ein Werkzeug prüft das am Quelltext, ein zweites fragt den laufenden Dienst mit zwei Konten ab.',
      en: 'Between services the caller’s account travels along, as a short-lived token or as a signed header. Every data route is bound to it. One tool checks this in the source, a second queries the running service with two accounts.',
    },
    {
      de: 'Jeder Dienst führt einen Löschplan für ein Konto. Die Startfläche zeigt zuerst, was gelöscht würde, und löscht dann in allen Diensten. Ein Test wird rot, sobald eine neue Tabelle mit Nutzerbezug im Plan fehlt.',
      en: 'Every service keeps a deletion plan for an account. The start page first shows what would be deleted and then deletes across all services. A test turns red as soon as a new table holding user data is missing from the plan.',
    },
  ],
  architecture: {
    summary: {
      de: 'Browser und native Apps melden sich beim selben Dienst an, jede Anfrage trägt danach das Konto mit. Darunter liegen die Arbeitsflächen. Kalender, Aufgaben, Projekte und Kontakte legen Notizen in den Notizen-Dienst, und der Aufgaben-Dienst plant über den Kalender. Die Haushaltskette führt von Lager und Essensplanung zur Einkaufsliste, und vom Lager zu Marktwatch.',
      en: 'Browser and native apps sign in against the same service, and every request then carries the account along. Below sit the work areas. Calendar, tasks, projects and contacts put notes into the notes service, and the task service plans through the calendar. The household chain runs from inventory and meal planning to the shopping list, and from the inventory to Marktwatch.',
    },
    tiers: [
      {
        label: { de: 'Oberflächen', en: 'Clients' },
        nodes: [
          { id: 'web', label: { de: 'Browser', en: 'Browser' }, note: { de: 'startet beim Aufruf', en: 'starts on demand' }, kind: 'edge' },
          { id: 'native', label: { de: 'Android und Linux', en: 'Android and Linux' }, note: { de: 'native Apps', en: 'native apps' }, kind: 'edge' },
        ],
      },
      {
        label: { de: 'Plattform', en: 'Platform' },
        nodes: [
          { id: 'auth', label: { de: 'Ein Konto', en: 'One account' }, note: { de: 'Sitzung und Token', en: 'session and token' }, kind: 'core' },
          { id: 'mandant', label: { de: 'Mandanten-Bindung', en: 'Tenant binding' }, note: { de: 'jede Route · Löschplan je Dienst', en: 'every route · deletion plan per service' }, kind: 'core' },
        ],
      },
      {
        label: { de: 'Arbeitsflächen', en: 'Work areas' },
        nodes: [
          { id: 'kalender', label: { de: 'Kalender', en: 'Calendar' }, note: { de: 'Tagestyp · Schlafplan · eigene Fallstudie', en: 'day type · sleep plan · own case study' }, kind: 'core' },
          { id: 'aufgaben', label: { de: 'Aufgaben', en: 'Tasks' }, note: { de: 'hält die geplante Zeit', en: 'holds the scheduled time' }, kind: 'core' },
          { id: 'projekte', label: { de: 'Projekte', en: 'Projects' }, kind: 'core' },
          { id: 'kontakte', label: { de: 'Kontakte', en: 'Contacts' }, kind: 'core' },
          { id: 'notizen', label: { de: 'Notizen', en: 'Notes' }, note: { de: 'Notizbuch je Projekt', en: 'notebook per project' }, kind: 'data' },
        ],
      },
      {
        label: { de: 'Haushalt', en: 'Household' },
        nodes: [
          { id: 'essen', label: { de: 'Essensplanung', en: 'Meal planning' }, note: { de: 'nur was da ist', en: 'only what is in stock' }, kind: 'core' },
          { id: 'lager', label: { de: 'Lager', en: 'Inventory' }, note: { de: 'Vorrat und Sachen', en: 'stock and belongings' }, kind: 'data' },
          { id: 'einkauf', label: { de: 'Einkaufsliste', en: 'Shopping list' }, note: { de: 'Grund je Eintrag', en: 'reason per entry' }, kind: 'consumer' },
          { id: 'marktwatch', label: { de: 'Marktwatch', en: 'Marktwatch' }, note: { de: 'Verkaufsstelle', en: 'point of sale' }, kind: 'consumer' },
        ],
      },
    ],
    flows: [
      { from: 'web', to: 'auth', label: { de: 'Sitzung', en: 'session' } },
      { from: 'native', to: 'auth', label: { de: 'Token', en: 'token' } },
      { from: 'auth', to: 'mandant' },
      { from: 'kalender', to: 'notizen', label: { de: 'Notiz dazu', en: 'add a note' } },
      { from: 'aufgaben', to: 'notizen', label: { de: 'Notiz dazu', en: 'add a note' } },
      { from: 'projekte', to: 'notizen', label: { de: 'Notiz dazu', en: 'add a note' } },
      { from: 'kontakte', to: 'notizen', label: { de: 'Notiz dazu', en: 'add a note' } },
      { from: 'projekte', to: 'aufgaben', label: { de: 'Projektaufgaben', en: 'project tasks' } },
      { from: 'aufgaben', to: 'kalender', label: { de: 'Tag planen · belegte Zeiten', en: 'plan my day · booked times' } },
      { from: 'essen', to: 'kalender', label: { de: 'Kochzeit', en: 'cooking time' } },
      { from: 'lager', to: 'essen', label: { de: 'Vorrat', en: 'stock' } },
      { from: 'essen', to: 'einkauf', label: { de: 'fehlende Zutaten', en: 'missing ingredients' } },
      { from: 'lager', to: 'einkauf', label: { de: 'unter Mindestbestand', en: 'below minimum' } },
      { from: 'lager', to: 'marktwatch', label: { de: 'zum Verkauf', en: 'for sale' } },
    ],
  },
  result: [
    {
      de: 'Eine Notiz entsteht am Termin, an der Aufgabe, am Projekt oder am Kontakt und ist von beiden Seiten aus zu finden.',
      en: 'A note is created on the appointment, the task, the project or the contact and can be found from both sides.',
    },
    {
      de: 'Der Tag füllt sich jeden Morgen mit offenen Aufgaben, um feste Termine, Mahlzeiten und Gewohnheiten herum.',
      en: 'Every morning the day fills with open tasks, around fixed appointments, meals and habits.',
    },
    {
      de: 'Die Einkaufsliste entsteht ohne Eingabe. Was von Hand dazukommt, steht daneben.',
      en: 'The shopping list builds itself without input. Anything added by hand sits alongside.',
    },
    {
      de: 'Browser, Android und Linux zeigen dieselben Daten unter demselben Konto.',
      en: 'Browser, Android and Linux show the same data under the same account.',
    },
  ],
  decisions: [
    {
      title: { de: 'Der Knopf gehört an die Stelle, an der man arbeitet', en: 'The button belongs where you are working' },
      body: {
        de: 'Notizen ließen sich anfangs nur in der Notizen-App mit einem Termin oder Projekt verknüpfen. Man musste dort den Termin suchen. Sechs Verknüpfungsarten waren fertig gebaut und wurden nie benutzt. Ich habe die Richtung umgedreht: der Knopf sitzt jetzt am Termin, an der Aufgabe, am Projekt und am Kontakt. Wer am Termin sitzt und etwas notieren will, braucht die Notizen-App dafür nicht mehr zu öffnen.',
        en: 'At first, notes could only be linked to an appointment or a project from inside the notes app. You had to look up the appointment there. Six kinds of link were fully built and used zero times. I turned the direction around: the button now sits on the appointment, the task, the project and the contact. Someone looking at an appointment who wants to write something down no longer has to open the notes app for it.',
      },
    },
    {
      title: { de: 'Der Kalender rechnet, der Besitzer speichert', en: 'The calendar computes, the owner stores' },
      body: {
        de: 'Der Planer im Kalender schlägt Zeiten nur vor. Gespeichert wird die Zeit im Aufgaben-Dienst, dem die Aufgabe gehört. Ich wollte für jede Angabe genau eine Stelle, an der sie stimmen muss. Auch der Tagestyp bleibt so unberührt, denn das Haus fragt ihn beim Kalender ab.',
        en: 'The planner in the calendar only proposes times. The time is stored in the task service, which owns the task. I wanted exactly one place for each piece of information where it has to be right. That also leaves the day type untouched, because the house asks the calendar for it.',
      },
    },
    {
      title: { de: 'Die ganze Liste statt einzelner Meldungen', en: 'The whole list instead of single updates' },
      body: {
        de: 'Nach jeder Änderung schickt der Aufgaben-Dienst alle künftigen geplanten Zeiten an den Kalender, im Hintergrund. Geht eine Meldung verloren, korrigiert die nächste den Stand. Eine Aufgabe ist gespeichert, bevor der Kalender antwortet.',
        en: 'After every change the task service sends all future scheduled times to the calendar, in the background. If one update gets lost, the next one corrects the state. A task is saved before the calendar answers.',
      },
    },
    {
      title: { de: 'Eingekauft wird nur für gewählte Gerichte', en: 'Shopping only for chosen dishes' },
      body: {
        de: 'Die Essensplanung füllt den Plan nachts von selbst. Hätte die Einkaufsliste dafür eingekauft, stünden dort Mengen für Gerichte, die nie jemand gewählt hat. Sie liest deshalb nur festgesteckte Gerichte und prüft, dass die Essensplanung diesen Filter auch bestätigt.',
        en: 'Meal planning fills the plan on its own overnight. Had the shopping list bought for that, it would hold amounts for dishes nobody ever chose. It therefore reads only dishes that were pinned, and checks that meal planning actually confirms this filter.',
      },
    },
    {
      title: { de: 'Eine fehlende Quelle leert die Liste nicht', en: 'A missing source does not empty the list' },
      body: {
        de: 'Antwortet das Lager oder die Essensplanung nicht, bleiben deren Einträge auf der Einkaufsliste stehen. Die Liste zeigt, seit wann die Quelle schweigt. Eine leere Antwort hätte sonst wie „alles da“ ausgesehen.',
        en: 'If the inventory or meal planning does not answer, their entries stay on the shopping list. The list shows since when the source has been silent. An empty answer would otherwise have looked like "everything is there".',
      },
    },
    {
      title: { de: 'Für mehrere Konten gebaut, obwohl eines genügt', en: 'Built for several accounts, though one is enough' },
      body: {
        de: 'Saganta hat einen Bediener. Mandantentrennung und Löschweg sind trotzdem in jedem Dienst gebaut. Ich wollte den Löschweg vor dem zweiten Konto haben, weil er später gegen gewachsene Daten gebaut werden müsste. Der Löschplan liegt beim Dienst, denn nur der kennt die Reihenfolge seiner Tabellen.',
        en: 'Saganta has one operator. Tenant separation and the deletion path are built into every service anyway. I wanted the deletion path before the second account, because later it would have to be built against data that had already grown. The deletion plan lives with the service, because only the service knows the order of its tables.',
      },
    },
    {
      title: { de: 'Nur im eigenen Netz', en: 'Only inside my own network' },
      body: {
        de: 'Bis Oktober 2026 war die Anmeldung auch aus dem Internet erreichbar. Die Suite enthält eigene Dokumente und Notizen, Termine und ein Tagebuch. Ich habe den Zugang von außen deshalb geschlossen. Kein öffentlicher Name führt mehr zu ihr.',
        en: 'Until October 2026 the sign-in could also be reached from the internet. The suite holds my own documents and notes, appointments and a journal. So I closed access from outside. No public name leads to it anymore.',
      },
    },
  ],
  metrics: [
    { label: { de: 'Tragende Verbindungen', en: 'Load-bearing connections' }, value: { de: 'Notiz dazu · Planer · Haushaltskette', en: 'add a note · planner · household chain' } },
    { label: { de: 'Notiz dazu an', en: 'Add a note on' }, value: { de: 'Termin · Aufgabe · Projekt · Kontakt', en: 'appointment · task · project · contact' } },
    { label: { de: 'Oberflächen', en: 'Surfaces' }, value: { de: 'Browser, Android, Linux mit einem Konto', en: 'browser, Android, Linux with one account' } },
    { label: { de: 'Erreichbar', en: 'Reachable' }, value: { de: 'nur im eigenen Netz', en: 'only inside my own network' } },
  ],
  timeline: [
    { when: { de: 'Juni 2026', en: 'June 2026' }, what: { de: 'Startfläche und eigene Anmeldung', en: 'Start page and own sign-in' } },
    { when: { de: 'September 2026', en: 'September 2026' }, what: { de: 'Aufgaben als eigene App, Trennung mehrerer Konten am laufenden Dienst belegt', en: 'Tasks as an app of their own, separation of several accounts proven on the running services' } },
    { when: { de: 'Oktober 2026', en: 'October 2026' }, what: { de: 'Konto löschen über alle Dienste, nur noch im eigenen Netz, „Notiz dazu“ an der Arbeitsstelle', en: 'Account deletion across all services, only inside my own network, "add a note" where the work happens' } },
    { when: { de: 'November 2026', en: 'November 2026' }, what: { de: 'Aufgaben-Dienst plant über den Kalender, Einkaufsliste aus Essensplan und Lager, Verkauf über Marktwatch', en: 'Task service plans through the calendar, shopping list from meal plan and inventory, selling through Marktwatch' } },
  ],
  limits: [
    {
      de: 'Saganta ist nur im eigenen Netz erreichbar. Das gilt auch für die Handy-Apps.',
      en: 'Saganta is only reachable inside my own network. That includes the phone apps.',
    },
    {
      de: 'Der Kalender löscht ein Konto auf eigenem Weg und läuft nicht im gemeinsamen Löschlauf mit, weil das Haus seinen Tagestyp abfragt.',
      en: 'The calendar deletes an account on its own path and is not part of the shared deletion run, because the house asks it for the day type.',
    },
    {
      de: 'Kalender, Essensplanung, Lager und Einkaufsliste sind eigene Projekte. Wer Saganta anderswo aufsetzen will, braucht sie mit.',
      en: 'Calendar, meal planning, inventory and shopping list are projects of their own. Setting Saganta up elsewhere means bringing them along.',
    },
  ],
};

export default saganta;
