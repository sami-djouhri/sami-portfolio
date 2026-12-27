import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'fitness',
  stand: '2026-12-25',
  bereiche: [
    {
      titel: { de: 'Training erfassen', en: 'Logging a workout' },
      punkte: [
        { de: 'Ein Training startet nach dem nächsten Plantag oder als freies Training.', en: 'A workout starts from the next plan day or as a free session.' },
        { de: 'Die Startseite schlägt vor, was heute dran ist, und richtet sich nach der freien Zeit.', en: 'The start page suggests what is due today and fits it to the time available.' },
        { de: 'Jeder Satz hält Gewicht, Wiederholungen und auf Wunsch die gefühlte Anstrengung fest.', en: 'Each set records weight, reps and, if wanted, how hard it felt.' },
        { de: 'Satzarten sind Aufwärmsatz, Dropsatz, Satz bis zum Versagen und Rest-Pause.', en: 'Set types are warm-up, drop set, set to failure and rest-pause.' },
        { de: 'Zwei Übungen lassen sich zu einem Supersatz verbinden.', en: 'Two exercises can be linked into a superset.' },
        { de: 'Bei einseitigen Übungen sind linke und rechte Seite ein Satz, die schwächere Seite kommt zuerst.', en: 'In one-sided exercises the left and right side make one set, and the weaker side goes first.' },
                { de: 'Eine Pausenuhr läuft nach jedem Satz und zählt nach dem Ende weiter, im Browser meldet sie das Ende per Vibration und Benachrichtigung.', en: 'A rest timer runs after each set and keeps counting after it ends, and in the browser it signals the end by vibration and notification.' },
        { de: 'Zu jedem Gewicht zeigt die App die Scheiben, die je Seite auf die Stange gehören.', en: 'For each weight the app shows the plates that go on each side of the bar.' },
        { de: 'Ein gelöschter Satz lässt sich kurz danach mit „Rückgängig“ zurückholen.', en: 'A deleted set can be restored shortly afterwards with “Undo”.' },
      ],
    },
    {
      titel: { de: 'Pläne und Vorschläge', en: 'Plans and suggestions' },
      punkte: [
        { de: 'Trainingspläne bestehen aus Tagen mit Übungen, Sätzen, Wiederholungsbereich und Pause.', en: 'Training plans consist of days with exercises, sets, a rep range and rest time.' },
        { de: 'Vorlagen erzeugen einen Plan, der zur eingetragenen Ausrüstung passt.', en: 'Templates create a plan that fits the equipment entered.' },
        { de: 'Je Übung steht ein Vorschlag für das nächste Gewicht, gerundet auf den kleinsten Gewichtssprung.', en: 'Each exercise shows a suggested next weight, rounded to the smallest weight step.' },
        { de: 'Ohne bisherige Sätze schätzt die App ein Startgewicht aus Körpergewicht und Erfahrung.', en: 'Without earlier sets the app estimates a starting weight from body weight and experience.' },
        { de: 'Ab der schwersten vorhandenen Kurzhantel schlägt sie eine schwerere Variante der Übung vor.', en: 'Beyond the heaviest dumbbell available it suggests a harder variant of the exercise.' },
        { de: 'Mit „Heute ohne“ fallen Beine, Rücken, Schultern oder Arme für einen Tag weg, der Vorschlag füllt die Zeit mit dem Rest.', en: 'With “Skip today”, legs, back, shoulders or arms drop out for one day, and the suggestion fills the time with the rest.' },
        { de: 'Ein freiwilliger Check fragt vor dem Training nach Körper, Schlaf und Lust.', en: 'An optional check asks about body, sleep and motivation before training.' },
        { de: 'Nach dem Training lässt es sich mit bis zu fünf Sternen bewerten.', en: 'After the workout it can be rated with up to five stars.' },
      ],
    },
    {
      titel: { de: 'Körper und Übungen', en: 'Body and exercises' },
      punkte: [
        { de: 'Ein 3D-Körpermodell lässt sich drehen und zoomen, einzelne Muskeln sind antippbar.', en: 'A 3D body model can be rotated and zoomed, and single muscles can be tapped.' },
        { de: 'Das Modell färbt sich danach, welche Muskeln erholt sind und welche noch belastet.', en: 'The model is coloured by which muscles have recovered and which are still under load.' },
        { de: 'Ein angetippter Muskel listet die Übungen, die ihn treffen und mit der eigenen Ausrüstung gehen.', en: 'A tapped muscle lists the exercises that work it and can be done with your own equipment.' },
        { de: 'Wer Übungen ab- und anwählt, sieht am Modell sofort, welche Partien die Auswahl abdeckt.', en: 'Switching exercises off and on shows on the model at once which areas the selection covers.' },
        { de: 'Der Übungskatalog lässt sich nach Gerät filtern und um eigene Übungen ergänzen.', en: 'The exercise catalogue can be filtered by equipment and extended with your own exercises.' },
        { de: 'Jede Übung hat Bilder vom Bewegungsablauf, Hinweise zur Ausführung und einen häufigen Fehler.', en: 'Each exercise has pictures of the movement, notes on form and a common mistake.' },
        { de: 'Das Profil hält Ausrüstung, Ziel, Erfahrung und Trainingstage pro Woche fest.', en: 'The profile stores equipment, goal, experience and training days per week.' },
        { de: 'Es zeigt, welche Übungen an fehlenden Geräten scheitern und welche mit Vorhandenem gehen.', en: 'It shows which exercises fail on missing equipment and which work with what is there.' },
      ],
    },
    {
      titel: { de: 'Auswertung', en: 'Progress' },
      punkte: [
        { de: 'Sätze und Volumen je Woche, mit einer Grenze, ab der sie wirken, und einer, ab der es zu viel wird.', en: 'Sets and volume per week, with a level where they start to work and one where it gets too much.' },
        { de: 'Ein Trainingskalender zeigt die Trainingstage der letzten Monate.', en: 'A training calendar shows the training days of recent months.' },
        { de: 'Je Übung gibt es den Verlauf der geschätzten Maximalkraft und das Volumen je Einheit.', en: 'For each exercise there is the course of estimated maximum strength and volume per session.' },
        { de: 'Bestleistungen werden für Gewicht, Wiederholungen und Satzvolumen geführt.', en: 'Personal records are kept for weight, reps and set volume.' },
        { de: 'Kraftstufen vergleichen die eigene Leistung mit Werten für Einsteiger bis Erfahrene.', en: 'Strength levels compare your own results with figures for beginners up to experienced lifters.' },
        { de: 'Körpergewicht, Körperfett und Körpermaße stehen im Verlauf.', en: 'Body weight, body fat and body measurements are shown over time.' },
        { de: 'Eine geführte Messung geht die Körpermaße der Reihe nach durch.', en: 'A guided measurement walks through the body measurements one by one.' },
        { de: 'Jedes Körpermaß und der Vergleich von linker und rechter Seite haben eine eigene Kurve.', en: 'Each body measurement and the comparison of left and right side have a curve of their own.' },
      ],
    },
    {
      titel: { de: 'Android und Linux', en: 'Android and Linux' },
      punkte: [
        { de: 'Die App für Android und Linux zeigt Heute, Training, Körper, Zahlen und Pläne.', en: 'The Android and Linux app shows Today, Training, Body, Numbers and Plans.' },
        { de: 'Ein Training lässt sich ohne Netz starten, erfassen und beenden, es wird später nachgetragen.', en: 'A workout can be started, logged and finished without a connection and is synced later.' },
        { de: 'Die Web-Oberfläche erfasst ebenfalls ohne Netz und trägt nach, sobald wieder Verbindung da ist.', en: 'The web interface also logs offline and syncs once the connection is back.' },
        { de: 'Auf Android holt die App die Schritte im Hintergrund aus Health Connect.', en: 'On Android the app fetches steps from Health Connect in the background.' },
        { de: 'Das 3D-Körpermodell gibt es im Browser und auf Android, die Linux-App zeigt eine flache Körperkarte.', en: 'The 3D body model exists in the browser and on Android, while the Linux app shows a flat body map.' },
      ],
    },
    {
      titel: { de: 'Mit anderen Apps', en: 'With other apps' },
      punkte: [
        { de: 'Aus den echten Trainings ergibt sich ein Aktivitätsniveau, das MealPrep für den Kalorienbedarf nutzt.', en: 'Actual workouts give an activity level that MealPrep uses for calorie needs.' },
        { de: 'Die Tagesziele für Kalorien, Eiweiß, Kohlenhydrate und Fett kommen aus MealPrep.', en: 'Daily targets for calories, protein, carbs and fat come from MealPrep.' },
        { de: 'Die Zeit beendeter Trainings geht an den Kalender und zählt dort auf das Wochenziel.', en: 'The time of finished workouts goes to the calendar and counts towards the weekly goal there.' },
        { de: 'Der Kalender liefert, wie viel Zeit heute für Training da ist.', en: 'The calendar provides how much time there is for training today.' },
        { de: 'Eine Benachrichtigung erinnert nach längerer Pause und meldet neue Bestleistungen.', en: 'A notification reminds you after a longer break and reports new personal records.' },
      ],
    },
  ],
};
