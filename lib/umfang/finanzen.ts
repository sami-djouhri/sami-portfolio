import type { Umfang } from './typ';

export const umfang: Umfang = {
  id: 'finanzen',
  stand: '2026-12-24',
  bereiche: [
    {
      titel: { de: 'Lage und Warnungen', en: 'Situation and warnings' },
      punkte: [
        { de: 'Die Seite „Lage“ zeigt, was gerade Aufmerksamkeit braucht.', en: 'The “Situation” page shows what needs attention right now.' },
        { de: 'Der Notgroschen steht als Zahl von Monaten Fixkosten, mit Ziel und dem Betrag, der noch fehlt.', en: 'The emergency fund is shown as a number of months of fixed costs, with a target and the amount still missing.' },
        { de: 'Fällige Daueraufträge, die noch nicht gebucht sind, stehen dort mit einem Knopf zum Nachbuchen.', en: 'Standing orders that are due but not yet booked are listed there with a button to book them.' },
        { de: 'Regelmäßige Zahlungen im Buch, zu denen es noch keinen Posten gibt, werden als mögliche Abos erkannt.', en: 'Regular payments in the ledger that have no entry yet are detected as possible subscriptions.' },
        { de: 'Kündigungsfristen von Verträgen stehen mit dem letzten Kündigungstag da.', en: 'Notice periods of contracts are shown with the last day to cancel.' },
        { de: 'Warnungen gehen einmal am Tag als Benachrichtigung aufs Handy.', en: 'Warnings are sent to the phone as a notification once a day.' },
      ],
    },
    {
      titel: { de: 'Buchungen und Konten', en: 'Bookings and accounts' },
      punkte: [
        { de: 'Buchungen werden von Hand erfasst und lassen sich später ändern.', en: 'Bookings are entered by hand and can be changed later.' },
        { de: 'Das Buch lässt sich nach Kategorie, Zeitraum und Betrag filtern, mit der Summe aller Treffer nach Ein- und Ausgaben.', en: 'The ledger can be filtered by category, period and amount, with the total of all matches split into income and spending.' },
        { de: 'Beim Erfassen schlägt die App die Kategorie aus früheren Buchungen an dieselbe Stelle vor.', en: 'While entering, the app suggests the category from earlier bookings to the same payee.' },
        { de: 'In der Android-App stehen häufige Zwecke zum Antippen bereit, die Kategorien sind nach Gebrauch sortiert.', en: 'In the Android app, frequent purposes are there to tap, and categories are sorted by use.' },
        { de: 'Kontoauszüge als CSV werden eingelesen, die Spalten von Sparkasse, DKB, ING und N26 erkennt sie selbst.', en: 'Bank statements are imported as CSV, and the columns of Sparkasse, DKB, ING and N26 are detected automatically.' },
        { de: 'Ein Wertpapierkauf zählt als Umbuchung ins Depot und nicht als Ausgabe.', en: 'Buying securities counts as a transfer into the portfolio and not as spending.' },
        { de: 'Eine Buchung kann einem Projekt gehören, das ein eigenes Budget über die ganze Laufzeit hat.', en: 'A booking can belong to a project that has its own budget for its whole duration.' },
      ],
    },
    {
      titel: { de: 'Budgets und Wünsche', en: 'Budgets and wishes' },
      punkte: [
        { de: 'Budgets je Kategorie haben eine Obergrenze und auf Wunsch eine Untergrenze.', en: 'Budgets per category have an upper limit and, if wanted, a lower limit.' },
        { de: 'Reste eines Budgets verfallen am Monatsende oder sammeln sich in einem Topf.', en: 'Leftovers of a budget either lapse at the end of the month or build up in a pot.' },
        { de: 'Jede Budget-Karte zeigt die letzten zwölf Monate und schlägt eine Senkung vor, wo Luft ist.', en: 'Each budget card shows the last twelve months and suggests a cut where there is room.' },
        { de: 'Ein Geschenk-Budget legt je Person und Anlass einen Betrag fest.', en: 'A gift budget sets an amount per person and occasion.' },
        { de: 'Die Wunschliste sagt, ab wann der monatliche Überschuss einen Wunsch bezahlt.', en: 'The wish list says when the monthly surplus will pay for a wish.' },
        { de: 'Laufende Ausgaben sind nach festen und veränderlichen Beträgen getrennt, je mit anderem Hebel zum Sparen.', en: 'Running costs are split into fixed and variable amounts, each with a different way to save.' },
      ],
    },
    {
      titel: { de: 'Nach vorn rechnen', en: 'Looking ahead' },
      punkte: [
        { de: 'Der Zeitstrahl zeigt das Vermögen der nächsten Jahre als Band zwischen drei Rechnungen.', en: 'The timeline shows wealth over the coming years as a band between three calculations.' },
        { de: 'Auf dem Zeitstrahl stehen seltene Zahlungen, Vertragsenden, Kündigungstage und erreichbare Sparziele.', en: 'The timeline marks rare payments, contract ends, cancellation dates and reachable savings goals.' },
        { de: 'Daueraufträge steigen auf Wunsch jedes Jahr um einen festen Prozentsatz, etwa bei der Miete.', en: 'Standing orders can rise by a fixed percentage every year, for example rent.' },
        { de: '„Was wäre wenn“ rechnet aus, was ein Kündigen, eine Preiserhöhung oder ein großer Kauf ausmacht, ohne das Buch zu ändern.', en: '“What if” works out what a cancellation, a price rise or a big purchase would mean, without changing the ledger.' },
        { de: 'Die Langfristsicht zeigt Kosten über Jahrzehnte als Geldbetrag und in Kaufkraft von heute.', en: 'The long-term view shows costs over decades as an amount of money and in today’s purchasing power.' },
        { de: 'Einmal im Monat hält die App ihre Vorhersage fest und vergleicht sie später mit dem echten Stand.', en: 'Once a month the app records its forecast and later compares it with the actual balance.' },
      ],
    },
    {
      titel: { de: 'Besitz und Depot', en: 'Assets and portfolio' },
      punkte: [
        { de: 'Das Depot führt Positionen, Sparpläne und Gebühren, Kurse kommen auf Knopfdruck.', en: 'The portfolio tracks holdings, savings plans and fees, and prices are fetched at the push of a button.' },
        { de: 'Schulden stehen mit Rate, Restbetrag und dem, was sie bis zum Ende noch kosten.', en: 'Debts are shown with the instalment, the remaining amount and what they will still cost until the end.' },
        { de: 'Sachwerte wie ein Auto stehen mit ihrem heutigen Wert.', en: 'Physical assets such as a car are shown with their current value.' },
        { de: 'Verliehenes Geld wird geführt, bis es zurückgezahlt ist.', en: 'Money lent out is tracked until it is paid back.' },
        { de: 'Sparziele zeigen, wann sie erreicht sind.', en: 'Savings goals show when they will be reached.' },
      ],
    },
    {
      titel: { de: 'Jahr, Haushalt, Handy', en: 'Year, household, phone' },
      punkte: [
        { de: 'Der Jahresrückblick zeigt je Kategorie, wohin das Geld ging.', en: 'The yearly review shows where the money went in each category.' },
        { de: 'Lohnabrechnungen zeigen, wohin das Brutto ging, also Steuer, Krankenkasse und Rente.', en: 'Payslips show where the pay before deductions went, such as tax, health insurance and pension.' },
        { de: 'Für ein Gewerbe stehen Einnahmen und Ausgaben je Jahr, mit Hinweis auf fehlende Belege.', en: 'For a small business, income and expenses are shown per year, with a note on missing receipts.' },
        { de: 'Mehrere Personen im Haushalt haben je ein eigenes Buch, gemeinsam zählt nur Freigegebenes.', en: 'Several people in the household each have their own ledger, and only shared items count jointly.' },
        { de: 'Die Android-App zeigt Konten, Budgets und letzte Buchungen und bucht auch ohne Netz.', en: 'The Android app shows accounts, budgets and recent bookings and also books offline.' },
        { de: 'Der Stand auf dem Telefon liegt verschlüsselt, die volle Auswertung gibt es nur im Web.', en: 'The data on the phone is stored encrypted, and the full analysis is only on the web.' },
        { de: 'Die Einkaufsliste zeigt den Rest des Lebensmittel-Budgets und meldet ihre geschätzte Summe zurück.', en: 'The shopping list shows the rest of the food budget and reports its estimated total back.' },
      ],
    },
  ],
};
