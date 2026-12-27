import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'aufgaben',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Erfassen', en: 'Capturing' },
      punkte: [
        { de: 'Die Schnelleingabe erkennt Kürzel für Tag, Uhrzeit, Priorität, Projekt und Dauer, etwa „morgen 9 Uhr !hoch“.', en: 'Quick entry recognises shortcuts for day, time, priority, project and duration, such as “tomorrow 9am !high”.' },
        { de: 'Über dem Eingabefeld steht vor dem Speichern, was erkannt wurde.', en: 'Before saving, a line above the input shows what was recognised.' },
        { de: 'Eine Aufgabe hat Priorität von niedrig bis dringend, Dauer, Anstrengung, Frist und Notiz.', en: 'A task has a priority from low to urgent, a duration, an effort level, a due date and a note.' },
        { de: 'Ein Feld „Wo“ sagt, ob sie am Rechner, am Telefon, unterwegs oder an einem benannten Ort zu erledigen ist, und steht als Etikett an der Aufgabe.', en: 'A “Where” field says whether it is done at the computer, on the phone, on the go or at a named place, and shows as a label on the task.' },
        { de: 'Unteraufgaben zeigen an der Aufgabe, wie viele davon erledigt sind.', en: 'Subtasks show on the task how many of them are done.' },
        { de: 'Wiederkehrende Aufgaben legen beim Abhaken die nächste Runde an, wöchentlich bis jährlich oder nach eigener Tageszahl.', en: 'Recurring tasks create the next round when ticked off, weekly up to yearly or after a custom number of days.' },
        { de: 'Auf Android lässt sich aus dem Teilen-Menü einer anderen App direkt eine Aufgabe anlegen.', en: 'On Android, a task can be created straight from the share menu of another app.' },
      ],
    },
    {
      titel: { de: 'Ordnen', en: 'Organising' },
      punkte: [
        { de: 'Jede Aufgabe gehört zu einem Bereich, zu einem Projekt oder zu nichts.', en: 'Each task belongs to an area, to a project or to nothing.' },
        { de: 'Eine Projektaufgabe lässt sich zusätzlich an weitere Projekte anheften.', en: 'A project task can also be pinned to further projects.' },
        { de: 'Die Übersicht zeigt Bereiche als Chips mit der Zahl offener Aufgaben.', en: 'The overview shows areas as chips with the number of open tasks.' },
        { de: 'Die Liste aller Aufgaben hat Suche, Filter nach Priorität und Projekt und mehrere Sortierungen.', en: 'The list of all tasks has search, filters by priority and project, and several sort orders.' },
        { de: 'Erledigte Aufgaben stehen in einer eigenen Ansicht und lassen sich zurückholen.', en: 'Completed tasks have a view of their own and can be brought back.' },
        { de: 'Gelöschte Aufgaben bleiben 30 Tage im Papierkorb.', en: 'Deleted tasks stay in the bin for 30 days.' },
        { de: 'Aufgaben aus einem vertraulichen Bereich erscheinen außerhalb der App nur als private Aufgabe.', en: 'Tasks from a confidential area appear outside the app only as a private task.' },
      ],
    },
    {
      titel: { de: 'Den Tag planen', en: 'Planning the day' },
      punkte: [
        { de: 'Die Seite „Heute“ teilt in überfällig, heute fällig und heute eingeplant.', en: 'The “Today” page splits into overdue, due today and scheduled for today.' },
        { de: 'Für jede Aufgabe lassen sich Plantag, Tageszeit und erlaubte Tage und Uhrzeiten festlegen.', en: 'For each task, a planned day, a time of day and allowed days and hours can be set.' },
        { de: '„Tag planen“ sucht freie Zeiten im Kalender und schlägt für jede Aufgabe eine Uhrzeit vor.', en: '“Plan the day” looks for free time in the calendar and proposes a time for each task.' },
        { de: 'Eingeplant wird erst auf Knopfdruck und nur, was im Vorschlag angehakt ist.', en: 'Nothing is scheduled until the button is pressed, and only what is ticked in the proposal.' },
        { de: 'Aufgaben ohne passendes freies Fenster stehen mit Grund unter „Nicht eingeplant“.', en: 'Tasks without a suitable free slot are listed under “Not scheduled” with a reason.' },
        { de: 'Aufgaben eines Projekts ohne eigene Frist stehen ab 14 Tagen vor der Frist des Projekts im Tagesplan.', en: 'Project tasks without a deadline of their own appear in the daily plan from 14 days before the project’s deadline.' },
        { de: 'Aufgaben lassen sich auf morgen oder auf nächste Woche verschieben.', en: 'Tasks can be moved to tomorrow or to next week.' },
        { de: 'Ab drei Verschiebungen trägt eine Aufgabe einen Hinweis, wie oft sie verschoben wurde.', en: 'From three postponements on, a task carries a note saying how often it was postponed.' },
        { de: 'Tagesziele mit Priorität A, B und C stehen auf der Seite „Heute“.', en: 'Daily goals with priority A, B and C appear on the “Today” page.' },
      ],
    },
    {
      titel: { de: 'Fokus', en: 'Focus' },
      punkte: [
        { de: 'Eine Aufgabe lässt sich in den Fokus nehmen, dann läuft eine Zeitmessung.', en: 'A task can be put into focus, which starts a time measurement.' },
        { de: 'Die Messung lässt sich anhalten und fortsetzen und läuft auch bei geschlossenem Tab weiter.', en: 'The measurement can be paused and resumed and keeps running when the tab is closed.' },
        { de: 'Wer den Fokus ohne Abhaken beendet, verwirft die Messung.', en: 'Ending focus without ticking the task off discards the measurement.' },
      ],
    },
    {
      titel: { de: 'Mit anderen Apps', en: 'With other apps' },
      punkte: [
        { de: 'Aufgaben mit Uhrzeit, Plantag oder Frist stehen im Kalender, bearbeitet werden sie nur hier.', en: 'Tasks with a time, a planned day or a deadline appear in the calendar and are edited only here.' },
        { de: 'Projekte und ihre Gliederung kommen aus der App Projekte.', en: 'Projects and their structure come from the Projects app.' },
        { de: 'Die App Projekte öffnet eine Aufgabe direkt in dieser App.', en: 'The Projects app opens a task directly in this app.' },
        { de: 'Eine Projektaufgabe lässt sich zum nächsten Schritt ihres Projekts machen.', en: 'A project task can be made the next step of its project.' },
        { de: 'An jeder Aufgabe lässt sich eine neue Notiz anlegen oder eine bestehende anhängen.', en: 'Each task can get a new note or have an existing one attached.' },
      ],
    },
    {
      titel: { de: 'Android und Linux', en: 'Android and Linux' },
      punkte: [
        { de: 'Aufgaben mit Uhrzeit melden sich als Erinnerung auf dem Handy.', en: 'Tasks with a time show up as a reminder on the phone.' },
        { de: 'Ein Widget „Heute“ zeigt die Aufgaben des Tages auf dem Startbildschirm, jede mit Haken.', en: 'A “Today” widget shows the day’s tasks on the home screen, each with a checkbox.' },
        { de: 'Die Suche im Saganta-Startbildschirm findet Aufgaben aus der App.', en: 'The search in the Saganta home screen finds tasks from the app.' },
        { de: 'Unterwegs bleiben die Aufgaben lesbar, Änderungen gehen beim nächsten Kontakt zum Heimnetz an den Dienst.', en: 'Away from home the tasks stay readable, and changes reach the service at the next connection to the home network.' },
        { de: 'Dieselbe App läuft auch unter Linux.', en: 'The same app also runs on Linux.' },
      ],
    },
  ],
};
