import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'saganta',
  stand: '2026-12-09',
  bereiche: [
    {
      titel: { de: 'Konto und Anmeldung', en: 'Account and sign-in' },
      punkte: [
        { de: 'Ein Konto meldet an allen Saganta-Apps an, im Browser wie in den nativen Apps.', en: 'One account signs in to every Saganta app, in the browser and in the native apps.' },
        { de: 'Die Anmeldung läuft mit E-Mail und Passwort, die E-Mail-Adresse muss bestätigt sein.', en: 'Sign-in uses email and password, and the email address has to be confirmed.' },
        { de: 'Ein vergessenes Passwort wird über einen Link per E-Mail neu gesetzt.', en: 'A forgotten password is reset through a link sent by email.' },
        { de: 'Nach Fehlversuchen wird die Rechenaufgabe vor der Anmeldung schwerer, ein Konto wird nie gesperrt.', en: 'After failed attempts the puzzle before sign-in gets harder, and no account is ever locked.' },
        { de: 'Eine Anmeldung gilt 90 Tage und verlängert sich bei Nutzung.', en: 'A sign-in lasts 90 days and is extended while in use.' },
        { de: 'Passwort ändern und Sprache wählen geht einmal für alle Apps.', en: 'Changing the password and picking the language is done once for all apps.' },
        { de: 'Jeder Dienst trennt die Daten nach Konto, ein Prüfskript belegt das mit einem zweiten Konto.', en: 'Every service keeps data apart by account, and a test script proves it with a second account.' },
        { de: 'Ältere Apps mit eigenem Dienst bekommen über einen vorgeschalteten Dienst dieselbe Anmeldung.', en: 'Older apps with their own service get the same sign-in through a service placed in front of them.' },
      ],
    },
    {
      titel: { de: 'Startseite', en: 'Home page' },
      punkte: [
        { de: 'Die Startseite begrüßt mit Namen und zeigt offene Punkte und die Termine von heute.', en: 'The home page greets by name and shows open items and today’s appointments.' },
        { de: 'Ein Statusblock zeigt die offenen Aufgaben und die Zahl der Notizen.', en: 'A status block shows the open tasks and the number of notes.' },
        { de: 'Darunter steht jede App als Kachel, angeheftete Apps stehen vorn.', en: 'Below, every app appears as a tile, and pinned apps come first.' },
        { de: 'Ab vielen Kacheln filtert ein Suchfeld die Apps nach Name und Beschreibung.', en: 'Once there are many tiles, a search field filters the apps by name and description.' },
        { de: 'Fällt ein Dienst aus, nennt die Seite, welcher Teil fehlt, und zeigt den Rest.', en: 'If a service is down, the page names the missing part and shows the rest.' },
        { de: 'Eine Download-Seite bietet die Android-Apps und Linux-Pakete mit Änderungshinweisen an.', en: 'A download page offers the Android apps and Linux packages with release notes.' },
      ],
    },
    {
      titel: { de: 'Gemeinsame Bedienung', en: 'Shared controls' },
      punkte: [
        { de: 'Die Kopfleiste jeder Web-App hat einen App-Umschalter mit allen Saganta-Apps.', en: 'The header of every web app has an app switcher with all Saganta apps.' },
        { de: 'Strg+K öffnet in jeder Web-App eine Befehlsliste, die per Tastatur bedient wird.', en: 'Ctrl+K opens a command list in every web app that works with the keyboard.' },
        { de: 'Am PC steht eine Seitenleiste, am Handy eine Fußleiste mit „Mehr“ für weitere Bereiche.', en: 'A sidebar appears on the PC, and on the phone a bottom bar with “More” for further sections.' },
        { de: 'Nach dem Löschen bietet eine Leiste einige Sekunden lang „Rückgängig“ an.', en: 'After a deletion, a bar offers “Undo” for a few seconds.' },
        { de: 'Gelöschte Einträge liegen 30 Tage im Papierkorb.', en: 'Deleted items stay in the bin for 30 days.' },
        { de: 'Liegt eine neue Fassung bereit, bietet ein Hinweis das Neuladen an.', en: 'When a new version is ready, a notice offers to reload.' },
        { de: 'Am Android-Handy weist die Web-App höchstens dreimal auf ihre native App hin.', en: 'On an Android phone the web app mentions its native app no more than three times.' },
        { de: 'Farben, Schriften und Symbole kommen aus einer gemeinsamen Quelle.', en: 'Colours, fonts and icons come from one shared source.' },
      ],
    },
    {
      titel: { de: 'Zusammenspiel der Apps', en: 'Apps working together' },
      punkte: [
        { de: 'An Termin, Aufgabe, Projekt oder Kontakt lässt sich direkt eine Notiz anlegen.', en: 'A note can be created right at an appointment, task, project or contact.' },
        { de: 'Körperdaten stehen einmal im Konto und gelten für Fitness und MealPrep.', en: 'Body data is stored once in the account and is used by Fitness and MealPrep.' },
        { de: 'Die Kalender-App gibt den Tagesplan an den Launcher weiter.', en: 'The calendar app passes the day plan on to the launcher.' },
        { de: 'Notizen und Aufgaben geben Treffer an die Suche des Launchers, auch ohne Netz.', en: 'Notes and tasks feed matches to the launcher search, even without a network.' },
        { de: 'Das Konto lässt sich löschen, mit allen Daten in allen Apps.', en: 'The account can be deleted together with all its data in every app.' },
        { de: 'Die Löschung folgt nach einer Bedenkzeit, bis dahin lässt sie sich zurücknehmen.', en: 'Deletion follows after a waiting period and can be withdrawn until then.' },
      ],
    },
    {
      titel: { de: 'Android- und Linux-Apps', en: 'Android and Linux apps' },
      punkte: [
        { de: 'Die nativen Apps entstehen aus einer Codebasis für Android, Linux und Windows.', en: 'The native apps are built from one code base for Android, Linux and Windows.' },
        { de: 'Für Arch Linux gibt es je Programm ein fertiges pacman-Paket.', en: 'For Arch Linux there is a ready pacman package per program.' },
        { de: 'Jede Android-App sucht im Heimnetz nach Updates und kennt Pflicht-Updates.', en: 'Every Android app looks for updates on the home network and handles mandatory updates.' },
        { de: 'Notizen, Kontakte und Aufgaben fragen nach Fingerabdruck oder PIN und sperren Bildschirmfotos.', en: 'Notes, contacts and tasks ask for a fingerprint or PIN and block screenshots.' },
        { de: 'In Kontofeldern lernt die Tastatur keine Eingaben mit.', en: 'In account fields the keyboard does not learn what is typed.' },
        { de: 'Apps bringen Widgets für den Startbildschirm und Kurzbefehle wie „Neue Notiz“ mit.', en: 'Apps bring home screen widgets and shortcuts such as “New note”.' },
        { de: 'Jede App hat oben rechts dieselbe Konto-Seite.', en: 'Every app has the same account page at the top right.' },
      ],
    },
    {
      titel: { de: 'Ohne Netz', en: 'Offline' },
      punkte: [
        { de: 'Einträge ohne Netz landen in einer Warteschlange und kommen später genau einmal beim Dienst an.', en: 'Entries made offline go into a queue and later reach the service exactly once.' },
        { de: 'Sobald das Handy wieder im Heimnetz ist, gleicht es im Hintergrund ab, auch bei geschlossener App.', en: 'As soon as the phone is back on the home network, it syncs in the background, even with the app closed.' },
        { de: 'Die App unterscheidet zwischen fehlendem Netz, Abwesenheit vom Heimnetz und einem Fehler des Dienstes.', en: 'The app tells apart a missing network, being away from the home network and a fault in the service.' },
        { de: 'Desktop-Fenster halten den Abgleich an, solange sie minimiert sind.', en: 'Desktop windows pause syncing while they are minimised.' },
      ],
    },
    {
      titel: { de: 'Saganta Launcher', en: 'Saganta Launcher' },
      satz: { de: 'Ein eigener Startbildschirm für Android.', en: 'A home screen of its own for Android.' },
      punkte: [
        { de: 'Die Startseite hat mehrere Seiten mit Raster und ein Dock am unteren Rand.', en: 'The home screen has several pages with a grid and a dock along the bottom.' },
        { de: 'Wer eine App auf eine andere zieht, legt einen Ordner an.', en: 'Dragging one app onto another creates a folder.' },
        { de: 'Die Suche findet Apps, Kontakte, Notizen, Aufgaben und Systemeinstellungen, auch ohne Umlaute.', en: 'Search finds apps, contacts, notes, tasks and system settings, even typed without umlauts.' },
        { de: 'Im Suchfeld wird gerechnet, „12,5*3“ zeigt sofort 37,5.', en: 'The search field does arithmetic, and “12.5*3” shows 37.5 straight away.' },
        { de: 'Oft gestartete Treffer rücken in der Suche nach oben.', en: 'Results that are opened often move up in the search.' },
        { de: 'Modi für Arbeit, Schule, zu Hause und draußen sperren gewählte Apps und schalten Bitte nicht stören.', en: 'Modes for work, school, home and out lock chosen apps and switch on Do Not Disturb.' },
        { de: 'Am Abend dimmt ein Nachtmodus den Bildschirm passend zum Wecker oder zum Tagestyp.', en: 'In the evening a night mode dims the screen to match the alarm or the type of day.' },
        { de: 'Eine Update-Zentrale spielt Updates der Saganta-Apps nachts im Heim-WLAN ein oder sofort per Knopf.', en: 'An update centre installs updates of the Saganta apps at night on the home Wi-Fi, or right away at a tap.' },
        { de: 'Ein Doppeltipp sperrt den Bildschirm.', en: 'A double tap locks the screen.' },
      ],
    },
  ],
};
