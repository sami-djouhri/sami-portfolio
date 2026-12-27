import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'kontakte',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Adressbuch', en: 'Address book' },
      punkte: [
        { de: 'Ein Kontakt hat Name, Gruppe, Geburtstag, Notiz und beliebig viele Nummern, Mails und Adressen, jede mit ihrer Art, dazu Webseiten.', en: 'A contact has a name, group, birthday, note and any number of phone numbers, mails and addresses, each with its type, plus websites.' },
        { de: 'Beziehungen zu anderen Kontakten haben eine frei wählbare Art und stehen auch beim anderen Kontakt, etwa „ist Schwester von“.', en: 'Relationships to other contacts have a freely chosen type and also show on the other contact, such as “is sister of”.' },
        { de: 'Ein Profilbild geht auf 256 Pixel verkleinert zum Dienst und wird dort verschlüsselt abgelegt.', en: 'A profile picture is scaled down to 256 pixels before it reaches the service and is stored there encrypted.' },
        { de: 'Zu jedem Kontakt lassen sich beliebig viele eigene Jahrestage mit Bezeichnung anlegen.', en: 'Each contact can get any number of custom anniversaries with a label.' },
        { de: 'Die Suche findet Name, Nummer, Mail und Ort, dazu gibt es einen Filter nach Gruppe.', en: 'Search covers name, number, mail and place, and there is a filter by group.' },
        { de: 'Tragen zwei Kontakte denselben Namen, unterscheidet sie ein Zusatz hinter dem Namen, der nur verschlüsselt gespeichert wird.', en: 'If two contacts share a name, an addition after the name tells them apart, and it is stored only in encrypted form.' },
        { de: 'Die Detailseite hat Knöpfe zum Anrufen und zum Schreiben einer Mail.', en: 'The detail page has buttons to call and to write an email.' },
        { de: 'Die Startseite listet Geburtstage und Jahrestage der nächsten 30 Tage.', en: 'The start page lists birthdays and anniversaries of the next 30 days.' },
        { de: 'Gelöschte Kontakte liegen 30 Tage im Papierkorb und lassen sich zurückholen.', en: 'Deleted contacts stay in the bin for 30 days and can be restored.' },
      ],
    },
    {
      titel: { de: 'Verschlüsselte Kontakte', en: 'Encrypted contacts' },
      punkte: [
        { de: 'Nach dem ersten Entsperren liegen alle Kontakte samt Papierkorb verschlüsselt beim Dienst.', en: 'After the first unlock, all contacts including the bin are stored encrypted by the service.' },
        { de: 'Entschlüsselt wird nur im Browser oder in der App.', en: 'Decryption happens only in the browser or in the app.' },
        { de: 'Dieselbe Passphrase öffnet Tagebuch, Notizen und Kontakte.', en: 'The same passphrase opens the journal, the notes and the contacts.' },
        { de: 'Im Browser sperrt sich die Ansicht nach 15 Minuten ohne Nutzung in allen Tabs zugleich.', en: 'In the browser the view locks itself after 15 idle minutes, in all tabs at once.' },
        { de: 'Ohne Passphrase öffnet der Notfallzettel die Kontakte.', en: 'Without the passphrase, the recovery sheet opens the contacts.' },
      ],
    },
    {
      titel: { de: 'Mit anderen Apps', en: 'With other apps' },
      punkte: [
        { de: 'Geburtstage und Jahrestage erscheinen als Termine im Kalender.', en: 'Birthdays and anniversaries appear as appointments in the calendar.' },
        { de: 'Bei verschlüsselten Kontakten steht im Kalender nur „Geburtstag (privat)“ ohne Namen.', en: 'For encrypted contacts the calendar shows only “Birthday (private)” without a name.' },
        { de: 'Antwortet der Kalender nicht, holt der Dienst den Abgleich alle zehn Minuten nach.', en: 'If the calendar does not respond, the service retries the sync every ten minutes.' },
        { de: 'Ein Kontakt lässt sich mit Terminen aus dem Kalender verknüpfen, die Terminkarte nennt ihn dann.', en: 'A contact can be linked to appointments from the calendar, and the appointment card then names it.' },
        { de: 'Unter jedem Kontakt stehen die Projekte aus der App Projekte, an denen er beteiligt ist.', en: 'Each contact shows the projects from the Projects app that they are involved in.' },
        { de: 'Unter jedem Kontakt stehen seine verknüpften Notizen.', en: 'Each contact lists its linked notes.' },
        { de: 'Aus der Adresse wird ein Punkt auf der Karte, gesucht über eine eigene Adresssuche ohne fremden Dienst.', en: 'The address becomes a point on the map, looked up with an in-house address search and no outside service.' },
        { de: 'Die Wohnorte sind eine eigene Ebene in Karten.', en: 'Home towns are a separate layer in Maps.' },
      ],
    },
    {
      titel: { de: 'Auf dem Android-Handy', en: 'On the Android phone' },
      punkte: [
        { de: 'Ein eigenes Konto „Saganta“ hält die Kontakte im Telefonbuch des Handys, in beide Richtungen.', en: 'A separate “Saganta” account keeps the contacts in the phone’s address book, in both directions.' },
        { de: 'Neue Kontakte aus dem Telefonbuch lassen sich laufend übernehmen, dabei werden nur leere Felder ergänzt.', en: 'New contacts from the phone’s address book can be imported continuously, filling only empty fields.' },
        { de: 'Die App erinnert am Tag und drei Tage vorher an Geburtstage und Jahrestage.', en: 'The app sends a reminder on the day and three days before a birthday or anniversary.' },
        { de: 'Ein Anruffilter lässt unbekannte, unterdrückte oder ausländische Nummern stumm klingeln, nach festen Regeln auf dem Gerät.', en: 'A call filter silences unknown, hidden or foreign numbers, using fixed rules on the device.' },
        { de: 'Doppelte Kontakte werden erkannt und auf Wunsch zusammengeführt.', en: 'Duplicate contacts are detected and merged on request.' },
        { de: 'Kontakte lassen sich als vCard teilen und aus einer vCard einlesen.', en: 'Contacts can be shared as a vCard and imported from a vCard.' },
        { de: 'Andere Saganta-Apps öffnen die Kontakte-App, um einen Kontakt auszuwählen.', en: 'Other Saganta apps open the contacts app to pick a contact.' },
        { de: 'Unterwegs bleiben die Kontakte lesbar, Änderungen warten bis zur nächsten Verbindung mit dem Heimnetz.', en: 'Away from home the contacts stay readable, and changes wait until the next connection to the home network.' },
      ],
    },
  ],
};
