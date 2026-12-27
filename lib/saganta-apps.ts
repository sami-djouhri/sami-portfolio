import type { Locale } from './i18n/config';

export type AppSymbol =
  | 'kalender'
  | 'aufgaben'
  | 'kontakte'
  | 'notizen'
  | 'post'
  | 'news'
  | 'projectdeck'
  | 'tagebuch'
  | 'fitness'
  | 'mealprep'
  | 'lager'
  | 'einkaufsliste'
  | 'finanzen'
  | 'medien'
  | 'wissen'
  | 'bibliothek'
  | 'karten'
  | 'schach';

export type Plattform = 'web' | 'android' | 'linux';

export interface Paar {
  de: string;
  en: string;
}

export interface Verbindung extends Paar {
  /** Kennungen der Apps, mit denen diese Verbindung besteht. */
  mit: string[];
}

export interface SagantaApp {
  id: string;
  name: string;
  nameEn?: string;
  symbol: AppSymbol;
  /** Farbe der App, aus den Kategoriefarben von Saganta (dunkles Thema). */
  farbe: string;
  kurz: Paar;
  satz: Paar;
  funktionen: { de: string[]; en: string[] };
  verbindungen: Verbindung[];
  plattformen: Plattform[];
  stack: string[];
  /** Bestehende Arbeit in lib/projects.ts, die diese App traegt. */
  arbeit?: string;
}

const SHELL = ['SvelteKit', 'FastAPI', 'SQLite'];

