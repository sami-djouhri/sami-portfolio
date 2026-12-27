import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'lager',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Bereiche und Startseite', en: 'Areas and start page' },
      punkte: [
        { de: 'Das Lager hat feste Bereiche von Lebensmitteln über Hausapotheke und Garten bis zu Technik, Werkstatt und Kleidung.', en: 'Stock has fixed areas, from food to medicine cabinet and garden to tech, workshop and clothing.' },
        { de: 'Jeder Bereich hat seine eigene Art von Frist, etwa MHD, Verfall oder keimfähig bis.', en: 'Each area has its own kind of deadline, such as best-before, expiry or germination date.' },
        { de: 'Die Startseite zeigt je Bereich einen Satz, was gerade ansteht.', en: 'The start page shows one sentence per area about what needs doing.' },
        { de: 'Vorräte haben Menge und Frist, Technik hat Einzelstücke mit Nummer, Kleidung und Deko liegen in Kisten.', en: 'Supplies have quantity and expiry, tech has numbered single items, and clothing and decorations sit in boxes.' },
        { de: 'Im Werkstattbereich steht nur, wo etwas liegt, damit es sich wiederfinden lässt.', en: 'The workshop area only records where something is, so it can be found again.' },
        { de: 'Gelöschtes liegt 30 Tage im Papierkorb und lässt sich zurückholen.', en: 'Deleted entries stay in the bin for 30 days and can be restored.' },
      ],
    },
    {
      titel: { de: 'Einbuchen und Lagern', en: 'Booking in and storing' },
      punkte: [
        { de: 'Beim Einbuchen als Lauf wird ein Strichcode nach dem anderen gescannt.', en: 'When booking in as a run, one barcode after the other is scanned.' },
        { de: 'Menge, Frist und Preis stehen als Vorschlag da, unbekannte Namen kommen als Vorschlag aus Open Food Facts.', en: 'Quantity, expiry and price are pre-filled, and unknown names are suggested from Open Food Facts.' },
        { de: 'Am Ende eines Laufs werden Laden und Gesamtbetrag als ein Einkauf gespeichert.', en: 'At the end of a run, the shop and total are saved as one purchase.' },
        { de: 'Ein gescanntes Fach-Etikett setzt den Platz für alles, was danach kommt.', en: 'A scanned shelf label sets the place for everything that follows.' },
        { de: 'Der Lagern-Lauf räumt Dinge vom Abstellplatz in ihr Fach, auch mehrere auf einmal ohne Scanner.', en: 'The storing run moves items from the drop-off spot into their shelf, also several at once without a scanner.' },
        { de: 'Ausbuchen geht je Menge oder ganz, mit einem Grund wie verbraucht, weggeworfen oder abgelaufen.', en: 'Booking out works by amount or in full, with a reason such as used up, thrown away or expired.' },
        { de: 'Abgelaufenes lässt sich in einem Schritt gesammelt ausbuchen.', en: 'Expired items can be booked out together in one step.' },
      ],
    },
    {
      titel: { de: 'Plätze und Inventur', en: 'Places and stocktaking' },
      punkte: [
        { de: 'Plätze sind als Raum, Regal, Fach und Kiste gegliedert, jeder mit eigener Kennung.', en: 'Places are organised as room, shelf, compartment and box, each with its own code.' },
        { de: 'Für jeden Platz lässt sich ein Etikett drucken, dazu leere Etiketten auf Vorrat.', en: 'A label can be printed for every place, plus blank labels to keep in reserve.' },
        { de: 'Eine Kiste zieht mit ihrem ganzen Inhalt um.', en: 'A box moves together with all its contents.' },
        { de: '„Wo ist …?“ sucht im ganzen Bestand und nennt den Platz.', en: '“Where is …?” searches all of Stock and names the place.' },
        { de: 'Bei der Inventur wird je Platz gezählt, Abweichungen warten auf eine Bestätigung.', en: 'Stocktaking counts place by place, and differences wait for confirmation.' },
        { de: 'Eine Sache behält ihren Platz auch dann, wenn sie gerade woanders ist oder als vermisst gilt.', en: 'An item keeps its place even when it is somewhere else for now or counted as missing.' },
        { de: 'Ein Journal zeigt jede Buchung mit Zeitpunkt und Grund.', en: 'A journal shows every booking with time and reason.' },
      ],
    },
    {
      titel: { de: 'Technik und Sachen', en: 'Tech and belongings' },
      punkte: [
        { de: 'Einzelstücke bekommen eine Nummer, Fotos von festen Seiten und einen Einkaufswert.', en: 'Single items get a number, photos from set angles and a purchase value.' },
        { de: 'Was verkauft, verschenkt oder verloren ist, wird als Abgang gebucht, auf Wunsch mit Erlös.', en: 'Items sold, given away or lost are booked out as disposals, with the proceeds if wanted.' },
        { de: 'Im Bücherregal wird erst das Fach gescannt, dann die ISBN eines Buchs nach dem anderen.', en: 'On the bookshelf the compartment is scanned first, then one ISBN after the other.' },
      ],
    },
    {
      titel: { de: 'Auswertung und Nachkauf', en: 'Analysis and restocking' },
      punkte: [
        { de: 'Je Produkt lassen sich Mindestbestand und Höchstbestand setzen.', en: 'Each product can have a minimum and a maximum stock level.' },
        { de: '„Immer im Haus“ zeigt diese Produkte mit Packungen, Fristen und dem Nachkauf der nächsten 30 Tage.', en: '“Always at home” shows these products with packs, dates and the restocking of the next 30 days.' },
        { de: 'Angebrochenes zählt nicht für den Mindestbestand.', en: 'Opened packs do not count towards the minimum stock.' },
        { de: 'Die Statistik zeigt Ausgaben je Monat und je Laden über zwölf Monate.', en: 'The statistics show spending per month and per shop over twelve months.' },
        { de: 'Je Produkt steht der Preis bei jedem Laden.', en: 'Each product shows its price at every shop.' },
        { de: 'Verlust zählt nur, was als weggeworfen oder abgelaufen gebucht wurde.', en: 'Waste only counts what was booked as thrown away or expired.' },
      ],
    },
    {
      titel: { de: 'Apps und Verbindungen', en: 'Apps and connections' },
      punkte: [
        { de: 'Die Android-App scannt Strichcodes und Etiketten mit der Kamera.', en: 'The Android app scans barcodes and labels with the camera.' },
        { de: 'Die Linux-App hat keine Kamera, dort wird der Strichcode eingetippt.', en: 'The Linux app has no camera, so the barcode is typed in.' },
        { de: 'Einbuchen und Lagern gehen auf dem Handy ohne Netz, die Buchungen werden später gesendet.', en: 'Booking in and storing work on the phone without a connection, and the bookings are sent later.' },
        { de: 'Was beim Senden eine Rückfrage braucht, steht unter „Klären“ in Web und App.', en: 'Anything that needs an answer when sent appears under “Resolve” on the web and in the app.' },
        { de: 'Mindestbestand und Kaufpreise füllen die Einkaufsliste.', en: 'Minimum stock and purchase prices fill the shopping list.' },
        { de: 'MealPrep plant mit dem Vorrat und markiert beim Kochen den ältesten Posten als angebrochen.', en: 'MealPrep plans with the supplies and marks the oldest item as opened when cooking.' },
        { de: 'Titel und Jahr von Büchern und Filmen kommen aus Medien, bei Büchern auch Autor und Verlag.', en: 'Title and year of books and films come from Media, and for books also author and publisher.' },
        { de: 'Ohne Netz erkennt die App Filme am Strichcode und findet Werke in einem öffentlichen Filmkatalog auf dem Telefon.', en: 'Without a connection, the app recognises films by barcode and finds works in a public film catalogue on the phone.' },
      ],
    },
  ],
};
