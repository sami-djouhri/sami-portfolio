import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'news',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Meldungen lesen', en: 'Reading the news' },
      punkte: [
        { de: 'Berichte verschiedener Quellen zur selben Sache stehen zusammen auf einer Karte.', en: 'Reports from different sources on the same event share one card.' },
        { de: 'Eine Karte nennt die Zahl der Quellen und klappt die einzelnen Artikel auf.', en: 'A card shows how many sources it has and expands to list the individual articles.' },
        { de: 'Die Ansicht lässt sich auf einzelne Artikel umschalten.', en: 'The view can be switched to single articles.' },
        { de: 'Reiter filtern nach Thema, ein Schalter zeigt nur Ungelesenes.', en: 'Tabs filter by topic, and a toggle shows only unread items.' },
        { de: 'Meldungen aus dem eigenen Wohnort sind markiert und rücken weiter nach oben.', en: 'News from my own town is marked and moves further up.' },
        { de: 'An jeder Meldung steht, warum sie so weit oben steht.', en: 'Each item states why it is ranked where it is.' },
        { de: 'Neuere Meldungen stehen höher, ältere sinken nach und nach ab.', en: 'Newer items rank higher, and older ones gradually sink.' },
      ],
    },
    {
      titel: { de: 'Merken und Bewerten', en: 'Saving and rating' },
      punkte: [
        { de: 'Jede Meldung lässt sich merken, die Liste „Gemerkt“ zeigt sie gesammelt.', en: 'Any item can be saved, and the “Saved” list shows them all together.' },
        { de: 'Meldungen lassen sich als gelesen oder wieder als ungelesen markieren.', en: 'Items can be marked as read or back as unread.' },
        { de: 'Die Knöpfe „Mehr davon“ und „Weniger davon“ heben oder senken Thema und Quelle.', en: 'The “More like this” and “Less like this” buttons raise or lower the topic and the source.' },
        { de: 'Eine Bewertung an einer Karte mit vielen Quellen zählt nur einmal.', en: 'A rating on a card with many sources counts only once.' },
        { de: 'Gelesen und gemerkt gelten für alle Artikel einer Karte zugleich.', en: 'Read and saved apply to every article on a card at once.' },
                { de: 'Ein Knopf an jeder Meldung öffnet die Schnelleingabe des Kalenders mit ihrem Titel.', en: 'A button on each item opens the calendar’s quick entry with its headline.' },
      ],
    },
    {
      titel: { de: 'Themen und Gelerntes', en: 'Topics and learning' },
      punkte: [
        { de: 'Je Thema lässt sich festlegen, ob es in der App erscheint und ob es vorgelesen wird.', en: 'For each topic you choose whether it appears in the app and whether it is read aloud.' },
        { de: 'Die Einstellungen zeigen jedes gelernte Gewicht für Thema und Quelle mit Plus oder Minus.', en: 'The settings show every learned weight for topic and source with a plus or minus.' },
        { de: 'Die Gewichte entstehen nach festen Regeln aus Bewertungen und Gelesenem, ohne Sprachmodell.', en: 'The weights come from fixed rules applied to ratings and reading, with no language model.' },
        { de: 'Ein Knopf setzt alles Gelernte auf null zurück.', en: 'One button resets everything learned to zero.' },
        { de: 'Jedes Konto hat eigene Themen, eigenen Lesestand und eigene Gewichte.', en: 'Each account has its own topics, reading state and weights.' },
      ],
    },
    {
      titel: { de: 'Tägliches Briefing', en: 'Daily briefing' },
      punkte: [
        { de: 'Jeden Morgen entsteht ein Briefing aus den gewählten Themen, jedes Thema mit eigener Gewichtung.', en: 'Every morning a briefing is built from the chosen topics, each with its own weighting.' },
        { de: 'Oben steht das Thema des Tages, darunter die Meldungen nach Themen geordnet.', en: 'The top story comes first, followed by the items grouped by topic.' },
        { de: 'Der Abschnitt „Dein Tag“ zeigt Tagestyp, Termine und den ersten Termin von morgen aus dem Kalender.', en: 'The “Your day” section shows the day type, appointments and tomorrow’s first appointment from the calendar.' },
        { de: 'Dazu kommt die Wettervorhersage für einen frei wählbaren Ort.', en: 'A weather forecast for a location of your choice is included.' },
        { de: 'Die Länge lässt sich zwischen kurz, mittel und lang wählen.', en: 'The length can be set to short, medium or long.' },
        { de: 'Frühere Briefings lassen sich über eine Datumsleiste wieder aufrufen.', en: 'Earlier briefings can be opened again from a date strip.' },
        { de: 'Merken, Gelesen und Bewerten gehen auch direkt im Briefing.', en: 'Saving, marking as read and rating also work right inside the briefing.' },
        { de: 'Ein Konto mit voller Rechenzeit kann eigene Stichwörter zu den Themen setzen und die Länge „lang“ wählen.', en: 'An account with full computing time can add its own keywords to topics and choose the “long” length.' },
      ],
    },
    {
      titel: { de: 'Anhören und Weitergeben', en: 'Listening and passing on' },
      punkte: [
        { de: 'Das Briefing gibt es als Sprachfassung, die im Haus mit einer eigenen Stimme entsteht.', en: 'The briefing comes as an audio version, produced in the house with its own voice.' },
        { de: 'Die Sprachfassung läuft direkt auf der Seite im Abspieler.', en: 'The audio version plays right on the page.' },
        { de: 'Ein privater Podcast-Link bringt das Briefing jeden Morgen in jede Podcast-App.', en: 'A private podcast link delivers the briefing to any podcast app every morning.' },
        { de: 'Der Link lässt sich jederzeit neu erzeugen, der alte wird dabei ungültig.', en: 'The link can be renewed at any time, which makes the old one invalid.' },
        { de: 'Für Home Assistant liegt eine fertige Konfiguration zum Kopieren bereit, mit Sensor und Skript zum Vorlesen.', en: 'For Home Assistant there is a ready configuration to copy, with a sensor and a script to read it aloud.' },
        { de: 'Wer möchte, lässt eine Meldung „Briefing fertig“ samt Audio-Link an eine eigene Adresse schicken.', en: 'Optionally a “briefing ready” message with an audio link can be sent to an address of your own.' },
      ],
    },
    {
      titel: { de: 'Am Lautsprecher zu Hause', en: 'On the speaker at home' },
      punkte: [
        { de: 'Home Assistant spielt das Briefing morgens über den Sprachlautsprecher im Haus.', en: 'Home Assistant plays the briefing in the morning on the voice speaker in the house.' },
        { de: 'Die Startzeit folgt der Aufstehzeit aus dem Kalender, je Tagestyp lässt sich eine feste Uhrzeit setzen.', en: 'The start time follows the wake-up time from the calendar, and a fixed time can be set per day type.' },
        { de: 'Nach der Begrüßung folgen Unwetterwarnungen, das Wetter mit Kleidungstipp, die Termine des Tages und die Meldungen.', en: 'After a greeting come weather warnings, the forecast with a clothing tip, the day’s appointments and the news.' },
        { de: 'Was in den letzten drei Tagen schon lief, kommt nicht noch einmal.', en: 'Anything aired in the last three days is not repeated.' },
        { de: 'Gespielt wird Abschnitt für Abschnitt, ein gespielter Abschnitt zählt als gelesen.', en: 'It plays section by section, and each section played counts as read.' },
        { de: 'Die Sprachbefehle „stopp“, „weiter“ und „spiel mein Briefing“ steuern die Wiedergabe.', en: 'The voice commands “stop”, “continue” and “play my briefing” control playback.' },
        { de: 'Ist niemand zu Hause, kommt das Briefing als Mitteilung aufs Handy.', en: 'If nobody is home, the briefing arrives on the phone as a notification.' },
      ],
    },
    {
      titel: { de: 'Quellen einsammeln', en: 'Collecting sources' },
      satz: {
        de: 'Hinter der App läuft eine eigene Nachrichten-Engine. Sie holt die Meldungen, bündelt und bewertet sie, die App liest aus ihr.',
        en: 'A news engine of its own runs behind the app. It fetches the stories, groups and scores them, and the app reads from it.',
      },
      punkte: [
        { de: 'Quellen können RSS- oder Atom-Feeds, YouTube-Kanäle oder Mastodon-Konten sein.', en: 'Sources can be RSS or Atom feeds, YouTube channels or Mastodon accounts.' },
        { de: 'Zu jedem Artikel wird beim Abholen der Volltext gelesen, wenn die Seite ihn frei zeigt.', en: 'For each article the full text is read during fetching if the page shows it freely.' },
        { de: 'Bezahlschranken und reine Cookie-Dialoge werden als eigener Status vermerkt.', en: 'Paywalls and pages that only show a cookie dialog are recorded with a status of their own.' },
        { de: 'Bei Videos dient das Transkript als Artikeltext.', en: 'For videos the transcript serves as the article text.' },
        { de: 'Die Seite „Quellen“ zeigt je Quelle, ob sie liefert, verstummt ist oder nie geliefert hat.', en: 'The “Sources” page shows for each source whether it delivers, has gone quiet or has never delivered.' },
        { de: 'Verwaltungskonten legen dort Quellen an, schalten sie ein und aus und geben ihnen ein Gewicht von 1 bis 10.', en: 'Admin accounts add sources there, switch them on and off and give them a weight from 1 to 10.' },
        { de: 'Dieselben Quellen nutzen auch die Discord-Bots des Hauses.', en: 'The house’s Discord bots use the same sources.' },
      ],
    },
    {
      titel: { de: 'Bündeln und bewerten', en: 'Grouping and scoring' },
      punkte: [
        { de: 'Jeder neue Artikel wird einer bestehenden Story zugeordnet oder eröffnet eine neue.', en: 'Every new article is assigned to an existing story or opens a new one.' },
        { de: 'Die Zuordnung rechnet mit Vektoren aus einem Modell im Haus, ohne Sprachmodell je Artikel.', en: 'The assignment works with vectors from a model in the house, without a language model per article.' },
        { de: 'Dasselbe Ereignis in mehreren Sprachen landet in derselben Story.', en: 'The same event in several languages ends up in the same story.' },
        { de: 'Dubletten derselben Meldung werden erkannt und nicht doppelt gezählt.', en: 'Duplicates of the same report are detected and not counted twice.' },
        { de: 'Jeder Artikel trägt mehrere Themenwerte, die nach festen Regeln aus Begriffslisten entstehen.', en: 'Every article carries several topic values, which come from term lists by fixed rules.' },
        { de: 'Wie weit eine Meldung reicht und wie nah sie am eigenen Ort ist, sind zwei getrennte Werte.', en: 'How far a story reaches and how close it is to home are two separate values.' },
        { de: 'Eine Story steigt mit der Zahl unabhängiger Quellen, die über sie berichten.', en: 'A story ranks higher the more independent sources report on it.' },
        { de: 'Fällt der Rechner für die Vektoren aus, rechnet die Engine mit einem einfachen lokalen Ersatz weiter.', en: 'If the machine for the vectors fails, the engine carries on with a simple local substitute.' },
      ],
    },
    {
      titel: { de: 'Texte und Meldungen', en: 'Texts and alerts' },
      punkte: [
        { de: 'Zu jeder Story gibt es eine neutrale Kurzfassung.', en: 'Every story has a neutral short summary.' },
        { de: 'Texte in der Stimme eines Discord-Bots entstehen nachts vorab mit einem Sprachmodell im Haus.', en: 'Texts in the voice of a Discord bot are written in advance at night with a language model in the house.' },
        { de: 'Ein Wochenrückblick fasst die wichtigsten Stories der Woche zusammen.', en: 'A weekly review sums up the most important stories of the week.' },
        { de: 'Fällt ein Modell aus, gilt die neutrale Kurzfassung.', en: 'If a model fails, the neutral summary is used.' },
        { de: 'Briefing-Abschnitte werden je Abschnitt als eigene Audiodatei vertont.', en: 'Briefing sections are turned into a separate audio file each.' },
        { de: 'Gravierende Meldungen kommen als Push-Nachricht aufs Handy, wenn eine zweite, unabhängige Quelle sie bestätigt.', en: 'Serious stories arrive on the phone as a push message when a second, independent source confirms them.' },
        { de: 'Jede Story wird höchstens einmal gemeldet.', en: 'Each story is reported at most once.' },
      ],
    },
    {
      titel: { de: 'Auf dem Android-Handy', en: 'On the Android phone' },
      punkte: [
        { de: 'Die App zeigt Stories oder einzelne Artikel, mit Themen-Reitern und einem Schalter für Ungelesenes.', en: 'The app shows stories or single articles, with topic tabs and a toggle for unread items.' },
        { de: 'Eine Leseansicht zeigt eine Story mit allen ihren Quellen.', en: 'A reading view shows a story with all its sources.' },
        { de: 'Merken, Gelesen, Mehr davon und Weniger davon gehen auch ohne Netz und werden später übertragen.', en: 'Save, read, more like this and less like this also work offline and are sent later.' },
        { de: 'Das Briefing wird zu Hause geladen und spielt auch unterwegs, mit Sprung zu jeder Meldung.', en: 'The briefing is downloaded at home and plays on the go, with a jump to each item.' },
        { de: 'Gehörte Meldungen gelten als gelesen.', en: 'Items you have listened to count as read.' },
        { de: 'Der Ton läuft Abschnitt für Abschnitt ohne Lücke, eine unterbrochene Wiedergabe setzt an derselben Stelle fort.', en: 'Audio plays section by section without a gap, and playback that was interrupted resumes at the same spot.' },
        { de: 'Die Leseansicht zeigt den vollen Text, gemerkte Meldungen bleiben auch ohne Netz lesbar.', en: 'The reading view shows the full text, and saved items stay readable offline.' },
        { de: 'Themen, Länge und Uhrzeit des Briefings lassen sich in der App einstellen.', en: 'Topics, length and time of the briefing can be set in the app.' },
      ],
    },
  ],
};
