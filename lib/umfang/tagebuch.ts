import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'tagebuch',
  stand: '2026-12-09',
  bereiche: [
    {
      titel: { de: 'Schreiben', en: 'Writing' },
      punkte: [
        { de: 'Je Tag gibt es genau einen Eintrag mit einer freien Schreibfläche.', en: 'Each day has exactly one entry with a free writing area.' },
        { de: 'Der Text wird nach einer kurzen Schreibpause von selbst gespeichert.', en: 'The text is saved automatically after a short pause in typing.' },
        { de: 'Speichern geht auch per Knopf oder mit Strg+Enter.', en: 'Saving also works with a button or with Ctrl+Enter.' },
        { de: 'Beim Verlassen der Seite oder beim Wechsel in einen anderen Tab wird ein offener Stand gesichert.', en: 'Unsaved text is stored when the page is left or the tab goes into the background.' },
        { de: 'Die Kopfzeile zeigt, ob gerade gespeichert wird oder ob noch Änderungen offen sind.', en: 'The header shows whether saving is in progress or whether changes are still pending.' },
        { de: 'Ein Eintrag lässt sich nach einer Rückfrage löschen.', en: 'An entry can be deleted after a confirmation prompt.' },
      ],
    },
    {
      titel: { de: 'Tagesbefinden', en: 'How the day felt' },
      punkte: [
        { de: 'Stimmung wird mit gut, neutral oder mies festgehalten.', en: 'Mood is recorded as good, neutral or bad.' },
        { de: 'Energie wird mit hoch, mittel oder niedrig festgehalten.', en: 'Energy is recorded as high, medium or low.' },
        { de: 'Der Schlaf wird mit gut, mittel oder schlecht festgehalten.', en: 'Sleep is recorded as good, medium or poor.' },
        { de: 'Diese drei Werte gehen an den Kalender, wo sie in die Tagesplanung einfließen.', en: 'These three values are passed to the calendar, where they feed into planning the day.' },
        { de: 'Der Freitext geht nie an den Kalender, eine feste Liste erlaubt nur die drei Werte.', en: 'The free text never goes to the calendar, a fixed list allows only the three values.' },
      ],
    },
    {
      titel: { de: 'Blättern und Finden', en: 'Browsing and finding' },
      punkte: [
        { de: 'Knöpfe blättern einen Tag oder eine Woche vor und zurück.', en: 'Buttons move one day or one week forward and back.' },
        { de: 'Die Pfeiltasten blättern um einen Tag, solange kein Eingabefeld aktiv ist.', en: 'The arrow keys move by one day as long as no input field is active.' },
        { de: 'Ein Datumsfeld springt direkt auf einen bestimmten Tag.', en: 'A date field jumps straight to a chosen day.' },
        { de: 'Der Knopf „Heute“ führt zurück zum aktuellen Tag.', en: 'The “Today” button leads back to the current day.' },
        { de: 'Tage in der Zukunft lassen sich nicht öffnen.', en: 'Days in the future cannot be opened.' },
        { de: 'Eine Jahresleiste zeigt jeden Tag mit Eintrag und nennt dessen ungefähre Länge in Wörtern.', en: 'A year strip marks each day with an entry and gives its rough length in words.' },
        { de: 'Die Suche über ein Jahr entschlüsselt die Einträge im Browser und zeigt Fundstellen mit Ausschnitt.', en: 'Search across a year decrypts the entries in the browser and shows matches with an excerpt.' },
      ],
    },
    {
      titel: { de: 'Erinnerung am Rand', en: 'Reminders alongside' },
      punkte: [
        { de: 'Neben dem Eintrag steht der Tagestyp aus dem Kalender.', en: 'The day type from the calendar is shown next to the entry.' },
        { de: 'Daneben stehen die Termine des Tages mit Uhrzeit.', en: 'The appointments of the day are listed alongside with their times.' },
        { de: 'Geburtstage des Tages erscheinen in derselben Liste.', en: 'Birthdays of the day appear in the same list.' },
        { de: 'Tagestyp und Termine werden nur angezeigt und nicht im Eintrag gespeichert.', en: 'Day type and appointments are only displayed and are not stored in the entry.' },
      ],
    },
    {
      titel: { de: 'Verschlüsselung', en: 'Encryption' },
      punkte: [
        { de: 'Jeder Eintrag wird im Browser verschlüsselt, der Server bekommt nur den verschlüsselten Text.', en: 'Every entry is encrypted in the browser, and the server only receives the encrypted text.' },
        { de: 'Beim Einrichten entstehen eine Passphrase mit mindestens zwölf Zeichen und ein Wiederherstellungsschlüssel.', en: 'Setup creates a passphrase of at least twelve characters and a recovery key.' },
        { de: 'Der Wiederherstellungsschlüssel lässt sich kopieren oder ausdrucken.', en: 'The recovery key can be copied or printed.' },
        { de: 'Mit dem Wiederherstellungsschlüssel lässt sich das Tagebuch öffnen und eine neue Passphrase setzen.', en: 'The recovery key opens the journal and allows a new passphrase to be set.' },
        { de: 'Der Schlüssel bleibt nur im Arbeitsspeicher, nach dem Neuladen ist die Passphrase wieder nötig.', en: 'The key stays in memory only, so the passphrase is needed again after a reload.' },
        { de: 'Der Knopf „Zuklappen“ verschließt das Tagebuch sofort.', en: 'The “Lock” button closes the journal at once.' },
        { de: 'Das Protokoll des Dienstes enthält keine Datumsangaben der Einträge.', en: 'The service log contains no dates of entries.' },
      ],
    },
  ],
};