export const SAGANTA_APPS: SagantaApp[] = [
  {
    id: 'kalender',
    name: 'Kalender',
    nameEn: 'Calendar',
    symbol: 'kalender',
    farbe: '#7aa2ff',
    arbeit: 'kalender',
    kurz: {
      de: 'Termine, Tagesplanung und Gewohnheiten, mit dem Tagestyp, nach dem sich Haus und Apps richten.',
      en: 'Appointments, day planning and habits, with the day type that the house and the apps follow.',
    },
    satz: {
      de: 'Termine planen und den Tag einteilen. Der Kalender zeigt auch, wie viel Energie heute da ist und wie viel davon schon verplant ist.',
      en: 'Plan appointments and divide up the day. The calendar also shows how much energy there is today and how much of it is already booked.',
    },
    funktionen: { de: [], en: [] },
    verbindungen: [
      { de: 'Geburtstage aus Kontakte stehen im Kalender', en: 'Birthdays from Contacts show up in the calendar', mit: ['kontakte'] },
      { de: 'Fristen aus Post und Artikel aus Nachrichten lassen sich übernehmen', en: 'Deadlines from Mail and articles from News can be added', mit: ['post', 'news'] },
    ],
    plattformen: ['web', 'android'],
    stack: [],
  },
  {
    id: 'aufgaben',
    name: 'Aufgaben',
    nameEn: 'Tasks',
    symbol: 'aufgaben',
    farbe: '#ffb000',
    kurz: {
      de: 'Eine Aufgabenliste mit dem Blick auf heute. Sie zeigt, was fällig ist und was liegen bleibt, und wann es in den Tag passt.',
      en: 'A task list focused on today. It shows what is due and what keeps slipping, and when it fits into the day.',
    },
    satz: {
      de: 'Eine Aufgabenliste für heute. Sie zeigt, was fällig ist und was liegen bleibt, und plant die Aufgaben in die freie Zeit des Tages.',
      en: 'A task list for today. It shows what is due and what keeps slipping, and fits the tasks into the free time of the day.',
    },
    funktionen: {
      de: [
        '„Heute“ nach überfällig, heute fällig und heute eingeplant geordnet, mit Anzeige, wie voll der Tag ist',
        '„Tag planen“ rechnet Uhrzeiten für die Aufgaben vor und begründet jede, übernommen wird erst auf Knopfdruck',
        'Schnell erfassen mit Priorität, Dauer und Projekt',
        'Verschieben auf morgen oder nächste Woche, und ein Hinweis bei Aufgaben, die immer wieder verschoben werden',
        'Tagesziele mit Priorität A, B und C',
        'Alle Aufgaben mit Suche und Filtern, dazu Erledigt und nach Projekt',
      ],
      en: [
        '“Today” sorted into overdue, due today and scheduled for today, with a gauge for how full the day is',
        '“Plan the day” proposes times for the tasks and explains each one; nothing is applied until you press the button',
        'Quick capture with priority, duration and project',
        'Postpone to tomorrow or next week, and a hint for tasks that keep being postponed',
        'Daily goals with priority A, B and C',
        'All tasks with search and filters, plus done and by project',
      ],
    },
    verbindungen: [
      { de: 'Projekte kommen aus der App Projekte', en: 'Projects come from the Projects app', mit: ['projectdeck'] },
      { de: 'An jeder Aufgabe lässt sich eine Notiz anlegen oder anhängen', en: 'Every task can get a new or an existing note', mit: ['notizen'] },
      { de: '„Tag planen“ fragt den Kalender nach freier Zeit, die geplanten Zeiten gehen an ihn zurück', en: '“Plan the day” asks the calendar for free time, and the scheduled times go back to it', mit: ['kalender'] },
    ],
    plattformen: ['web', 'android'],
    stack: [...SHELL, 'Kotlin'],
  },
  {
    id: 'kontakte',
    name: 'Kontakte',
    nameEn: 'Contacts',
    symbol: 'kontakte',
    farbe: '#ff8fa3',
    kurz: {
      de: 'Ein Adressbuch mit Telefon, Mail und Adresse, das an Geburtstage und Jahrestage denkt.',
      en: 'An address book with phone, mail and address that remembers birthdays and anniversaries.',
    },
    satz: {
      de: 'Ein Adressbuch, das an Geburtstage und Jahrestage denkt.',
      en: 'An address book that remembers birthdays and anniversaries.',
    },
    funktionen: {
      de: [
        'Kontakte mit Telefon, Mail, Adresse, Gruppe, Geburtstag und Notiz',
        'Eigene Jahrestage, etwa der Hochzeitstag',
        'Die Startseite zeigt Geburtstage und Jahrestage der nächsten 30 Tage',
        'Suche über Name, Nummer, Mail und Ort, Filter nach Gruppe',
        'Ein Papierkorb, aus dem sich Gelöschtes zurückholen lässt',
      ],
      en: [
        'Contacts with phone, mail, address, group, birthday and note',
        'Custom anniversaries, such as a wedding day',
        'The start page shows birthdays and anniversaries of the next 30 days',
        'Search by name, number, mail and place, filter by group',
        'A bin from which deleted entries can be restored',
      ],
    },
    verbindungen: [
      { de: 'Geburtstage und Jahrestage stehen im Kalender, mit Erinnerung am Tag und drei Tage vorher', en: 'Birthdays and anniversaries appear in the calendar, with a reminder on the day and three days before', mit: ['kalender'] },
      { de: 'Unter jedem Kontakt stehen seine Notizen', en: 'Each contact lists its notes', mit: ['notizen'] },
      { de: 'Die Wohnorte sind eine eigene Ebene in Karten', en: 'Home towns are a layer of their own in Maps', mit: ['karten'] },
    ],
    plattformen: ['web', 'android'],
    stack: [...SHELL, 'Kotlin'],
  },
  {
    id: 'notizen',
    name: 'Notizen',
    nameEn: 'Notes',
    symbol: 'notizen',
    farbe: '#b5c76a',
    kurz: {
      de: 'Notizen in Markdown, geordnet in Notizbüchern, verknüpft mit Terminen, Aufgaben, Projekten und Kontakten.',
      en: 'Notes in Markdown, organised in notebooks, linked to appointments, tasks, projects and contacts.',
    },
    satz: {
      de: 'Notizen in Markdown, geordnet in Notizbüchern und mit Tags, verknüpft mit allem, worauf sie sich beziehen.',
      en: 'Notes in Markdown, organised in notebooks and with tags, linked to whatever they refer to.',
    },
    funktionen: {
      de: [
        'Volltextsuche über Titel, Text und Tags',
        'Notizbücher und Tags',
        'Anheften, archivieren, Anhänge hochladen',
        'Teilen per Link mit Ablaufdatum, Passwort oder einmaligem Abruf, auf Wunsch im Browser verschlüsselt',
        'Übersicht aller geteilten Links, jeder einzeln widerrufbar',
      ],
      en: [
        'Full-text search across title, text and tags',
        'Notebooks and tags',
        'Pin, archive, upload attachments',
        'Share by link with an expiry date, a password or a single view, encrypted in the browser if wanted',
        'An overview of all shared links, each one revocable',
      ],
    },
    verbindungen: [
      { de: 'Eine Notiz lässt sich mit Termin, Aufgabe, Projekt, Kontakt oder Brief verknüpfen', en: 'A note can be linked to an appointment, task, project, contact or letter', mit: ['kalender', 'aufgaben', 'projectdeck', 'kontakte', 'post'] },
      { de: 'Umgekehrt entsteht eine Notiz direkt am Termin, an der Aufgabe oder am Projekt', en: 'The other way round, a note can be started right on the appointment, the task or the project', mit: ['kalender', 'aufgaben', 'projectdeck'] },
    ],
    plattformen: ['web', 'android'],
    stack: [...SHELL, 'Kotlin'],
  },
  {
    id: 'post',
    name: 'Post',
    nameEn: 'Mail',
    symbol: 'post',
    farbe: '#e0956b',
    kurz: {
      de: 'Ein Eingang für Briefe auf Papier. Die Briefe werden eingescannt und sind durchsuchbar, Verträge und Fristen sind mit erfasst.',
      en: 'An inbox for paper letters. The letters are scanned and searchable, and contracts and deadlines are recorded as well.',
    },
    satz: {
      de: 'Ein Eingang für die Briefe, die auf Papier kommen und eingescannt werden.',
      en: 'An inbox for the letters that arrive on paper and get scanned.',
    },
    funktionen: {
      de: [
        'Briefe scannen oder hochladen, die Texterkennung macht sie durchsuchbar',
        'Suche über Betreff und Absender und im erkannten Text',
        'Verträge und Fristen: Kündigungsfrist und Monatsbetrag auf einen Blick',
        'Briefe archivieren oder in 7, 14, 30 oder 90 Tagen wieder vorlegen lassen',
      ],
      en: [
        'Scan or upload letters, text recognition makes them searchable',
        'Search by subject, sender and in the recognised text',
        'Contracts and deadlines: notice period and monthly amount at a glance',
        'Archive letters or have them come back in 7, 14, 30 or 90 days',
      ],
    },
    verbindungen: [
      { de: '„Frist in den Kalender“ trägt eine Kündigungsfrist als Termin ein', en: '“Deadline to calendar” adds a notice period as an appointment', mit: ['kalender'] },
      { de: 'Briefe lassen sich mit Notizen verknüpfen', en: 'Letters can be linked to notes', mit: ['notizen'] },
    ],
    plattformen: ['web', 'android'],
    stack: SHELL,
  },
  {
    id: 'news',
    name: 'Nachrichten',
    nameEn: 'News',
    symbol: 'news',
    farbe: '#6cc6f0',
    kurz: {
      de: 'Nachrichten aus selbst gewählten Quellen und jeden Morgen ein Briefing, zum Lesen oder Anhören.',
      en: 'News from sources of my own choosing and a briefing every morning, to read or to listen to.',
    },
    satz: {
      de: 'Nachrichten aus selbst gewählten Quellen, und jeden Morgen ein Briefing, das man lesen oder anhören kann.',
      en: 'News from sources of my own choosing, and every morning a briefing to read or to listen to.',
    },
    funktionen: {
      de: [
        'Artikel nach Thema filtern, merken, als gelesen markieren',
        'Ein tägliches Briefing nach eigenen Themen und dem eigenen Ort',
        'Jeder Punkt im Briefing lässt sich abhaken oder mit „mehr davon“ und „weniger davon“ bewerten',
        'Das Briefing als Sprachfassung, auch als privater Podcast-Feed',
        'Anbindung an Home Assistant, etwa für die Ansage am Morgen',
      ],
      en: [
        'Filter articles by topic, save them, mark them as read',
        'A daily briefing on my own topics and for my own location',
        'Every item in the briefing can be ticked off or rated “more like this” and “less like this”',
        'The briefing as an audio version, also as a private podcast feed',
        'Connected to Home Assistant, for example for the morning announcement',
      ],
    },
    verbindungen: [
      { de: '„Im Kalender notieren“ am Artikel und im Briefing', en: '“Note in calendar” on the article and in the briefing', mit: ['kalender'] },
    ],
    plattformen: ['web', 'android'],
    stack: SHELL,
  },
  {
    id: 'projectdeck',
    name: 'Projekte',
    nameEn: 'Projects',
    symbol: 'projectdeck',
    farbe: '#b48cff',
    kurz: {
      de: 'Eine Übersicht über eigene Projekte mit Unterprojekten, nächsten Schritten, Logbuch und der Zeit, die sie kosten.',
      en: 'An overview of my own projects with sub-projects, next steps, a log and the time they take.',
    },
    satz: {
      de: 'Eine Übersicht über eigene Projekte. Sie zeigt, wo jedes steht, was als Nächstes ansteht und wie viel Zeit es kostet.',
      en: 'An overview of my own projects. It shows where each one stands, what comes next and how much time it takes.',
    },
    funktionen: {
      de: [
        'Startseite mit allen Projekten und offenen Punkten, die dringendsten zuerst',
        'Unterprojekte, auch unter mehreren Oberprojekten, als Baum gegliedert',
        'Je Projekt Aufgaben, Logbuch, Zeitleiste, angeheftete Kontakte und Notizen',
        'Wochenbudget in Stunden, gezählt aus Terminen und erledigten Aufgaben',
      ],
      en: [
        'Home page with every project and its open items, the most urgent first',
        'Sub-projects, also under several parent projects, arranged as a tree',
        'Per project: tasks, log, timeline, pinned contacts and notes',
        'Weekly budget in hours, counted from appointments and finished tasks',
      ],
    },
    verbindungen: [
      { de: '„Zeit einplanen“ legt einen Termin für das Projekt im Kalender an', en: '“Schedule time” creates an appointment for the project in the calendar', mit: ['kalender'] },
      { de: 'Am Projekt legt „Notiz dazu“ eine verknüpfte Notiz an', en: '“Add note” on the project creates a linked note', mit: ['notizen'] },
      { de: 'Die Projekte stehen auch in der Aufgaben-App zur Auswahl', en: 'The projects can also be picked in the task app', mit: ['aufgaben'] },
    ],
    plattformen: ['web', 'android'],
    stack: [...SHELL, 'Kotlin'],
  },
  {
    id: 'tagebuch',
    name: 'Tagebuch',
    nameEn: 'Journal',
    symbol: 'tagebuch',
    farbe: '#f178c8',
    kurz: {
      de: 'Ein Tagebuch, das der Server nicht lesen kann: jeder Eintrag wird im Browser verschlüsselt.',
      en: 'A journal the server cannot read: every entry is encrypted in the browser.',
    },
    satz: {
      de: 'Ein Tagebuch, das der Server nicht lesen kann. Jeder Eintrag wird im Browser verschlüsselt, bevor er gespeichert wird.',
      en: 'A journal the server cannot read. Every entry is encrypted in the browser before it is stored.',
    },
    funktionen: {
      de: [
        'Eine Schreibfläche je Tag, vor und zurück blättern',
        'Stimmung, Energie und Schlaf auf einer Skala',
        'Eine Jahresleiste zeigt, an welchen Tagen geschrieben wurde',
        'Suche über das Jahr, sie läuft im Browser',
        'Passphrase und Wiederherstellungsschlüssel. Gehen beide verloren, ist kein Eintrag mehr lesbar, auch nicht vom Betreiber',
      ],
      en: [
        'One writing surface per day, page back and forth',
        'Mood, energy and sleep on a scale',
        'A year strip shows on which days something was written',
        'Search across the year, running in the browser',
        'Passphrase and recovery key. If both are lost, no entry can be read, not even by the operator',
      ],
    },
    verbindungen: [
      { de: 'Tagestyp und Termine des Tages stehen als Erinnerung daneben und werden nicht mitgespeichert', en: 'The day type and the day’s appointments are shown alongside as a reminder and are not stored with the entry', mit: ['kalender'] },
      { de: 'Stimmung, Energie und Schlaf gehen an den Kalender, der Text bleibt im Tagebuch', en: 'Mood, energy and sleep go to the calendar, the text stays in the journal', mit: ['kalender'] },
    ],
    plattformen: ['web'],
    stack: SHELL,
  },
  {
    id: 'fitness',
    name: 'Fitness',
    symbol: 'fitness',
    farbe: '#8fe3a0',
    kurz: {
      de: 'Krafttraining Satz für Satz erfassen und sehen, was es bringt, mit Plänen, Rekorden und einem Körpermodell.',
      en: 'Log strength training set by set and see what it does, with plans, records and a body model.',
    },
    satz: {
      de: 'Krafttraining erfassen und sehen, was es bringt.',
      en: 'Log strength training and see what it does.',
    },
    funktionen: {
      de: [
        'Training nach Plan oder frei, Satz für Satz, mit Pausenuhr',
        'Trainingspläne mit Sätzen, Wiederholungen und Pausen',
        'Ein Körpermodell in 3D, gefärbt danach, welche Muskeln erholt sind',
        'Sätze und Volumen je Woche, Trainingstage, Rekorde und Schritte',
        'Je Übung der Verlauf der Maximalkraft',
        'Körpergewicht und Maße im Verlauf',
      ],
      en: [
        'Train by plan or freely, set by set, with a rest timer',
        'Training plans with sets, reps and rests',
        'A 3D body model, coloured by which muscles have recovered',
        'Sets and volume per week, training days, records and steps',
        'The course of maximum strength per exercise',
        'Body weight and measurements over time',
      ],
    },
    verbindungen: [
      { de: 'Zeigt die Tagesziele aus MealPrep und meldet dorthin, wie aktiv der Tag war', en: 'Shows the daily targets from MealPrep and reports back how active the day was', mit: ['mealprep'] },
      { de: 'Kennt den Tagestyp aus dem Kalender', en: 'Knows the day type from the calendar', mit: ['kalender'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['React', 'FastAPI', 'SQLite', 'Kotlin'],
  },
  {
    id: 'mealprep',
    name: 'MealPrep',
    symbol: 'mealprep',
    farbe: '#ff7a00',
    kurz: {
      de: 'Mahlzeiten für die Woche planen, passend zu den eigenen Zielen und zu dem, was schon im Haus ist.',
      en: 'Plan the week’s meals to fit my own goals and what is already in the house.',
    },
    satz: {
      de: 'Mahlzeiten für die Woche planen, passend zu den eigenen Zielen und zu dem, was schon im Haus ist.',
      en: 'Plan the meals for the week, matched to my own goals and to what is already in the house.',
    },
    funktionen: {
      de: [
        'Wochenplan mit Kalorien und Eiweiß je Tag',
        'Jede Mahlzeit bestätigen oder gegen ein anderes Rezept tauschen, die Vorschläge zeigen, was dafür fehlt',
        'Rezepte anlegen und suchen',
        'Ein Profil mit Tagesbedarf, Allergien und Zutaten, die nie vorkommen sollen',
      ],
      en: [
        'Weekly plan with calories and protein per day',
        'Confirm each meal or swap it for another recipe; the suggestions show what is missing for it',
        'Create and search recipes',
        'A profile with daily needs, allergies and ingredients that should never appear',
      ],
    },
    verbindungen: [
      { de: 'Fehlende Zutaten der gewählten Gerichte gehen an die Einkaufsliste', en: 'Missing ingredients for the chosen meals go to the shopping list', mit: ['einkaufsliste'] },
      { de: 'Liest den Vorrat aus dem Lager und markiert beim Kochen den ältesten Posten als angebrochen', en: 'Reads the supplies from Stock and marks the oldest item as opened when cooking', mit: ['lager'] },
      { de: '„Was muss diese Woche weg?“ zeigt Vorräte, die bald ablaufen', en: '“What has to go this week?” shows supplies that expire soon', mit: ['lager'] },
      { de: 'Kennt das Training aus Fitness und den Tagestyp aus dem Kalender', en: 'Knows the training from Fitness and the day type from the calendar', mit: ['fitness', 'kalender'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['FastAPI', 'SQLite', 'Kotlin'],
  },
  {
    id: 'lager',
    name: 'Lager',
    nameEn: 'Stock',
    symbol: 'lager',
    farbe: '#4fd1c5',
    kurz: {
      de: 'Was im Haus ist, wo es liegt und was bald abläuft. Vorräte, Technik und Bücher werden per Strichcode gebucht.',
      en: 'What is in the house, where it is and what expires soon. Supplies, tech and books are booked by barcode.',
    },
    satz: {
      de: 'Was im Haus ist, wo es liegt, und was bald abläuft.',
      en: 'What is in the house, where it is, and what expires soon.',
    },
    funktionen: {
      de: [
        'Bereiche von Lebensmitteln über Hausapotheke bis Garten, jeder mit seiner eigenen Frist',
        'Einbuchen als Lauf: ein Strichcode nach dem anderen, Menge, Frist und Preis stehen als Vorschlag da',
        '„Bald ablaufend“ auf der Startseite, Abgelaufenes lässt sich auf einmal ausbuchen',
        'Plätze als Raum, Regal, Fach und Kiste, mit gedrucktem Etikett je Platz',
        'Technik und Sachen mit Foto und Kaufpreis',
        'Ein Bücherregal: erst das Fach scannen, dann die ISBN eines Buchs nach dem anderen',
        'Statistik über Ausgaben, den Preis je Laden und Verlust, dazu die Inventur',
      ],
      en: [
        'Areas from food to medicine cabinet to garden, each with its own kind of expiry',
        'Booking in as a run: one barcode after the other, quantity, expiry and price are pre-filled',
        '“Expiring soon” on the start page, expired items can be booked out in one go',
        'Places as room, shelf, compartment and box, with a printed label for each place',
        'Tech and belongings with photo and purchase price',
        'A bookshelf: scan the compartment first, then one ISBN after the other',
        'Statistics on spending, price per shop and waste, plus stocktaking',
      ],
    },
    verbindungen: [
      { de: 'Mindestbestand und Kaufpreise füllen die Einkaufsliste', en: 'Minimum stock and purchase prices fill the shopping list', mit: ['einkaufsliste'] },
      { de: 'Titel und Jahr von Büchern und Filmen kommen aus Medien, bei Büchern auch Autor und Verlag', en: 'Title and year of books and films come from Media, and for books also author and publisher', mit: ['medien'] },
      { de: 'MealPrep plant mit dem Bestand', en: 'MealPrep plans with what is in stock', mit: ['mealprep'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['React', 'FastAPI', 'SQLite', 'Kotlin'],
  },
  {
    id: 'einkaufsliste',
    name: 'Einkaufsliste',
    nameEn: 'Shopping list',
    symbol: 'einkaufsliste',
    farbe: '#ffe14d',
    kurz: {
      de: 'Eine Einkaufsliste, die zum großen Teil von selbst entsteht, aus Vorrat und Essensplan, mit geschätztem Preis.',
      en: 'A shopping list that largely writes itself, from stock and meal plan, with an estimated price.',
    },
    satz: {
      de: 'Eine Einkaufsliste, die zum großen Teil von selbst entsteht.',
      en: 'A shopping list that largely writes itself.',
    },
    funktionen: {
      de: [
        'Frei eintippen mit Menge, etwa „2 Milch, 500 g Hack“, die Warengruppe wählt die Liste selbst',
        'Beim Tippen kommen passende Produkte aus dem Lager als Vorschlag',
        'Was unter den Mindestbestand fällt oder einem geplanten Gericht fehlt, steht von selbst auf der Liste',
        'Nach Warengruppen sortiert, je Zeile ein geschätzter Preis mit dem Laden des Tiefstpreises',
        'Abgehaktes liegt „Im Korb“, Weggewischtes lässt sich sofort zurückholen',
      ],
      en: [
        'Type freely with quantities, such as “2 milk, 500 g mince”, and the list picks the aisle itself',
        'While typing, matching products from Stock are suggested',
        'Whatever drops below minimum stock or is missing for a planned meal appears on the list by itself',
        'Sorted by aisle, each line with an estimated price and the shop with the lowest price',
        'Ticked items sit “in the basket”, swiped-away items can be brought back right away',
      ],
    },
    verbindungen: [
      { de: 'Mindestbestand, Verbrauch und Kaufpreise kommen aus dem Lager', en: 'Minimum stock, consumption and purchase prices come from Stock', mit: ['lager'] },
      { de: 'Fehlende Zutaten kommen aus dem Wochenplan von MealPrep', en: 'Missing ingredients come from the MealPrep weekly plan', mit: ['mealprep'] },
      { de: 'Zeigt, wie viel vom Budget für Lebensmittel in Finanzen diesen Monat übrig ist', en: 'Shows how much of the food budget in Finances is left this month', mit: ['finanzen'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['React', 'FastAPI', 'SQLite', 'Kotlin'],
  },
  {
    id: 'finanzen',
    name: 'Finanzen',
    nameEn: 'Finances',
    symbol: 'finanzen',
    farbe: '#9ad17a',
    kurz: {
      de: 'Ein Haushaltsbuch, das nach vorn rechnet: was der Monat erlaubt und wohin das Vermögen läuft.',
      en: 'A household ledger that looks ahead: what the month allows and where wealth is heading.',
    },
    satz: {
      de: 'Ein Haushaltsbuch, das nach vorn rechnet: was der Monat erlaubt und wohin das Vermögen läuft.',
      en: 'A household ledger that looks ahead: what the month allows and where wealth is heading.',
    },
    funktionen: {
      de: [
        'Die Seite „Lage“ zeigt, was Aufmerksamkeit braucht, und warnt vor Kündigungsfristen',
        'Buchungen von Hand oder ein Kontoauszug als CSV',
        'Budgets je Kategorie mit Ober- und Untergrenze, Reste lassen sich ansparen',
        'Eine Vermögensprognose als Korridor für 1 bis 10 Jahre, auf Wunsch mit einem Was-wäre-wenn',
        'Eine Wunschliste, die sagt, ab wann der Überschuss einen Wunsch bezahlt',
        'Depot, Schulden, Sachwerte und verliehenes Geld',
        'Ein Jahresrückblick: wohin das Gehalt ging',
      ],
      en: [
        'The “Situation” page shows what needs attention and warns about notice periods',
        'Bookings by hand or a bank statement as CSV',
        'Budgets per category with upper and lower limits, leftovers can be saved up',
        'A wealth forecast as a corridor for 1 to 10 years, with a what-if if wanted',
        'A wish list that says when the surplus will pay for a wish',
        'Portfolio, debts, assets and money lent out',
        'A yearly review: where the salary went',
      ],
    },
    verbindungen: [
      { de: 'Gibt der Einkaufsliste den Rest des Lebensmittel-Budgets', en: 'Hands the rest of the food budget to the shopping list', mit: ['einkaufsliste'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['FastAPI', 'SQLite', 'Kotlin'],
  },
  {
    id: 'medien',
    name: 'Medien',
    nameEn: 'Media',
    symbol: 'medien',
    farbe: '#ff5a4e',
    kurz: {
      de: 'Eine Sammlung von Filmen, Serien, Büchern, Spielen und Musik. Sie zeigt, was da ist, was fehlt und was gefällt.',
      en: 'A collection of films, series, books, games and music. It shows what is there, what is missing and what I like.',
    },
    satz: {
      de: 'Eine Sammlung von Filmen, Serien, Büchern, Spielen und Musik, mit dem Bestand, den Lücken und einer eigenen Rangliste.',
      en: 'A collection of films, series, books, games and music, with the stock, the gaps and a ranking of my own.',
    },
    funktionen: {
      de: [
        'Die Startseite zeigt, was gerade zu tun ist',
        '„Fehlt noch“: was in die Sammlung soll, getrennt nach physisch und digital, bei Serien je Staffel',
        'Je Titel festlegen, ob er physisch, digital oder in beiden Formen da sein soll',
        'Bücher im eigenen Katalog im Haus nachschlagen',
        'Eine Rangliste aus Duellen zwischen zwei Titeln und einem Stapel mit vier Antworten',
        'Ein Nachschlagewerk für Filme und Serien, offline, mit Seiten für Werke und Personen',
        '„Aussortieren“ schlägt Stücke vor, die gehen könnten',
      ],
      en: [
        'The start page shows what needs doing right now',
        '“Still missing”: what should join the collection, split into physical and digital, per season for series',
        'Decide per title whether it should be there physically, digitally or both',
        'Look books up in the catalogue in the house',
        'A ranking built from duels between two titles and a stack with four answers',
        'A reference for films and series, offline, with pages for works and people',
        '“Sort out” suggests items that could go',
      ],
    },
    verbindungen: [
      { de: 'Der physische Bestand kommt aus dem Lager', en: 'The physical stock comes from Stock', mit: ['lager'] },
      { de: 'Welche Bücher es als eBook gibt, meldet die Bibliothek', en: 'The library reports which books exist as eBooks', mit: ['bibliothek'] },
      { de: 'Das Nachschlagewerk ist eine Quelle in Wissen', en: 'The reference is a source in Knowledge', mit: ['wissen'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['FastAPI', 'SQLite'],
  },
  {
    id: 'wissen',
    name: 'Wissen',
    nameEn: 'Knowledge',
    symbol: 'wissen',
    farbe: '#ffe066',
    arbeit: 'wissen',
    kurz: {
      de: 'Ein Feld zum Fragen. Gesucht wird in Lexikon, Büchern und Anleitungen auf eigenen Rechnern, die Antwort nennt ihre Quellen.',
      en: 'One field to ask. It searches encyclopedia, books and manuals on my own computers, and the answer names its sources.',
    },
    satz: {
      de: 'Ein Feld zum Fragen, das in Lexikon, Büchern, Anleitungen und Dokumenten auf eigenen Rechnern sucht.',
      en: 'One field to ask that searches encyclopedia, books, manuals and documents on my own computers.',
    },
    funktionen: { de: [], en: [] },
    verbindungen: [
      { de: 'Die Bücher der Bibliothek und das Nachschlagewerk aus Medien sind Quellen', en: 'The library’s books and the reference from Media are sources', mit: ['bibliothek', 'medien'] },
      { de: 'Ein Link führt zur Karte', en: 'A link leads to the map', mit: ['karten'] },
    ],
    plattformen: ['web', 'android'],
    stack: [],
  },
  {
    id: 'bibliothek',
    name: 'Bibliothek',
    nameEn: 'Library',
    symbol: 'bibliothek',
    farbe: '#c8884a',
    kurz: {
      de: 'Die eBooks des Hauses zum Lesen im Browser und auf dem Telefon, mit Lesestand und Lesezeichen, im Browser auch zum Vorlesen.',
      en: 'The house’s eBooks to read in the browser and on the phone, with reading position and bookmarks, read aloud in the browser.',
    },
    satz: {
      de: 'Die eBooks des Hauses, zum Lesen im Browser und auf dem Telefon.',
      en: 'The house’s eBooks, to read in the browser and on the phone.',
    },
    funktionen: {
      de: [
        'Das Regal nach Verfasser oder Titel durchsuchen, auch nach Sätzen im Text aller Bücher',
        '„Wo fange ich an?“ schlägt einen Band vor und begründet ihn',
        'Weiterlesen und Lesestand je Person',
        'Ein Leser mit Schriftgrad, Zeilenabstand, Satzbreite, zwei Spalten und schwarzem Papier',
        'Lesezeichen mit Notiz, Suche im Band, Vorlesen im Browser',
        'Ein Wort doppelt antippen oder markieren und die Bedeutung aus dem Wiktionary lesen',
      ],
      en: [
        'Search the shelf by author or title, and by sentences in the text of every book',
        '“Where do I start?” suggests a volume and explains why',
        'Continue reading and reading position per person',
        'A reader with font size, line spacing, measure, two columns and black paper',
        'Bookmarks with notes, search within the volume, read aloud in the browser',
        'Double-tap or select a word and read its meaning from Wiktionary',
      ],
    },
    verbindungen: [
      { de: 'Die Bücher sind eine Quelle in Wissen', en: 'The books are a source in Knowledge', mit: ['wissen'] },
      { de: 'Meldet Medien, welche Bücher es als eBook gibt', en: 'Tells Media which books exist as eBooks', mit: ['medien'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['FastAPI', 'Kotlin'],
  },
  {
    id: 'karten',
    name: 'Karten',
    nameEn: 'Maps',
    symbol: 'karten',
    farbe: '#59d3a8',
    kurz: {
      de: 'Eine Karte von Deutschland mit Suche, Routen und Bus und Bahn, ohne fremden Kartendienst.',
      en: 'A map of Germany with search, routes and public transport, without a third-party map service.',
    },
    satz: {
      de: 'Eine Karte mit Suche und Routen, die ohne fremden Kartendienst auskommt.',
      en: 'A map with search and routes that does without a third-party map service.',
    },
    funktionen: {
      de: [
        'Suche nach Orten und Adressen, offline',
        'Routen mit Auto, Rad, zu Fuß, E-Scooter und Bus und Bahn, mit Zwischenhalten und „Reihenfolge optimieren“',
        'Navigation mit Ansagen, Höhenprofil und Routenfarbe nach Steigung',
        '„Wie weit komme ich?“ zeigt, was in 10, 20 oder 30 Minuten erreichbar ist, zu Fuß in 5, 10 oder 20',
        'Luftbild, Gelände und Häuser in 3D',
        'Ebenen für Haltestellen mit Abfahrten und für Klinik, Apotheke und Feuerwehr',
      ],
      en: [
        'Search for places and addresses, offline',
        'Routes by car, bike, on foot, e-scooter and public transport, with waypoints and “optimise order”',
        'Navigation with voice prompts, elevation profile and route colour by gradient',
        '“How far can I get?” shows what can be reached in 10, 20 or 30 minutes, or in 5, 10 or 20 on foot',
        'Aerial imagery, terrain and buildings in 3D',
        'Layers for stops with departures and for hospitals, pharmacies and fire stations',
      ],
    },
    verbindungen: [
      { de: 'Die Wohnorte aus Kontakte sind eine eigene Ebene, jeder Punkt führt zum Kontakt', en: 'Home towns from Contacts are a layer of their own, each point leads to the contact', mit: ['kontakte'] },
      { de: 'Wissen verlinkt auf die Karte', en: 'Knowledge links to the map', mit: ['wissen'] },
    ],
    plattformen: ['web', 'android'],
    stack: ['MapLibre', 'Valhalla', 'OpenTripPlanner', 'Kotlin'],
  },
  {
    id: 'schach',
    name: 'Schach',
    nameEn: 'Chess',
    symbol: 'schach',
    farbe: '#c2b6a2',
    kurz: {
      de: 'Schach gegen Stockfish und gegen Menschen im Haus, mit Uhr und Sprache und einer verschlüsselten Sicherung je Konto.',
      en: 'Chess against Stockfish and against people in the house, with clock and voice and an encrypted backup per account.',
    },
    satz: {
      de: 'Schach gegen den Rechner und gegen Menschen im Haus.',
      en: 'Chess against the computer and against people in the house.',
    },
    funktionen: {
      de: [
        'Partien gegen Stockfish, das als Programm in der App mitkommt',
        'Partien gegen Menschen im Haus, mit Uhr',
        'Eigene Zugregeln, getestet gegen bekannte Zählwerte aus Referenzstellungen, Partien als PGN',
        'Züge per Sprache',
        'Eine Sicherung je Konto, verschlüsselt mit einem eigenen Wiederherstellungsschlüssel. Der Dienst kann sie nicht lesen',
      ],
      en: [
        'Games against Stockfish, which ships inside the app as a program',
        'Games against people in the house, with a clock',
        'Move rules of my own, tested against known move counts from reference positions, games as PGN',
        'Moves by voice',
        'One backup per account, encrypted with its own recovery key. The service cannot read it',
      ],
    },
    verbindungen: [],
    plattformen: ['web', 'android'],
    stack: ['Kotlin', 'Stockfish', 'FastAPI'],
  },
];

/**
 * Lebensbereiche: die Gruppen, in denen die Startseite die Apps zeigt. Jede App
 * steht in genau einer Gruppe; `appsNachBereich` wirft beim Bau, wenn eine fehlt
 * oder doppelt steht, damit eine neue App nicht still von der Startseite faellt.
 */
export interface Lebensbereich {
  /** Heisst `kennung`, nicht `id`: Gate 1f liest jedes `    id: '…'` als App. */
  kennung: string;
  name: Paar;
  apps: string[];
}

export const LEBENSBEREICHE: Lebensbereich[] = [
  {
    kennung: 'alltag',
    name: { de: 'Alltag', en: 'Everyday life' },
    apps: ['kalender', 'aufgaben', 'kontakte', 'notizen', 'post', 'projectdeck', 'tagebuch'],
  },
  {
    kennung: 'haushalt',
    name: { de: 'Haushalt und Geld', en: 'Household and money' },
    apps: ['lager', 'einkaufsliste', 'finanzen'],
  },
  {
    kennung: 'essen-training',
    name: { de: 'Essen und Training', en: 'Food and training' },
    apps: ['mealprep', 'fitness'],
  },
  {
    kennung: 'lesen',
    name: { de: 'Lesen, Wissen, Medien', en: 'Reading, knowledge, media' },
    apps: ['news', 'wissen', 'bibliothek', 'medien'],
  },
  {
    kennung: 'unterwegs',
    name: { de: 'Unterwegs und Spiel', en: 'Travel and games' },
    apps: ['karten', 'schach'],
  },
];

export function appsNachBereich(): { bereich: Lebensbereich; apps: SagantaApp[] }[] {
  const gesehen = new Set<string>();
  const gruppen = LEBENSBEREICHE.map((bereich) => ({
    bereich,
    apps: bereich.apps.map((id) => {
      const app = SAGANTA_APPS.find((a) => a.id === id);
      if (!app) throw new Error(`Lebensbereich ${bereich.kennung}: unbekannte App ${id}`);
      if (gesehen.has(id)) throw new Error(`App ${id} steht in zwei Lebensbereichen`);
      gesehen.add(id);
      return app;
    }),
  }));
  const ohne = SAGANTA_APPS.filter((a) => !gesehen.has(a.id)).map((a) => a.id);
  if (ohne.length > 0) throw new Error(`Apps ohne Lebensbereich: ${ohne.join(', ')}`);
  return gruppen;
}

const OBERFLAECHEN = ['SvelteKit', 'React', 'MapLibre'];

/**
 * Die zwei bis drei Techniken, die eine Karte nennt. FastAPI ist Python und
 * steht deshalb als Python vorn, dann die Oberflaeche, dann Kotlin fuer die
 * Android-App; der Rest fuellt bis drei auf. `stack` ist der Stapel der App
 * oder, wo sie keinen eigenen fuehrt, der ihrer Arbeit in lib/projects.ts.
 */
export function technik(stack: string[]): string[] {
  const aus: string[] = [];
  if (stack.includes('FastAPI')) aus.push('Python');
  const flaeche = stack.find((t) => OBERFLAECHEN.includes(t));
  if (flaeche) aus.push(flaeche);
  if (stack.includes('Kotlin')) aus.push('Kotlin');
  for (const t of stack) {
    if (aus.length >= 3) break;
    if (t === 'FastAPI' || aus.includes(t)) continue;
    aus.push(t);
  }
  return aus.slice(0, 3);
}

export function getSagantaApp(id: string): SagantaApp | undefined {
  return SAGANTA_APPS.find((a) => a.id === id);
}

/** Die Route einer App: die eigene Arbeit oder die bestehende, die sie traegt. */
export function appRoute(a: SagantaApp): string {
  return `/projekte/${a.arbeit ?? a.id}`;
}

export function appName(a: SagantaApp, locale: Locale): string {
  return locale === 'en' ? (a.nameEn ?? a.name) : a.name;
}

export function paar(p: Paar, locale: Locale): string {
  return locale === 'en' ? p.en : p.de;
}

/** Apps, die mit dieser verbunden sind, in beide Richtungen, ohne Doppelte. */
export function nachbarn(id: string): SagantaApp[] {
  const app = getSagantaApp(id);
  const ids = new Set<string>();
  for (const v of app?.verbindungen ?? []) for (const m of v.mit) ids.add(m);
  for (const a of SAGANTA_APPS) {
    if (a.id === id) continue;
    if (a.verbindungen.some((v) => v.mit.includes(id))) ids.add(a.id);
  }
  ids.delete(id);
  return SAGANTA_APPS.filter((a) => ids.has(a.id));
}

export const PLATTFORM_NAME: Record<Plattform, Paar> = {
  web: { de: 'Browser', en: 'Browser' },
  android: { de: 'Android', en: 'Android' },
  linux: { de: 'Linux', en: 'Linux' },
};
