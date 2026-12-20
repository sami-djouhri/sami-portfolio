import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'bibliothek',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Regal und Suche', en: 'Shelf and search' },
      punkte: [
        { de: 'Das Regal lässt sich nach Verfasser, nach Titel oder nach dem Datum der Aufnahme ordnen.', en: 'The shelf can be sorted by author, by title or by the date a book was added.' },
        { de: 'Ein Daumenregister von A bis Z springt zum Anfangsbuchstaben.', en: 'A thumb index from A to Z jumps to the first letter.' },
        { de: 'Das Suchfeld findet Bände nach Verfasser oder Titel.', en: 'The search field finds volumes by author or title.' },
        { de: 'Dasselbe Suchfeld findet auch Sätze im Text aller Bücher und schlägt die Stelle mit einem Klick auf.', en: 'The same search field also finds sentences in the text of every book and opens the passage in one click.' },
        { de: 'Bei einem Tippfehler ohne Treffer zeigt die Suche die Bände zum korrigierten Wort mit Hinweis.', en: 'If a typo finds nothing, the search shows volumes for the corrected word and says so.' },
        { de: 'Jede Kachel einer mehrbändigen Reihe trägt ihre Bandnummer auf dem Umschlag.', en: 'Each tile of a multi-volume series shows its volume number on the cover.' },
        { de: 'Bände ohne eigenen Umschlag bekommen einen gesetzten Leineneinband, dessen Farbe aus dem Titel stammt.', en: 'Volumes without a cover of their own get a typeset cloth binding whose colour comes from the title.' },
      ],
    },
    {
      titel: { de: 'Wo fange ich an?', en: 'Where do I start?' },
      punkte: [
        { de: 'Das Regal lässt sich nach Abteilung, Umfang, Reihe, Verfasser oder Sprache eingrenzen.', en: 'The shelf can be narrowed down by section, length, series, author or language.' },
        { de: 'Der Umfang wird als Lesezeit angegeben und aus dem Text des Bandes gerechnet.', en: 'Length is given as reading time and worked out from the text of the volume.' },
        { de: 'Ein Vorschlag nennt einen Band und begründet ihn mit Reihe, Verfasser oder Abteilung.', en: 'A suggestion names a volume and explains it by series, author or section.' },
        { de: 'Der Knopf „Etwas anderes“ holt einen neuen Vorschlag.', en: 'The “Something else” button fetches a new suggestion.' },
        { de: 'Ein eigenes Fach zeigt die Bände der letzten dreißig Tage.', en: 'A separate shelf shows the volumes added in the last thirty days.' },
        { de: 'Wer einen Verfasser antippt, sieht Lebensdaten und zwei Sätze aus der Wikipedia im Haus.', en: 'Tapping an author shows dates of birth and death and two sentences from the in-house Wikipedia.' },
        { de: 'Unter dem Inhalt eines Bandes stehen ähnliche Bände, jeweils mit dem Grund für die Nähe.', en: 'Below a volume’s contents, similar volumes are listed, each with the reason they are related.' },
      ],
    },
    {
      titel: { de: 'Der Leser', en: 'The reader' },
      punkte: [
        { de: 'Gelesen werden EPUB und PDF direkt im Browser.', en: 'EPUB and PDF files are read directly in the browser.' },
        { de: 'Einstellbar sind Schriftgrad, Zeilenabstand, Satzbreite in Zeichen und eine oder zwei Spalten.', en: 'Font size, line spacing, line length in characters and one or two columns can be set.' },
        { de: 'Blocksatz gibt es nur, wo der Browser Silben trennt, sonst setzt der Leser Flattersatz mit Hinweis.', en: 'Justified text is used only where the browser hyphenates, otherwise the reader sets ragged text and says so.' },
                { de: 'Es gibt zwei dunkle Papiere: Nacht und Schwarz für Bildschirme, die schwarze Pixel ganz abschalten.', en: 'There are two dark paper tones: night, and black for screens that switch black pixels off entirely.' },
        { de: 'Auf dunklem Papier werden Bilder gedämpft und behalten ihre Farben.', en: 'On dark paper, pictures are dimmed and keep their colours.' },
        { de: 'Die Leisten bleiben stehen oder blenden sich beim Lesen aus, ein Tipp auf den Text holt sie zurück.', en: 'The toolbars stay visible or hide while reading, and a tap on the text brings them back.' },
        { de: 'Tasten blättern um, öffnen Inhalt, Satz und Suche, setzen Marken und starten das Vorlesen.', en: 'Keys turn pages, open contents, layout and search, set bookmarks and start reading aloud.' },
      ],
    },
    {
      titel: { de: 'Lesestand und Marken', en: 'Reading position and bookmarks' },
      punkte: [
        { de: 'Jedes Profil hat einen eigenen Lesestand und eine eigene Farbe für das Lesebändchen.', en: 'Each profile has its own reading position and its own colour for the ribbon bookmark.' },
        { de: 'Profile werden am Regal unter „Wer liest?“ angelegt und gewählt, ein Konto braucht es nicht.', en: 'Profiles are created and chosen on the shelf under “Who is reading?”, no account is needed.' },
        { de: 'Eine Seite zählt erst als gelesen, wenn sie vier Sekunden offen war, Durchblättern hebt den Fortschritt nicht.', en: 'A page counts as read only after it was open for four seconds, so flicking through does not raise progress.' },
        { de: 'Die Liste „Weiterlesen“ zeigt angefangene Bände mit ihrem Fortschritt.', en: 'The “Continue reading” list shows started volumes with their progress.' },
        { de: 'Marken lassen sich an jeder Stelle setzen und mit einer Notiz versehen.', en: 'Bookmarks can be set anywhere and given a note.' },
        { de: 'Ein Band lässt sich neu beginnen, dann startet der Lesestand wieder vorn.', en: 'A volume can be restarted, which moves the reading position back to the beginning.' },
        { de: 'Die Lesezeit eines gewählten Profils zählt auf das Wochenziel „Lesen“ im Kalender.', en: 'Reading time of a chosen profile counts towards the weekly “Reading” goal in the calendar.' },
      ],
    },
    {
      titel: { de: 'Im Band', en: 'Inside a volume' },
      punkte: [
        { de: 'Der Reiter „Inhalt“ zeigt das Inhaltsverzeichnis und die gesetzten Marken.', en: 'The “Contents” tab shows the table of contents and the bookmarks.' },
        { de: 'Der Reiter „Suche“ sucht im offenen Band, auch ohne Netz.', en: 'The “Search” tab searches the open volume, also without a network.' },
        { de: 'Ein Doppeltipp auf ein Wort oder eine kurze Markierung zeigt Wortart, Bedeutungen und Herkunft aus dem Wiktionary im Haus.', en: 'A double tap on a word or a short selection shows its part of speech, meanings and origin from the in-house Wiktionary.' },
        { de: 'Nachgeschlagen wird im deutschen und im englischen Wiktionary.', en: 'Words are looked up in the German and the English Wiktionary.' },
        { de: 'Vorlesen liest den Text Stück für Stück mit einer Stimme aus dem Haus und markiert den laufenden Absatz.', en: 'Read aloud speaks the text piece by piece with an in-house voice and highlights the current paragraph.' },
        { de: 'Antwortet die Stimme nicht, blendet der Leser den Knopf für das Vorlesen aus.', en: 'If the voice service does not respond, the reader hides the read-aloud button.' },
      ],
    },
    {
      titel: { de: 'Andere Lese-Apps', en: 'Other reading apps' },
      punkte: [
        { de: 'Ein OPDS-Katalog macht das Regal in KOReader, Moon+ Reader, Thorium oder Calibre lesbar.', en: 'An OPDS catalogue makes the shelf available in KOReader, Moon+ Reader, Thorium or Calibre.' },
        { de: 'Der Katalog bietet neu Aufgenommenes, Verfasser, Titel, ein Register von A bis Z und eine Suche.', en: 'The catalogue offers recent additions, authors, titles, an A to Z index and a search.' },
        { de: 'Die Adresse des Katalogs steht im Leser unter „Schrift und Papier“ mit einem Knopf zum Kopieren.', en: 'The catalogue address is shown in the reader under “Type and paper” with a copy button.' },
        { de: 'Die Seite lässt sich als App auf den Startbildschirm legen.', en: 'The site can be added to the home screen as an app.' },
      ],
    },
    {
      titel: { de: 'Android-App', en: 'Android app' },
      satz: { de: 'Die App legt Bände auf das Telefon und liest sie ohne Netz.', en: 'The app stores volumes on the phone and reads them without a network.' },
      punkte: [
        { de: 'Das Regal wird im Heimnetz geholt und steht danach auch offline zum Durchsuchen bereit.', en: 'The shelf is fetched on the home network and can then be searched offline as well.' },
        { de: 'Ein Band wird mit „Auf dieses Gerät holen“ geladen und ist danach unterwegs lesbar.', en: 'A volume is downloaded with “Get onto this device” and can then be read on the go.' },
        { de: 'Bände werden standardmäßig nur im WLAN geholt, Mobilfunk lässt sich einschalten.', en: 'By default volumes are only downloaded over Wi-Fi, mobile data can be switched on.' },
        { de: 'Eine Platzgrenze entfernt bei Bedarf zuerst die Bände, die am längsten nicht gelesen wurden.', en: 'A storage limit removes the volumes that have gone unread the longest first when needed.' },
        { de: 'Mit „Behalten“ markierte Bände werden dabei nie entfernt.', en: 'Volumes marked “Keep” are never removed in the process.' },
        { de: 'Der Leser ist derselbe wie im Browser und liegt in der App, Vorlesen gibt es dort nicht.', en: 'The reader is the same as in the browser and ships inside the app, but it has no read-aloud.' },
        { de: 'Lesestände werden beim nächsten Kontakt abgeglichen, bei einem Konflikt wählt man die gültige Stelle.', en: 'Reading positions are synced at the next connection, and on a conflict the user picks which position applies.' },
        { de: 'Die App meldet sich mit einem Profil an, sucht im Heimnetz nach Sätzen und holt neue Fassungen selbst.', en: 'The app signs in with a profile, searches for sentences on the home network and fetches new versions itself.' },
      ],
    },
    {
      titel: { de: 'Bestand pflegen', en: 'Looking after the collection' },
      punkte: [
        { de: 'Neue Bände kommen in einen Einwurf-Ordner im Heimnetz und werden alle zehn Minuten eingelesen.', en: 'New volumes go into a drop folder on the home network and are imported every ten minutes.' },
        { de: 'Abgelehnte Dateien landen in einem eigenen Ordner mit dem Grund der Ablehnung.', en: 'Rejected files end up in a separate folder together with the reason.' },
        { de: 'Jeder neue Band wird für die Suche nach Sätzen erschlossen.', en: 'Every new volume is indexed for the sentence search.' },
        { de: 'Doppelte Bände und Sammelbände werden archiviert und bleiben erhalten.', en: 'Duplicate volumes and anthologies are archived and kept.' },
        { de: 'Am Regal lassen sich die Geräte eines Profils ansehen und einzeln zurücknehmen.', en: 'On the shelf, the devices of a profile can be listed and revoked one by one.' },
      ],
    },
  ],
};
