import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'notizen',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Schreiben', en: 'Writing' },
      punkte: [
        { de: 'Notizen werden in Markdown geschrieben, mit Umschalter zwischen Schreiben und Vorschau.', en: 'Notes are written in Markdown, with a switch between writing and preview.' },
        { de: 'Bilder und Dateien lassen sich als Anhang hochladen.', en: 'Images and files can be uploaded as attachments.' },
        { de: 'Abhakbare Listen im Text zeigen an der Notiz, wie viele Punkte erledigt sind.', en: 'Checklists in the text show on the note how many items are done.' },
        { de: 'Sind alle Punkte erledigt, bietet die App an, die Notiz ins Archiv zu legen.', en: 'Once all items are done, the app offers to move the note to the archive.' },
        { de: 'Frühere Stände einer Notiz lassen sich ansehen und wiederherstellen.', en: 'Earlier versions of a note can be viewed and restored.' },
        { de: 'In der Android-App setzen Knöpfe Fett und andere Formate um markierten Text.', en: 'In the Android app, buttons apply bold and other formats to selected text.' },
      ],
    },
    {
      titel: { de: 'Ordnen und Finden', en: 'Organising and finding' },
      punkte: [
        { de: 'Notizbücher mit eigener Farbe ordnen die Notizen.', en: 'Notebooks with their own colour organise the notes.' },
        { de: 'Tags lassen sich frei vergeben und als Filter nutzen.', en: 'Tags can be assigned freely and used as filters.' },
        { de: 'Die Volltextsuche durchsucht Titel, Text und Tags.', en: 'Full-text search looks through title, text and tags.' },
                { de: 'Filter gibt es nach Notizbuch, Tag und Projekt.', en: 'Filters exist for notebook, tag and project.' },
        { de: 'Ein weiterer Filter zeigt nur Notizen mit Anhang, Termin, Aufgabe, Kontakt, Verweisen oder geteiltem Link.', en: 'Another filter shows only notes with an attachment, appointment, task, contact, references or a shared link.' },
        { de: 'Über der Liste zählen Kacheln alle, angeheftete, heute geänderte und Notizen mit offener Aufgabe, ein Tipp filtert.', en: 'Tiles above the list count all notes, pinned ones, those changed today and those with an open task, and a tap filters.' },
        { de: 'Sortiert wird nach letzter Änderung, nach Anlegedatum oder nach Titel.', en: 'Sorting is by last change, by creation date or by title.' },
        { de: 'Notizen lassen sich anheften, archivieren und in ein anderes Notizbuch verschieben, auch mehrere auf einmal.', en: 'Notes can be pinned, archived and moved to another notebook, several at once as well.' },
        { de: 'Gelöschte Notizen bleiben 30 Tage im Papierkorb.', en: 'Deleted notes stay in the bin for 30 days.' },
      ],
    },
    {
      titel: { de: 'Notizen verbinden', en: 'Linking notes' },
      punkte: [
        { de: 'Ein Verweis in doppelten eckigen Klammern verlinkt eine andere Notiz.', en: 'A reference in double square brackets links to another note.' },
        { de: 'Beim Tippen eines Verweises schlägt die App passende Titel vor.', en: 'While typing a reference, the app suggests matching titles.' },
        { de: 'Ein Verweis auf eine Notiz, die es noch nicht gibt, legt sie auf Klick an.', en: 'A reference to a note that does not exist yet creates it with one click.' },
        { de: 'Jede Notiz zeigt, wohin sie verweist und wo sie erwähnt wird.', en: 'Every note shows what it refers to and where it is mentioned.' },
        { de: 'Zwei Notizen lassen sich auch ohne Verweis im Text von Hand verbinden.', en: 'Two notes can also be connected by hand without a reference in the text.' },
        { de: 'Die Ansicht „Netz“ zeigt alle Notizen als Punkte mit ihren Verbindungen, mit Suche, Filter und Zoom.', en: 'The “Network” view shows all notes as dots with their connections, with search, filters and zoom.' },
      ],
    },
    {
      titel: { de: 'Mit anderen Apps', en: 'With other apps' },
      punkte: [
        { de: 'Eine Notiz lässt sich mit Termin, Aufgabe, Ziel, Projekt, Kontakt oder Brief verknüpfen.', en: 'A note can be linked to an appointment, task, goal, project, contact or letter.' },
        { de: 'Aus einer Notiz entsteht per Knopf eine Aufgabe mit demselben Titel.', en: 'A button turns a note into a task with the same title.' },
        { de: 'Am Termin, an der Aufgabe und am Projekt lässt sich direkt eine neue Notiz anlegen.', en: 'A new note can be started right on the appointment, the task or the project.' },
        { de: 'Anleitungen aus der App Wissen öffnen sich als Notiz im Buch „Anleitungen“.', en: 'Guides from the Knowledge app open as a note in the “Guides” notebook.' },
      ],
    },
    {
      titel: { de: 'Teilen', en: 'Sharing' },
      punkte: [
        { de: 'Eine Notiz lässt sich per Link teilen, die Leseseite braucht kein Konto.', en: 'A note can be shared by link, and the reading page needs no account.' },
        { de: 'Ein Link gilt einen Tag, sieben Tage, 30 Tage, ein Jahr oder ohne Ablauf.', en: 'A link is valid for one day, seven days, 30 days, one year or without expiry.' },
        { de: 'Ein Link kann ein Passwort haben oder nur einmal abrufbar sein.', en: 'A link can have a password or work for a single view only.' },
        { de: 'Auf Wunsch wird die geteilte Notiz im Browser verschlüsselt, der Schlüssel steht nur im Link.', en: 'If wanted, the shared note is encrypted in the browser and the key is only in the link.' },
        { de: 'Anhänge lassen sich mitgeben.', en: 'Attachments can be included.' },
        { de: 'Eine Übersicht listet alle geteilten Links, jeder lässt sich einzeln widerrufen.', en: 'An overview lists all shared links, and each one can be revoked on its own.' },
      ],
    },
    {
      titel: { de: 'Private Notizen', en: 'Private notes' },
      punkte: [
        { de: 'Private Notizen werden im Gerät verschlüsselt und sind nur dort lesbar.', en: 'Private notes are encrypted on the device and can only be read there.' },
        { de: 'Sie öffnen sich mit derselben Passphrase wie das Tagebuch.', en: 'They open with the same passphrase as the journal.' },
        { de: 'In einem als gemeinsam markierten Notizbuch bleiben neue Notizen im Klartext.', en: 'In a notebook marked as shared, new notes stay in plain text.' },
        { de: 'Die Android-App entsperrt private Notizen auf Wunsch per Fingerabdruck.', en: 'The Android app can unlock private notes with a fingerprint.' },
        { de: 'Auf Android und Linux bleiben Änderungen ohne Verbindung gespeichert und gehen später an den Dienst.', en: 'On Android and Linux, changes made offline are kept and sent to the service later.' },
      ],
    },
  ],
};
