import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'projectdeck',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Überblick', en: 'Overview' },
      punkte: [
        { de: 'Die Startseite zeigt alle Projekte mit offenen Punkten, die dringendsten zuerst.', en: 'The start page shows all projects with open items, the most urgent first.' },
        { de: 'Darunter stehen die zuletzt geänderten Projekte.', en: 'Below that are the projects changed most recently.' },
        { de: 'Hinweise nennen, was an einem Projekt fehlt, etwa eine nächste Aktion oder eine fällige Entscheidung.', en: 'Hints point out what a project is missing, such as a next action or a decision that is due.' },
        { de: 'Die Seite „Offene Punkte“ listet die Aufgaben aller Projekte mit Suche und Abhaken.', en: 'The “Open items” page lists the tasks of all projects, with search and ticking off.' },
        { de: 'Archivierte und eingestellte Projekte liegen in einem eigenen Archiv.', en: 'Archived and discontinued projects sit in an archive of their own.' },
      ],
    },
    {
      titel: { de: 'Projekte gliedern', en: 'Structuring projects' },
      punkte: [
        { de: 'Projekte haben Typ, Status, Sichtbarkeit, Priorität und eine nächste Aktion.', en: 'Projects have a type, a status, a visibility, a priority and a next action.' },
        { de: 'Ein Projekt kann Unterprojekte haben und unter mehreren Oberprojekten stehen.', en: 'A project can have subprojects and sit under several parent projects.' },
        { de: 'Die Projektliste zeigt die Gliederung als Baum, Zahlen gelten samt Unterprojekten.', en: 'The project list shows the structure as a tree, and figures include subprojects.' },
        { de: 'Unterprojekte lassen sich direkt am Projekt anlegen.', en: 'Subprojects can be created right on the project.' },
      ],
    },
    {
      titel: { de: 'Die Projektakte', en: 'The project file' },
      punkte: [
        { de: 'Ein Projekt öffnet auf seinen Aufgaben, offene nach Priorität, wartende am Ende.', en: 'A project opens on its tasks, open ones by priority and waiting ones at the end.' },
        { de: 'Neue Aufgaben lassen sich mit Dauer, Priorität und Fälligkeit direkt am Projekt anlegen.', en: 'New tasks can be added right on the project with a duration, a priority and a due date.' },
        { de: 'Ein Logbuch hält Entscheidungen, Stand und Gedanken mit Datum fest.', en: 'A log records decisions, progress and thoughts with a date.' },
        { de: 'Die Zeitleiste zeigt Termine, Fristen und eingeplante Arbeit nach Monaten.', en: 'The timeline shows appointments, deadlines and scheduled work by month.' },
        { de: 'Kontakte lassen sich mit einer Rolle an ein Projekt anheften.', en: 'Contacts can be pinned to a project with a role.' },
        { de: 'Am Projekt stehen seine verknüpften Notizen, eine neue lässt sich direkt anlegen.', en: 'The project lists its linked notes, and a new one can be started right there.' },
        { de: 'Ein Projekt kann eine Frist haben, Aufgaben ohne eigene Frist übernehmen sie.', en: 'A project can have a deadline, and tasks without one of their own take it over.' },
        { de: 'Auf Knopfdruck schätzt ein Sprachmodell im Haus die Fristen eines Projekts ein.', en: 'At the press of a button, a language model in the house gives an assessment of a project’s deadlines.' },
      ],
    },
    {
      titel: { de: 'Zeit und Geld', en: 'Time and money' },
      punkte: [
        { de: 'Jedes Projekt kann ein Wochenbudget in Stunden bekommen.', en: 'Each project can get a weekly budget in hours.' },
        { de: 'Gezählt werden Termine mit diesem Projekt und erledigte Aufgaben mit Dauer, ohne eigene Stoppuhr.', en: 'The count includes appointments with this project and completed tasks with a duration, with no stopwatch of its own.' },
        { de: 'Die Ansicht „Aufwand“ stellt die laufende Woche und die letzten Wochen dem Budget gegenüber.', en: 'The “Effort” view compares the current week and the past weeks with the budget.' },
        { de: 'Hat ein Oberprojekt kein eigenes Budget, gilt die Summe seiner Unterprojekte.', en: 'If a parent project has no budget of its own, the sum of its subprojects applies.' },
        { de: 'Der Reiter „Budget“ zeigt Geldbudget und Buchungen des Projekts aus Finanzen.', en: 'The “Budget” tab shows the project’s money budget and bookings from Finances.' },
      ],
    },
    {
      titel: { de: 'Mit anderen Apps', en: 'With other apps' },
      punkte: [
        { de: 'Die Aufgaben der Projekte liegen in Aufgaben und öffnen sich dort.', en: 'Project tasks are stored in Tasks and open there.' },
        { de: '„Zeit einplanen“ legt einen Termin für das Projekt im Kalender an.', en: '“Schedule time” creates an appointment for the project in the calendar.' },
        { de: 'Am Termin eines Projekts zeigt der Kalender dessen offene Aufgaben.', en: 'On a project’s appointment, the calendar shows the project’s open tasks.' },
        { de: 'Kontakte zur Auswahl kommen aus Kontakte.', en: 'The contacts to choose from come from Contacts.' },
      ],
    },
    {
      titel: { de: 'Android und Linux', en: 'Android and Linux' },
      punkte: [
        { de: 'Der Start zeigt die Woche über alle Projekte und je oberstem Projekt eine Karte mit nächstem Schritt.', en: 'The start screen shows the week across all projects and a card with the next step for each top project.' },
        { de: 'Eine Zeitleiste über alle Projekte zeigt, was als Nächstes ansteht.', en: 'A timeline across all projects shows what is coming up next.' },
        { de: 'Projekte lassen sich durchsuchen, bearbeiten und neu gliedern.', en: 'Projects can be searched, edited and restructured.' },
        { de: 'Abgehakte Aufgaben ohne Verbindung warten und gehen später an den Dienst.', en: 'Tasks ticked off without a connection wait and reach the service later.' },
        { de: 'Ein Chat in der App nennt Lage und nächsten Schritt der Projekte und schlägt Logbuch-Einträge und Aufgaben als Karten vor, die erst auf Tipp angelegt werden.', en: 'A chat in the app reports the state and next step of the projects and proposes log entries and tasks as cards, which are only created on a tap.' },
        { de: 'Dieselbe App läuft auch unter Linux.', en: 'The same app also runs on Linux.' },
      ],
    },
  ],
};
