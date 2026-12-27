import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'einkaufsliste',
  stand: '2026-12-10',
  bereiche: [
    {
      titel: { de: 'Was von selbst kommt', en: 'What appears by itself' },
      satz: { de: 'Je Haushalt gibt es eine laufende Liste, die sich aus Lager und MealPrep füllt.', en: 'Each household has one running list that fills itself from Stock and MealPrep.' },
      punkte: [
        { de: 'Was für die Gerichte der nächsten sieben Tage fehlt, steht mit dem Gericht und dem Tag auf der Liste.', en: 'Whatever is missing for the dishes of the next seven days is listed with the dish and the day.' },
        { de: 'Der Kopf der Liste sagt, bis zu welchem Tag das Essen gedeckt ist.', en: 'The top of the list says up to which day the food is covered.' },
        { de: 'Zutaten für angepinnte Gerichte nach diesen sieben Tagen kommen als „für später“ mit Datum.', en: 'Ingredients for pinned dishes after those seven days appear as “for later” with a date.' },
        { de: 'Was unter den Mindestbestand im Lager fällt, steht in einem eigenen Abschnitt „Auffüllen“.', en: 'Whatever drops below the minimum stock in Stock goes into a separate “Top up” section.' },
        { de: 'Produkte ohne Rezept, die regelmäßig verbraucht werden, kommen nach ihrem Wochenverbrauch dazu.', en: 'Products without a recipe that are used regularly are added according to weekly use.' },
        { de: 'Jeder Eintrag zeigt seine Herkunft, ein Tipp darauf öffnet den Wochenplan oder die Produkte im Lager.', en: 'Each entry shows where it came from, and tapping it opens the weekly plan or the products in Stock.' },
        { de: 'Wird etwas nicht mehr gebraucht, verschwindet der Eintrag beim nächsten Abgleich.', en: 'When something is no longer needed, the entry disappears at the next sync.' },
      ],
    },
    {
      titel: { de: 'Selbst eintragen', en: 'Adding items yourself' },
      punkte: [
        { de: 'Freitext mit Menge wie „2 Milch“ oder „500 g Hack“ wird in Menge und Name zerlegt.', en: 'Free text with a quantity such as “2 milk” or “500 g mince” is split into quantity and name.' },
        { de: 'Die Warengruppe wählt die Liste selbst, sie lässt sich von Hand ändern.', en: 'The list picks the aisle itself, and it can be changed by hand.' },
        { de: 'In der App kommen beim Tippen passende Produkte aus dem Lager als Vorschlag.', en: 'In the app, matching products from Stock are suggested while typing.' },
        { de: 'Ein eigener Eintrag ersetzt den automatischen für dasselbe Produkt.', en: 'An entry of your own replaces the automatic one for the same product.' },
        { de: 'Einträge lassen sich bearbeiten und entfernen.', en: 'Entries can be edited and removed.' },
      ],
    },
    {
      titel: { de: 'Im Laden', en: 'In the shop' },
      punkte: [
        { de: 'Die Liste ist nach Warengruppen wie Obst und Gemüse, Kühlregal oder Tiefkühl geordnet.', en: 'The list is sorted by aisle, such as fruit and vegetables, chilled or frozen.' },
        { de: 'Die Reihenfolge der Gruppen lässt sich an den eigenen Laden anpassen und gilt in Web und App.', en: 'The order of the aisles can be fitted to your own shop and applies on the web and in the app.' },
        { de: 'Abgehaktes liegt „Im Korb“ und dient nur als Merkzeichen beim Einkauf.', en: 'Ticked items sit “in the basket” and only serve as a reminder while shopping.' },
        { de: 'Ein weggewischter Eintrag lässt sich sofort zurückholen und kommt sonst wieder, wenn mehr gebraucht wird oder nach einer Woche.', en: 'A swiped-away entry can be brought back right away, otherwise it returns when more is needed or after a week.' },
        { de: 'Die App arbeitet im Laden ohne Netz und gleicht ab, sobald sie wieder zu Hause ist.', en: 'The app works offline in the shop and syncs once it is back home.' },
        { de: 'Jede Änderung wird beim Abgleich genau einmal ausgeführt, auch wenn sie zweimal gesendet wurde.', en: 'Every change is applied exactly once during sync, even if it was sent twice.' },
      ],
    },
    {
      titel: { de: 'Preis und Budget', en: 'Price and budget' },
      punkte: [
        { de: 'Je Zeile steht ein geschätzter Preis aus den eigenen Einkäufen im Lager.', en: 'Each line shows an estimated price from your own purchases in Stock.' },
        { de: 'Das Logo daneben zeigt, in welchem Laden der Artikel zuletzt am günstigsten war.', en: 'The logo next to it shows the shop where the item was cheapest most recently.' },
        { de: 'Der Kopf zeigt, wie viel vom Budget für Lebensmittel in Finanzen diesen Monat übrig ist.', en: 'The header shows how much of the food budget in Finances is left this month.' },
        { de: 'Reicht das Budget knapp nicht, steht beim Auffüllen der Hinweis „kann warten“.', en: 'If the budget is tight, the top-up section shows the note “can wait”.' },
        { de: 'Finanzen liest die geschätzte Summe der offenen Liste für die Planung des Monats.', en: 'Finances reads the estimated total of the open list to plan the month.' },
      ],
    },
    {
      titel: { de: 'Android und Linux', en: 'Android and Linux' },
      punkte: [
        { de: 'Die App gibt es für Android und Linux.', en: 'The app is available for Android and Linux.' },
        { de: 'Ein Widget auf dem Android-Startbildschirm zeigt, was noch fehlt, in Ladenfolge.', en: 'A widget on the Android home screen shows what is still missing, in shop order.' },
        { de: 'Eine Kachel in den Schnelleinstellungen von Android legt direkt einen neuen Eintrag an.', en: 'A tile in the Android quick settings adds a new entry straight away.' },
        { de: 'Auf Android geht Geändertes von selbst raus, sobald die Verbindung nach Hause steht.', en: 'On Android, changes are sent by themselves once the connection home is up.' },
        { de: 'Der Kalender erfährt, wie viel offen ist, und kann einen Einkauf vorschlagen.', en: 'The calendar learns how much is open and can suggest a shopping trip.' },
      ],
    },
  ],
};
