import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'post',
  stand: '2026-12-25',
  bereiche: [
    {
      titel: { de: 'Briefe erfassen', en: 'Capturing letters' },
      satz: {
        de: 'Erfasst wird im Briefkasten, einer eigenen Oberfläche, die für das Telefon gebaut ist.',
        en: 'Letters are captured in the letterbox, a separate interface built for the phone.',
      },
      punkte: [
        { de: 'Scannen öffnet direkt die Kamera des Telefons, ein Foto ist eine Seite.', en: 'Scan opens the phone camera straight away, and each photo is one page.' },
        { de: 'Mehrere Fotos hintereinander werden zu einem Brief mit mehreren Seiten.', en: 'Several photos in a row become one letter with several pages.' },
        { de: 'Das Hochladen läuft im Hintergrund, der nächste Brief kann sofort folgen.', en: 'Uploading runs in the background, so the next letter can follow right away.' },
        { de: 'Ein Foto wird auf den Blattrand zugeschnitten, gerade gerückt und als PDF abgelegt.', en: 'A photo is cropped to the edge of the sheet, straightened and stored as a PDF.' },
        { de: 'Bilder und PDF lassen sich auch als Datei hochladen.', en: 'Images and PDFs can also be uploaded as files.' },
        { de: 'Ein Formular nimmt Titel, Absender, Kategorie, Eingangsdatum, Briefdatum, Notizen und Tags auf.', en: 'A form records title, sender, category, date received, letter date, notes and tags.' },
        { de: 'Viele Dateien auf einmal ergeben je Datei einen eigenen Brief.', en: 'Many files at once produce a separate letter for each file.' },
        { de: 'Eine Sprachnotiz wird aufgenommen, in Text umgewandelt und als Brief gespeichert.', en: 'A voice memo is recorded, turned into text and saved as a letter.' },
      ],
    },
    {
      titel: { de: 'Texterkennung und Suche', en: 'Text recognition and search' },
      punkte: [
        { de: 'Die Texterkennung liest deutsche Briefe aus Fotos und aus jeder Seite eines PDF.', en: 'Text recognition reads German letters from photos and from every page of a PDF.' },
        { de: 'Beim Scannen läuft sie gleich mit, sonst startet sie auf Knopfdruck.', en: 'It runs straight away when scanning, otherwise it starts at the press of a button.' },
        { de: 'Die Suche geht über Titel, Absender, Notizen und den erkannten Text aller Briefe.', en: 'Search covers title, sender, notes and the recognised text of every letter.' },
        { de: 'Mehrere Wörter müssen alle vorkommen, Anführungszeichen suchen eine feste Wortfolge.', en: 'Several words must all appear, and quotation marks search for an exact phrase.' },
        { de: 'Filter gibt es für Kategorie, Absender, Tag, Jahr und offen oder erledigt, jeweils mit Anzahl.', en: 'There are filters for category, sender, tag, year and open or done, each with a count.' },
        { de: 'Alle Filter stehen in der Adresse, ein Lesezeichen zeigt später dieselbe Liste.', en: 'All filters are kept in the address, so a bookmark shows the same list later.' },
      ],
    },
    {
      titel: { de: 'Fristen', en: 'Deadlines' },
      punkte: [
        { de: 'Aus dem erkannten Text wird eine Frist vorgeschlagen, etwa bei „zahlbar bis“ oder „innerhalb von 14 Tagen“.', en: 'A deadline is suggested from the recognised text, for example from “payable by” or “within 14 days”.' },
        { de: 'Der Vorschlag folgt festen Regeln und wird erst mit „Übernehmen“ zur Frist.', en: 'The suggestion follows fixed rules and only becomes a deadline after “Apply”.' },
        { de: 'Eine Frist lässt sich am Brief auch von Hand setzen oder entfernen.', en: 'A deadline can also be set or removed by hand on the letter.' },
        { de: 'Die Übersicht zeigt offene Fristen, die früheste zuerst und überfällige in Rot.', en: 'The overview lists open deadlines, earliest first and overdue ones in red.' },
        { de: 'Ein Brief wird als erledigt abgehakt, das lässt sich wieder zurücknehmen.', en: 'A letter is ticked off as done, and that can be undone.' },
        { de: 'Neu eingegangene Briefe mit einer erkannten, noch nicht bestätigten Frist stehen gesondert zur Prüfung da.', en: 'Recent letters with a detected but unconfirmed deadline are listed separately for review.' },
      ],
    },
    {
      titel: { de: 'Verträge und Kündigung', en: 'Contracts and notice' },
      punkte: [
        { de: 'Ein Vertrag hält Art, Vertragsnummer, Monatsbetrag, Beginn, Ende und Kündigungsfrist in Monaten fest.', en: 'A contract records type, contract number, monthly amount, start, end and notice period in months.' },
        { de: 'Der letzte Kündigungstag wird aus Vertragsende und Kündigungsfrist berechnet.', en: 'The last day to give notice is worked out from the end date and the notice period.' },
        { de: 'Post zeigt die laufenden Verträge mit Monatsbetrag, die nächste Kündigungsfrist zuerst.', en: 'Post lists the running contracts with their monthly amount, the nearest notice date first.' },
        { de: 'Verträge mit 30 Tagen oder weniger bis zur Frist sind farbig hervorgehoben.', en: 'Contracts with 30 days or less left until the deadline are highlighted in colour.' },
        { de: '„Frist in den Kalender“ legt die Kündigungsfrist als Termin im Kalender an.', en: '“Deadline to calendar” adds the notice date as an appointment in the calendar.' },
      ],
    },
    {
      titel: { de: 'Ordnen und Aufbewahren', en: 'Sorting and keeping' },
      punkte: [
        { de: 'Jeder Brief bekommt eine Kategorie, etwa Rechnung, Vertrag, Behörde, Versicherung oder Bank.', en: 'Each letter gets a category, such as invoice, contract, authority, insurance or bank.' },
        { de: 'Eigene Tags mit Farbe lassen sich anlegen und an Briefe hängen.', en: 'Custom tags with a colour can be created and attached to letters.' },
        { de: 'Archivieren nimmt einen erledigten Brief aus der Liste.', en: 'Archiving removes a finished letter from the list.' },
        { de: 'Die Wiedervorlage blendet einen Brief bis zu einem gewählten Tag aus.', en: 'A follow-up date hides a letter until the chosen day.' },
        { de: 'Gelöschte Briefe landen im Papierkorb und lassen sich dort wiederherstellen oder endgültig löschen.', en: 'Deleted letters go to the bin, where they can be restored or deleted for good.' },
        { de: 'Ein Brief lässt sich als PDF mit Deckblatt, Scans und erkanntem Text herunterladen.', en: 'A letter can be downloaded as a PDF with a cover page, the scans and the recognised text.' },
      ],
    },
    {
      titel: { de: 'Post in Saganta', en: 'Mail in Saganta' },
      satz: {
        de: 'Post ist die Saganta-App zum Lesen und Abarbeiten, der Briefkasten das Werkzeug zum Erfassen.',
        en: 'Mail is the Saganta app for reading and working through letters, and the letterbox is the tool for capturing them.',
      },
      punkte: [
        { de: 'Alle Briefe stehen in einer Liste, der neueste oben, mit Absender, Tags und Zahl der Scans.', en: 'All letters appear in one list, newest first, with sender, tags and number of scans.' },
        { de: 'Knöpfe filtern die Liste nach Kategorie.', en: 'Buttons filter the list by category.' },
        { de: 'Ein geöffneter Brief zeigt Tags, Notiz, den erkannten Volltext und die Scans.', en: 'An open letter shows its tags, note, the full recognised text and the scans.' },
        { de: 'Scans und PDF öffnen direkt im Browser, auch in langen Dateien lässt sich zu jeder Seite springen.', en: 'Scans and PDFs open straight in the browser, and even in long files you can jump to any page.' },
        { de: 'Ein geöffneter Brief hat eine eigene Adresse und lässt sich verlinken.', en: 'An open letter has its own address and can be linked to.' },
      ],
    },
    {
      titel: { de: 'Auf dem Telefon', en: 'On the phone' },
      punkte: [
        { de: 'Die Android-App zeigt die Briefe mit Suche und trennt Offenes von Erledigtem und Archiviertem.', en: 'The Android app lists the letters with search and keeps open ones apart from done and archived ones.' },
        { de: 'Ein Brief zeigt Kurzfassung, Seiten und erkannten Text, eine erkannte Frist lässt sich mit einem Tipp übernehmen.', en: 'A letter shows its summary, pages and recognised text, and a detected deadline can be taken over with one tap.' },
        { de: 'Fristen lassen sich setzen und entfernen, ein Brief lässt sich zurückstellen.', en: 'Deadlines can be set and removed, and a letter can be put off until later.' },
        { de: 'Gescannt wird mit der Kamera, die Seiten liegen bis zum Hochladen nur im Arbeitsspeicher.', en: 'Scanning uses the camera, and the pages stay in memory only until they are uploaded.' },
        { de: 'Auf dem Telefon liegt außer der Anmeldung nichts, die App sperrt sich nach 30 Sekunden im Hintergrund und lässt keine Bildschirmfotos zu.', en: 'Nothing but the login is stored on the phone, the app locks itself after 30 seconds in the background and blocks screenshots.' },
      ],
    },
  ],
};
