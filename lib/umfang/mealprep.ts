import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'mealprep',
  stand: '2026-12-09',
  bereiche: [
    {
      titel: { de: 'Den Tag planen', en: 'Planning the day' },
      punkte: [
        { de: 'Der Tagesplan füllt jede Mahlzeit mit einem Gericht, das zu den Zielen und zum Vorrat passt.', en: 'The day plan fills each meal with a dish that fits the goals and the supplies.' },
        { de: 'Vorgeschlagen werden nur Gerichte, die sich mit dem Vorrat und den eigenen Küchengeräten kochen lassen.', en: 'Only dishes that can be cooked with the supplies and your own kitchen tools are suggested.' },
        { de: 'Jede Mahlzeit lässt sich gegen ein anderes Gericht tauschen, die Auswahl ist nach Passung zum Tag geordnet.', en: 'Each meal can be swapped for another dish, and the choice is sorted by how well it fits the day.' },
        { de: 'Eine angepinnte Mahlzeit bleibt beim Neuplanen stehen.', en: 'A pinned meal stays in place when the plan is redone.' },
        { de: '„Als gegessen abhaken“ markiert im Lager je Zutat den ältesten Posten als angebrochen und zählt die Nährwerte zum Tag.', en: '“Mark as eaten” marks the oldest item of each ingredient in Stock as opened and adds the nutrients to the day.' },
        { de: 'Was außerhalb des Plans gegessen wurde, lässt sich als Rezept oder frei mit Kalorien nachtragen.', en: 'Food eaten outside the plan can be added as a recipe or freely with calories.' },
        { de: 'Je Mahlzeit lässt sich einstellen, für wie viele Personen gekocht wird.', en: 'For each meal you can set how many people are being cooked for.' },
      ],
    },
    {
      titel: { de: 'Woche und Einkauf', en: 'Week and shopping' },
      punkte: [
        { de: 'Der Wochenplan zeigt jeden Tag mit seinen Mahlzeiten und lässt sich wochenweise blättern.', en: 'The weekly plan shows each day with its meals and can be paged week by week.' },
        { de: '„Woche planen“ füllt leere Mahlzeiten ab heute und lässt Angepinntes stehen.', en: '“Plan the week” fills empty meals from today and leaves pinned ones alone.' },
        { de: 'Ändert sich der Vorrat oder kommen neue Rezepte dazu, plant die App kommende Tage von selbst neu.', en: 'When supplies change or new recipes arrive, the app replans the coming days by itself.' },
        { de: 'Der Wochenplan nennt die Zutaten, die für die geplanten Gerichte noch fehlen.', en: 'The weekly plan lists the ingredients still missing for the planned dishes.' },
        { de: '„Was muss diese Woche weg?“ zeigt Vorräte aus dem Lager, die bald ablaufen.', en: '“What has to go this week?” shows supplies from Stock that expire soon.' },
        { de: 'Zutaten außerhalb ihrer Saison kommen nicht auf die Einkaufsliste.', en: 'Ingredients out of season do not go on the shopping list.' },
        { de: 'Eine Anzeige schätzt, für wie viele Tage das Essen im Haus reicht.', en: 'A gauge estimates how many days the food in the house will last.' },
      ],
    },
    {
      titel: { de: 'Rezepte', en: 'Recipes' },
      punkte: [
        { de: 'Ein gemeinsamer Rezeptkatalog kommt aus einer Sammlung von Textdateien, eigene Rezepte kommen dazu.', en: 'A shared recipe catalogue comes from a collection of text files, and your own recipes are added to it.' },
        { de: 'Rezepte lassen sich nach Name, Zutat, Kochzeit, Kalorien und Stichwort suchen und filtern.', en: 'Recipes can be searched and filtered by name, ingredient, cooking time, calories and tag.' },
        { de: 'Ein Filter zeigt nur Rezepte, die mit den eigenen Küchengeräten gehen.', en: 'A filter shows only recipes that work with your own kitchen tools.' },
        { de: 'Ein eingefügter Rezepttext oder Seitenquelltext füllt das Formular für ein neues Rezept vor.', en: 'Pasted recipe text or page source fills in the form for a new recipe.' },
        { de: 'Zu jedem Rezept lässt sich ein eigenes Foto hochladen, der Aufnahmeort wird dabei entfernt.', en: 'Each recipe can get its own photo, and the location data is removed on upload.' },
        { de: 'Rezepte aus dem Katalog lassen sich ausblenden, damit sie nicht mehr vorgeschlagen werden.', en: 'Catalogue recipes can be hidden so they are no longer suggested.' },
        { de: 'Zutaten aus dem Lager, die noch keiner Rezeptzutat zugeordnet sind, lassen sich mit einem Tipp übernehmen.', en: 'Items in Stock that are not yet linked to a recipe ingredient can be added with one tap.' },
      ],
    },
    {
      titel: { de: 'Ziele und Vorlieben', en: 'Goals and preferences' },
      punkte: [
        { de: 'Das Profil rechnet aus Körperdaten und Aktivität den Grundumsatz und den Tagesbedarf.', en: 'The profile works out basal and daily energy needs from body data and activity.' },
        { de: 'Daraus entstehen Tagesziele für Kalorien, Eiweiß, Kohlenhydrate, Fett und Ballaststoffe.', en: 'From that come daily targets for calories, protein, carbs, fat and fibre.' },
        { de: 'Ausgeschlossene Zutaten sorgen dafür, dass Rezepte damit weder angezeigt noch geplant werden.', en: 'Excluded ingredients make sure recipes containing them are neither shown nor planned.' },
        { de: 'Im Duell wählt man zwischen zwei Gerichten oder Zutaten, daraus lernt der Plan, was öfter kommt.', en: 'In the duel you pick between two dishes or ingredients, and the plan learns what should come more often.' },
        { de: 'Nach dem Essen fragt die App, ob ein Gericht öfter, gleich oft oder seltener kommen soll.', en: 'After a meal the app asks whether a dish should come more often, as often or less often.' },
        { de: 'Auf Wunsch streut der Plan ab und zu ein Gericht ein, das man noch nicht kennt.', en: 'If wanted, the plan now and then mixes in a dish you do not know yet.' },
      ],
    },
    {
      titel: { de: 'Tagescoach und Statistik', en: 'Day coach and statistics' },
      punkte: [
        { de: 'Der Tagescoach zeigt das Restbudget des Tages, das Training und die nächsten Schritte.', en: 'The day coach shows what is left of the day’s budget, the training and the next steps.' },
        { de: 'Ein Tagesfortschritt zeigt Kalorien und Nährstoffe gegen das Tagesziel.', en: 'A daily progress view shows calories and nutrients against the daily target.' },
        { de: 'Liegt ein Nährstoff wie Vitamin D oder Magnesium weit unter dem Richtwert, nennt die App ein Lebensmittel oder eine Ergänzung dafür.', en: 'If a nutrient such as vitamin D or magnesium is far below the reference value, the app names a food or supplement for it.' },
        { de: 'Nahrungsergänzungen lassen sich je Tag abhaken.', en: 'Supplements can be ticked off for each day.' },
        { de: 'Die Statistik zeigt Kalorien und Eiweiß der letzten 7 oder 30 Tage.', en: 'The statistics show calories and protein for the last 7 or 30 days.' },
      ],
    },
    {
      titel: { de: 'Unterwegs und vernetzt', en: 'On the go and connected' },
      punkte: [
        { de: 'Die App für Android und Linux hat Heute, Woche, Rezepte, Duell und Profil.', en: 'The Android and Linux app has Today, Week, Recipes, Duel and Profile.' },
        { de: 'Abhaken, Tauschen und Nachtragen gehen ohne Netz und werden beim nächsten Abgleich übertragen.', en: 'Ticking off, swapping and adding food work offline and are sent with the next sync.' },
        { de: 'Auf Android geht Abgehaktes von selbst raus, sobald die Verbindung nach Hause steht.', en: 'On Android, ticked items are sent by themselves once the connection home is up.' },
        { de: 'Ein Assistent in der App beantwortet Fragen zum Tag und schlägt Änderungen vor, die man per Tipp übernimmt.', en: 'An assistant in the app answers questions about the day and suggests changes you accept with a tap.' },
        { de: 'Das Aktivitätsniveau kommt aus Fitness, der Tagestyp aus dem Kalender.', en: 'The activity level comes from Fitness, the day type from the calendar.' },
        { de: 'Die Einkaufsliste holt sich die fehlenden Zutaten der gewählten Gerichte.', en: 'The shopping list fetches the missing ingredients of the chosen dishes.' },
      ],
    },
  ],
};
