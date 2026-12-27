import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'lernen',
  stand: '2026-12-20',
  bereiche: [
    {
      titel: { de: 'Kurse und Bereiche', en: 'Courses and areas' },
      punkte: [
        { de: 'Die Kurse sind in sechs Bereiche gegliedert, von Ausbildung und IT-Zertifikaten bis Führerschein und Botanik.', en: 'Courses are grouped into six areas, from vocational training and IT certifications to driving licence and botany.' },
        { de: 'Unter „Erkunden“ lassen sich alle Kurse ansehen und belegen.', en: 'The “Explore” page lists every course and lets you enrol.' },
        { de: 'Ein Einstiegsassistent fragt beim ersten Besuch, welche Kurse man lernen will.', en: 'On the first visit a setup wizard asks which courses you want to study.' },
        { de: 'Je Kurs lässt sich ein Prüfungstermin setzen.', en: 'An exam date can be set for each course.' },
        { de: 'Ein Kurs lässt sich zurücksetzen, dann beginnt der Lernstand dort von vorn.', en: 'A course can be reset, and its learning progress then starts over.' },
        { de: 'Lernseiten bestehen aus Text mit Info-Kästen, Tabellen, Formeln, Schrittfolgen und Fallbeispielen.', en: 'Study pages combine text with info boxes, tables, formulas, step lists and worked scenarios.' },
        { de: 'Eine Seite gilt erst als gelesen, wenn man lange genug auf ihr war oder es per Knopf bestätigt.', en: 'A page only counts as read after enough time on it or after confirming with a button.' },
        { de: 'Lernseiten lassen sich als Lesezeichen merken und gesammelt wieder aufrufen.', en: 'Study pages can be bookmarked and opened again from one list.' },
      ],
    },
    {
      titel: { de: 'Üben und Wiederholen', en: 'Practice and review' },
      punkte: [
        { de: 'Quizze gibt es je Thema und als Themenmix über einen ganzen Kurs.', en: 'Quizzes exist per topic and as a mixed set across a whole course.' },
        { de: 'Vor jeder Antwort gibt man an, wie sicher man sich ist.', en: 'Before each answer you state how sure you are.' },
        { de: 'Nach einer falschen Antwort steht ein Satz, warum genau diese Option falsch ist.', en: 'After a wrong answer a sentence explains why exactly that option is wrong.' },
        { de: 'Im Erklärmodus kommt nach einem Fehler einige Fragen später eine ähnliche Frage aus demselben Thema.', en: 'In explanation mode, a similar question from the same topic follows a few questions after a mistake.' },
        { de: 'Fehler im Stoff lassen sich direkt an der Frage melden.', en: 'Mistakes in the material can be reported right at the question.' },
        { de: 'Die Wiederholung plant fällige Fragen nach Abstand, Sicherheit und Fehlern neu ein.', en: 'Review schedules due questions again based on time passed, confidence and mistakes.' },
        { de: 'Das Fehlertraining sammelt falsch beantwortete Fragen und übt sie gezielt.', en: 'Error training collects wrongly answered questions and drills them on purpose.' },
        { de: 'Eine eigene Liste zeigt Fragen, die man sicher und trotzdem falsch beantwortet hat.', en: 'A separate list shows questions answered with confidence and still wrong.' },
        { de: 'Kurse mit Kartenstapeln haben Karteikarten mit vier Bewertungsstufen.', en: 'Courses with card decks offer flashcards with four rating levels.' },
      ],
    },
    {
      titel: { de: 'Weitere Lernwege', en: 'Other ways to learn' },
      punkte: [
        { de: 'Praxisaufgaben lassen sich durch Sortieren, Lückentexte, Zuordnen und Befehlszeilen lösen.', en: 'Hands-on tasks are solved by ordering, filling gaps, matching pairs and typing commands.' },
        { de: 'Weitere Aufgabentypen sind Netzwerkpläne und Konfigurationen in mehreren Schritten.', en: 'Further task types are network diagrams and configurations over several steps.' },
        { de: 'Bei der Feynman-Übung erklärt man ein Thema in eigenen Worten und hakt die Kernpunkte ab.', en: 'In the Feynman exercise you explain a topic in your own words and tick off its key points.' },
        { de: 'Interaktive Lektionen führen Schritt für Schritt durch ein Thema.', en: 'Interactive lessons guide you through a topic step by step.' },
        { de: 'Der Rechentrainer für Lagerlogistik stellt Aufgaben mit jedes Mal neuen Zahlen.', en: 'The warehouse logistics calculation trainer sets problems with new numbers every time.' },
        { de: 'Der Rechentrainer deckt Bestände, Lagerkosten, Nutzung und Verladen ab.', en: 'The calculation trainer covers stock levels, storage costs, utilisation and loading.' },
      ],
    },
    {
      titel: { de: 'Prüfung simulieren', en: 'Exam simulation' },
      punkte: [
        { de: 'Eine Probeklausur zieht bei jedem Durchlauf neue Fragen aus Pools je Prüfungsgebiet.', en: 'A mock exam draws new questions from pools per exam area on every run.' },
        { de: 'Die Probeklausur läuft unter einer Uhr und wertet am Ende je Gebiet aus.', en: 'The mock exam runs against a clock and is graded per area at the end.' },
        { de: 'Für Lagerlogistik gibt es einen Prüfungssatz aus Praxisaufgaben unter Zeitvorgabe.', en: 'Warehouse logistics has an exam set of hands-on tasks under a time limit.' },
        { de: 'Der Prüfungstag spielt die drei schriftlichen Teile der Abschlussprüfung nacheinander durch.', en: 'The exam day runs the three written parts of the final exam one after another.' },
                { de: 'Jeder Teil bekommt eine Note nach dem IHK-Notenschlüssel, dazu gibt es einen gewichteten Schnitt.', en: 'Each part gets a grade based on the IHK grading scale, plus a weighted average.' },
        { de: 'Nach dem Prüfungstag stehen die schwächsten Themen aus allen Teilen in einer Liste.', en: 'After the exam day the weakest topics from all parts are shown in one list.' },
        { de: 'Ein laufender Prüfungsteil übersteht das Schließen der App, Antworten und Endzeit bleiben erhalten.', en: 'A running exam part survives the app being closed, and answers and end time are kept.' },
        { de: 'Je Kurs zeigt die App eine Bestehenswahrscheinlichkeit und ein voraussichtliches Bereit-Datum.', en: 'For each course the app shows a chance of passing and an estimated ready date.' },
      ],
    },
    {
      titel: { de: 'Startseite und Fortschritt', en: 'Home and progress' },
      punkte: [
        { de: 'Die Karte „Heute“ zeigt fällige Wiederholungen aller Kurse und je Kurs den nächsten Schritt.', en: 'The “Today” card shows due reviews from all courses and the next step for each course.' },
        { de: 'Steht ein Prüfungstermin an, rückt dieser Kurs nach oben und bekommt ein vorgeschlagenes Tagespensum.', en: 'When an exam date is near, that course moves to the top with a suggested daily workload.' },
        { de: 'Ein Tages- oder Wochenziel in Minuten lässt sich setzen und ist anfangs aus.', en: 'A daily or weekly goal in minutes can be set and is off by default.' },
        { de: 'Lernzeit zählt nur, solange die Seite offen ist und bedient wird.', en: 'Study time only counts while the page is open and in use.' },
        { de: 'Die Statistik zeigt Quizze, Praxisaufgaben, Lernzeit und den Verlauf je Thema.', en: 'The statistics page shows quizzes, hands-on tasks, study time and the history per topic.' },
        { de: 'Der Verlauf listet jeden Quiz- und Aufgabenversuch, je Versuch mit Antworten und Themen.', en: 'The history lists every quiz and task attempt, each with its answers and topics.' },
        { de: 'Die Wissenskarte zeigt Gekonntes in der Mitte und den sinnvollen nächsten Stoff im Ring darum.', en: 'The knowledge map puts what you know in the centre and sensible next material in the ring around it.' },
      ],
    },
    {
      titel: { de: 'Konto und Android-App', en: 'Account and Android app' },
      punkte: [
        { de: 'Die Anmeldung geht mit E-Mail und Passwort oder mit einem Google-Konto.', en: 'Sign-in works with email and password or with a Google account.' },
        { de: 'Hell oder dunkel ist je Konto wählbar.', en: 'Light or dark mode can be chosen per account.' },
        { de: 'Bei IT-Zertifikaten lassen sich Stoff und Prüfungsfragen getrennt auf Deutsch oder Englisch stellen.', en: 'For IT certifications, material and exam questions can each be set to German or English.' },
        { de: 'Das Konto lässt sich selbst löschen.', en: 'Users can delete their own account.' },
        { de: 'In einigen Kursen sind die ersten Themen frei und der Rest gehört zu Premium.', en: 'In some courses the first topics are free and the rest is part of Premium.' },
        { de: 'Die Android-App nutzt dasselbe Konto und hat Tabs für Heute, Lernen, Karten und Fortschritt.', en: 'The Android app uses the same account and has tabs for today, learning, cards and progress.' },
        { de: 'In der Android-App gibt es auch Prüfungstag, Rechentrainer und Wissenskarte.', en: 'The Android app also includes the exam day, the calculation trainer and the knowledge map.' },
        { de: 'Die Android-App meldet neue Fassungen selbst und spielt sie nach einer Bestätigung ein.', en: 'The Android app announces new versions itself and installs them after a confirmation.' },
      ],
    },
  ],
};
